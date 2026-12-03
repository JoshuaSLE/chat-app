export type RegisterUser = {
  username: string;
  email: string;
  password: string;
  invite_code: string;
};

export type LoginUser = {
  username: string;
  password: string;
};

export type LoginUserResponse = {
  id: number;
  username: string;
  email: string;
};
