// Domain: Identity
// Register, login, session management

export type User = {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  createdAt: Date;
};

export type CreateUserInput = {
  fullName: string;
  phone: string;
  email?: string;
  password: string;
};

export type LoginInput = {
  phone: string;
  password: string;
};
