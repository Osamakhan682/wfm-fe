export type forgotPasswordInput = {
  email: string
};

export type loginInput = {
  email: string,
  password: string
};

export type resetPasswordInput = {
  token: string,
  password: string
};

export type AuthCredentialTypes = {
  user: any,
  role: string | null,
  token: string | null
}