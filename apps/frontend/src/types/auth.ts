export interface User {
  id: number;
  name: string;
  role: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;

  login: (token: string, user: User) => void;

  logout: () => void;
}
