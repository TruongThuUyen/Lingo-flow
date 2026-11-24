export type AuthUser = {
  id?: string;
  name?: string;
  username?: string;
  email?: string;
};

export type AuthResponse = {
  accessToken?: string;
  access_token?: string;
  token?: string;
  user?: AuthUser;
  data?: {
    accessToken?: string;
    access_token?: string;
    token?: string;
    user?: AuthUser;
  };
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};
