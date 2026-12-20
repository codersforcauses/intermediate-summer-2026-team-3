// Matches the serializers in server/sessions_app/serializers.py

export interface User {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
}

export interface Unit {
  id: number;
  unit_name: string;
}

// returned by /units/:id/members/
export interface Member {
  id: number;
  first_name: string;
  last_name: string;
}

export interface UserUnit {
  id: number;
  user: number;
  unit: number;
}

export interface Session {
  id: number;
  unit: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM:SS
  location: string;
}

export interface SessionUser {
  id: number;
  session: number;
  user: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}
