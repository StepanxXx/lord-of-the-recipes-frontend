'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { getAreas } from '@/lib/api/areas';
import { getCategories } from '@/lib/api/categories';
import { getApiErrorMessage } from '@/lib/api/errors';
import { getIngredients } from '@/lib/api/ingredients';
import { createRecipe } from '@/lib/api/recipes';
import type { AddRecipeFormValues } from '@/types/recipe';
import { useEffect, useId, useState, useTransition } from 'react';
import { ErrorMessage, Field, Form, Formik, useFormikContext } from 'formik';
import * as Yup from 'yup';
import Image from 'next/image';
import CustomSelect, {
  type CustomSelectOption,
} from '@/components/CustomSelect/CustomSelect';
import { useAuthStore } from '@/store/authStore';
import { useRecipeDraftStore } from '@/store/recipeDraftStore';
import { useRecipeFiltersStore } from '@/store/recipeFiltersStore';

import css from './AddRecipeForm.module.css';

const toOptions = (
  items: { id: string; name: string | null }[] = []
): CustomSelectOption[] =>
  items.map(({ id, name }) => ({ value: id, label: name ?? 'No name' }));

const TIME_OPTIONS: CustomSelectOption[] = [
  10, 20, 30, 40, 50, 60, 70, 80, 90,
].map(minutes => ({ value: String(minutes), label: `${minutes} min` }));

const HAS_LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;

const requiredText = (max: number, message: string) =>
  Yup.string()
    .trim()
    .max(max)
    .matches(HAS_LETTER_OR_DIGIT, message)
    .required(message);

const MAX_PHOTO_SIZE = 5 * 1024 * 1024;
const getPhotoError = (file: File) => {
  if (!file.type.startsWith('image/')) {
    return 'Choose an image';
  }
  if (file.size > MAX_PHOTO_SIZE) {
    return 'File should be less than 5 MB';
  }
  return '';
};

const RECIPE_SCHEMA = Yup.object({
  thumb: Yup.mixed<File>().required('Add a photo'),
  title: requiredText(255, 'Enter the recipe name'),
  description: requiredText(200, 'Enter a description'),
  category: Yup.string().required('Select a category'),
  area: Yup.string().required('Select an area'),
  time: Yup.number().integer().min(1).required(),
  instructions: requiredText(1000, 'Enter the recipe'),
  ingredients: Yup.array()
    .of(
      Yup.object({
        id: Yup.string().required(),
        measure: Yup.string().required(),
      })
    )
    .min(1, 'Add at least one ingredient')
    .required(),
});

const INITIAL_VALUES: AddRecipeFormValues = {
  thumb: null,
  title: '',
  description: '',
  category: '',
  area: '',
  time: 10,
  instructions: '',
  ingredients: [],
};

const isFormEmpty = (values: AddRecipeFormValues) =>
  JSON.stringify(values) === JSON.stringify(INITIAL_VALUES);

function FieldError({ name }: { name: keyof AddRecipeFormValues }) {
  const { submitCount } = useFormikContext();
  if (submitCount === 0) return null;

  return <ErrorMessage className={css.error} name={name} component="p" />;
}

function ScrollToError() {
  const { submitCount, isSubmitting } = useFormikContext();

  useEffect(() => {
    if (submitCount === 0 || isSubmitting) return;

    document
      .getElementsByClassName(css.error)[0]
      ?.scrollIntoView({ block: 'center' });
  }, [submitCount, isSubmitting]);

  return null;
}

interface SaveDraftProps {
  ingredientId: string;
  measure: string;
}

function SaveDraft({ ingredientId, measure }: SaveDraftProps) {
  const { values } = useFormikContext<AddRecipeFormValues>();
  const userId = useAuthStore(state => state.user?.id);
  const saveRecipeDraft = useRecipeDraftStore(state => state.saveRecipeDraft);
  const removeRecipeDraft = useRecipeDraftStore(
    state => state.removeRecipeDraft
  );

  useEffect(() => {
    if (!userId) return;

    if (isFormEmpty(values) && ingredientId === '' && measure === '') {
      removeRecipeDraft(userId);
      return;
    }

    saveRecipeDraft(userId, {
      values: { ...values, thumb: null },
      ingredientId,
      measure,
    });
  }, [
    userId,
    values,
    ingredientId,
    measure,
    saveRecipeDraft,
    removeRecipeDraft,
  ]);

  return null;
}

export default function AddRecipeForm() {
  const fieldId = useId();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isRedirecting, startRedirect] = useTransition();
  const userId = useAuthStore(state => state.user?.id);
  const removeRecipeDraft = useRecipeDraftStore(
    state => state.removeRecipeDraft
  );
  const [savedDraft] = useState(() =>
    userId ? useRecipeDraftStore.getState().drafts[userId] : undefined
  );
  const [ingredientId, setIngredientId] = useState(
    savedDraft?.ingredientId ?? ''
  );
  const [measure, setMeasure] = useState(savedDraft?.measure ?? '');
  const [preview, setPreview] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [showDraftError, setShowDraftError] = useState(false);
  const cachedAreas = useRecipeFiltersStore(state => state.areas);
  const cachedIngredients = useRecipeFiltersStore(state => state.ingredients);

  const categories = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
    staleTime: Infinity,
  });

  const areas = useQuery({
    queryKey: ['areas'],
    queryFn: async () => {
      const data = await getAreas();
      useRecipeFiltersStore.getState().cacheAreas(data);
      return data;
    },
    initialData: cachedAreas,
    enabled: cachedAreas === undefined,
    staleTime: Infinity,
  });

  const ingredients = useQuery({
    queryKey: ['ingredients'],
    queryFn: async () => {
      const data = await getIngredients();
      useRecipeFiltersStore.getState().cacheIngredients(data);
      return data;
    },
    initialData: cachedIngredients,
    enabled: cachedIngredients === undefined,
    staleTime: Infinity,
  });

  const availableAreas = cachedAreas ?? areas.data;
  const availableIngredients = cachedIngredients ?? ingredients.data;

  const lists = [
    categories,
    ...(availableAreas === undefined ? [areas] : []),
    ...(availableIngredients === undefined ? [ingredients] : []),
  ];
  const listErrors = lists.some(list => list.isError);

  const retryFetch = () => {
    lists.forEach(list => {
      if (list.isError) list.refetch();
    });
  };

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const isMeasureValid = HAS_LETTER_OR_DIGIT.test(measure);
  const canAddIngredient = ingredientId !== '' && isMeasureValid;
  const hasDraft = ingredientId !== '' || measure !== '';
  const showMeasureError = measure.trim() !== '' && !isMeasureValid;

  const clearDraft = () => {
    setIngredientId('');
    setMeasure('');
    setShowDraftError(false);
  };

  const handleSubmit = async (values: AddRecipeFormValues) => {
    if (hasDraft) return;

    try {
      const { id } = await createRecipe(RECIPE_SCHEMA.cast(values));
      if (userId) removeRecipeDraft(userId);
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
      queryClient.invalidateQueries({ queryKey: ['user-tab'] });
      toast.success('Recipe published');
      startRedirect(() => router.push(`/recipe/${id}`));
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <section>
      <Formik
        initialValues={savedDraft?.values ?? INITIAL_VALUES}
        onSubmit={handleSubmit}
        validationSchema={RECIPE_SCHEMA}
      >
        {({
          values,
          touched,
          errors,
          submitCount,
          setFieldValue,
          setFieldTouched,
          isSubmitting,
          resetForm,
        }) => (
          <Form className={css.form}>
            <ScrollToError />
            <SaveDraft ingredientId={ingredientId} measure={measure} />
            <div className={css.photoField}>
              <div className={`${css.photo} ${preview ? css.photoFilled : ''}`}>
                {preview ? (
                  <Image
                    className={css.preview}
                    src={preview}
                    alt="Recipe photo preview"
                    fill
                    sizes="(min-width: 1440px) 551px, (min-width: 768px) 704px, 343px"
                  />
                ) : (
                  <label className={css.upload} htmlFor={`${fieldId}-thumb`}>
                    <svg className={css.uploadSvg} aria-hidden="true">
                      <use href="/sprite.svg#icon-camera" />
                    </svg>
                    <span className={css.uploadText}>Upload a photo</span>
                  </label>
                )}
                <input
                  className={css.fileInput}
                  id={`${fieldId}-thumb`}
                  type="file"
                  accept="image/*"
                  aria-invalid={Boolean(
                    photoError || (submitCount && errors.thumb)
                  )}
                  onChange={event => {
                    const file = event.target.files?.[0];
                    event.target.value = '';
                    if (!file) return;

                    const error = getPhotoError(file);
                    setPhotoError(error);
                    if (error) return;

                    setFieldValue('thumb', file);
                    setPreview(URL.createObjectURL(file));
                  }}
                />
              </div>
              {preview && (
                <label
                  className={css.uploadAnother}
                  htmlFor={`${fieldId}-thumb`}
                >
                  Upload another photo
                </label>
              )}
              {photoError ? (
                <p className={css.error}>{photoError}</p>
              ) : (
                <FieldError name="thumb" />
              )}
            </div>
            <div className={css.fields}>
              <div className={css.specsWrapper}>
                <div className={css.nameField}>
                  <div className={css.field}>
                    <label
                      className="visually-hidden"
                      htmlFor={`${fieldId}-title`}
                    >
                      The name of the recipe
                    </label>
                    <Field
                      className={css.title}
                      id={`${fieldId}-title`}
                      name="title"
                      type="text"
                      maxLength={255}
                      placeholder="The name of the recipe"
                      aria-invalid={Boolean(submitCount && errors.title)}
                    />
                    <FieldError name="title" />
                  </div>
                  <div className={css.field}>
                    <label
                      className="visually-hidden"
                      htmlFor={`${fieldId}-description`}
                    >
                      Description
                    </label>
                    <div className={css.underline}>
                      <Field
                        as="textarea"
                        className={css.textInput}
                        id={`${fieldId}-description`}
                        name="description"
                        maxLength={200}
                        rows={1}
                        placeholder="Enter a description of the dish"
                        aria-invalid={Boolean(
                          submitCount && errors.description
                        )}
                      />
                      <span className={css.counter}>
                        <span>{values.description.length}</span>/200
                      </span>
                    </div>
                    <FieldError name="description" />
                  </div>
                </div>

                {listErrors && (
                  <div className={css.listError}>
                    <p className={css.error}>Could not load the lists</p>
                    <button
                      className={css.retryBtn}
                      type="button"
                      onClick={retryFetch}
                    >
                      Try again
                    </button>
                  </div>
                )}

                <div className={css.dropFieldsWrapper}>
                  <div className={css.field}>
                    <label
                      className={css.label}
                      htmlFor={`${fieldId}-category`}
                    >
                      Category
                    </label>
                    <CustomSelect
                      id={`${fieldId}-category`}
                      value={values.category}
                      onChange={value => setFieldValue('category', value)}
                      isInvalid={Boolean(submitCount && errors.category)}
                      options={toOptions(categories.data)}
                      placeholder={
                        categories.isPending ? 'Loading…' : 'Select a category'
                      }
                    />
                    <FieldError name="category" />
                  </div>

                  <div className={css.field}>
                    <label className={css.label} htmlFor={`${fieldId}-time`}>
                      Cooking time
                    </label>
                    <div className={css.time}>
                      <button
                        className={css.roundBtn}
                        onClick={() => {
                          setFieldValue('time', Math.max(1, values.time - 5));
                          setFieldTouched('time', true, false);
                        }}
                        type="button"
                        aria-label="Decrease cooking time"
                      >
                        <svg className={css.svgTime} aria-hidden="true">
                          <use href="/sprite.svg#icon-minus" />
                        </svg>
                      </button>
                      <CustomSelect
                        className={
                          touched.time || values.time !== INITIAL_VALUES.time
                            ? css.timeValue
                            : css.timeDefault
                        }
                        id={`${fieldId}-time`}
                        plain
                        value={String(values.time)}
                        onChange={value => {
                          setFieldValue('time', Number(value));
                          setFieldTouched('time', true, false);
                        }}
                        options={TIME_OPTIONS}
                        placeholder={`${values.time} min`}
                      />
                      <button
                        onClick={() => {
                          setFieldValue(
                            'time',
                            values.time === 1 ? 5 : values.time + 5
                          );
                          setFieldTouched('time', true, false);
                        }}
                        className={css.roundBtn}
                        type="button"
                        aria-label="Increase cooking time"
                      >
                        <svg className={css.svgTime} aria-hidden="true">
                          <use href="/sprite.svg#icon-plus" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className={`${css.field} ${css.areaField}`}>
                    <label className={css.label} htmlFor={`${fieldId}-area`}>
                      Area
                    </label>
                    <CustomSelect
                      id={`${fieldId}-area`}
                      value={values.area}
                      onChange={value => setFieldValue('area', value)}
                      isInvalid={Boolean(submitCount && errors.area)}
                      options={toOptions(availableAreas)}
                      placeholder={
                        !availableAreas && areas.isPending ? 'Loading…' : 'Area'
                      }
                    />
                    <FieldError name="area" />
                  </div>

                  <div className={css.field}>
                    <label
                      className={css.label}
                      htmlFor={`${fieldId}-ingredient`}
                    >
                      Ingredients
                    </label>
                    <CustomSelect
                      id={`${fieldId}-ingredient`}
                      value={ingredientId}
                      onChange={setIngredientId}
                      searchPlaceholder="Search ingredient"
                      isInvalid={Boolean(submitCount && errors.ingredients)}
                      options={toOptions(
                        availableIngredients?.filter(
                          ({ id }) =>
                            !values.ingredients.some(added => added.id === id)
                        )
                      )}
                      placeholder={
                        !availableIngredients && ingredients.isPending
                          ? 'Loading…'
                          : 'Add the ingredient'
                      }
                    />
                  </div>
                  <div className={`${css.field} ${css.quantityField}`}>
                    <div className={css.underline}>
                      <input
                        className={css.textInput}
                        type="text"
                        maxLength={100}
                        placeholder="Enter quantity"
                        aria-label="Ingredient quantity"
                        aria-invalid={showMeasureError}
                        value={measure}
                        onChange={event => setMeasure(event.target.value)}
                      />
                    </div>
                    {showMeasureError && (
                      <p className={css.error}>
                        Enter the quantity, e.g. 200 g
                      </p>
                    )}
                    {showDraftError && hasDraft ? (
                      <div className={css.listError}>
                        <p className={css.error}>
                          Add the ingredient or clear the fields
                        </p>
                        <button
                          className={css.retryBtn}
                          type="button"
                          onClick={clearDraft}
                        >
                          Clear
                        </button>
                      </div>
                    ) : (
                      <FieldError name="ingredients" />
                    )}
                  </div>
                </div>
                <div className={css.addIngredientWrapper}>
                  <button
                    type="button"
                    className={css.addBtn}
                    disabled={!canAddIngredient}
                    onClick={() => {
                      setFieldValue('ingredients', [
                        ...values.ingredients,
                        { id: ingredientId, measure: measure.trim() },
                      ]);
                      clearDraft();
                    }}
                  >
                    Add ingredient
                    <svg className={css.svgAdd} aria-hidden="true">
                      <use href="/sprite.svg#icon-plus" />
                    </svg>
                  </button>
                  {values.ingredients.length > 0 && (
                    <ul className={css.ingredientList}>
                      {values.ingredients.map(added => {
                        const ingredient = availableIngredients?.find(
                          ({ id }) => id === added.id
                        );
                        const name = ingredient?.name ?? 'No name';

                        return (
                          <li className={css.ingredientCard} key={added.id}>
                            <div className={css.ingredientImage}>
                              {ingredient?.img && (
                                <Image
                                  src={ingredient.img}
                                  alt=""
                                  width={55}
                                  height={55}
                                />
                              )}
                            </div>
                            <div className={css.ingredientInfo}>
                              <p className={css.ingredientName}>{name}</p>
                              <p className={css.ingredientMeasure}>
                                {added.measure}
                              </p>
                            </div>
                            <button
                              className={css.removeBtn}
                              type="button"
                              aria-label={`Remove ${name}`}
                              onClick={() =>
                                setFieldValue(
                                  'ingredients',
                                  values.ingredients.filter(
                                    ({ id }) => id !== added.id
                                  )
                                )
                              }
                            >
                              <svg width="16" height="16" aria-hidden="true">
                                <use href="/sprite.svg#icon-x" />
                              </svg>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              <div className={css.instructionsAndActionsWrapper}>
                <div className={css.field}>
                  <label
                    className={css.label}
                    htmlFor={`${fieldId}-instructions`}
                  >
                    Recipe preparation
                  </label>
                  <div className={`${css.underline} ${css.enterRecipeRow}`}>
                    <Field
                      as="textarea"
                      className={css.textInput}
                      id={`${fieldId}-instructions`}
                      name="instructions"
                      maxLength={1000}
                      rows={1}
                      placeholder="Enter recipe"
                      aria-invalid={Boolean(submitCount && errors.instructions)}
                    />
                    <span className={css.counter}>
                      <span>{values.instructions.length}</span>/1000
                    </span>
                  </div>
                  <FieldError name="instructions" />
                </div>

                <div className={css.actions}>
                  <button
                    className={
                      !isFormEmpty(values) || hasDraft
                        ? css.trashBtnActive
                        : css.trashBtn
                    }
                    type="button"
                    aria-label="Clear the form"
                    onClick={() => {
                      resetForm({
                        values: INITIAL_VALUES,
                      });
                      clearDraft();
                      setPreview('');
                      setPhotoError('');
                    }}
                  >
                    <svg width="20" height="20" aria-hidden="true">
                      <use href="/sprite.svg#icon-trash" />
                    </svg>
                  </button>
                  <button
                    className={css.publishBtn}
                    type="submit"
                    disabled={isSubmitting || isRedirecting}
                    onClick={() => setShowDraftError(hasDraft)}
                  >
                    Publish
                  </button>
                </div>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </section>
  );
}
