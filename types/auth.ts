export type AuthUser = {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type AuthResponse = {
  user: AuthUser;
  accessToken: string;
};

export type RefreshResponse = {
  accessToken: string;
};

export type ActiveAuthModal = 'signin' | 'signup' | 'logout' | null;
