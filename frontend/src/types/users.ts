export type RegisterUser = {
  readonly username: string;
  readonly email: string;
  readonly password: string;
  readonly invite_code: string;
};

export type LoginUser = {
  readonly username: string;
  readonly password: string;
};

export type UserResponse = {
  readonly id: number;
  readonly username: string;
  readonly email: string;
};
