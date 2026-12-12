// Types that mirror the Django serializers in server/sessions_app/serializers.py

export type User = {
  id: number;
  username: string;
  first_name: string;
  email: string;
};

export type Unit = {
  id: number;
  unit_name: string;
};

// Links a user to a unit they study
export type UserUnit = {
  id: number;
  user: number;
  unit: number;
};

export type Session = {
  id: number;
  unit: number;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM:SS"
  location: string;
};

// Links a user to a session they are attending
export type SessionUser = {
  id: number;
  session: number;
  user: number;
};

// Returned by POST /auth/login/ and POST /auth/register/
export type AuthResponse = {
  token: string;
  user: User;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  first_name: string;
  email: string;
  password: string;
};

export type UnitInput = Omit<Unit, "id">;
export type SessionInput = Omit<Session, "id">;
export type UserUnitInput = Omit<UserUnit, "id">;
export type SessionUserInput = Omit<SessionUser, "id">;
