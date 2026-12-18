import AuthModal from '@/components/AuthModal/AuthModal';
import Button from '@/components/Button/Button';
import ConfirmModalContent from '@/components/ConfirmModalContent/ConfirmModalContent';
import type { RecipeItem } from '@/types/user';

interface DeleteRecipeModalProps {
  recipe: RecipeItem | null;
  onConfirm: () => void;
  onClose: () => void;
}

export default function DeleteRecipeModal({
  recipe,
  onConfirm,
  onClose,
}: DeleteRecipeModalProps) {
  return (
    <AuthModal
      isOpen={recipe !== null}
      onClose={onClose}
      ariaLabel="Delete recipe confirmation modal"
    >
      {recipe && (
        <ConfirmModalContent
          title="Delete this recipe?"
          text={`"${recipe.title}" will be permanently deleted. You cannot undo this action.`}
        >
          <Button onClick={onConfirm}>Delete</Button>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </ConfirmModalContent>
      )}
    </AuthModal>
  );
}
