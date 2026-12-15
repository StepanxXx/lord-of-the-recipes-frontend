export type AuthUser = {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
};

export type CurrentUser = AuthUser & {
  recipesCount: number;
  favoritesCount: number;
  followersCount: number;
  followingCount: number;
};

export type SignInValues = {
  email: string;
  password: string;
};

export type SignUpValues = SignInValues & {
  name: string;
};
