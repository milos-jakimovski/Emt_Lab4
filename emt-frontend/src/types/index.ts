// ─── Enums ─────────────────────────────────────────────────────────────────

export type Category = 'ROOM' | 'HOUSE' | 'FLAT' | 'APARTMENT' | 'HOTEL' | 'MOTEL';
export type State    = 'GOOD' | 'BAD';
export type Role     = 'ROLE_USER' | 'ROLE_ADMINISTRATOR';

// ─── Domain ────────────────────────────────────────────────────────────────

export interface Accommodation {
  id: number;
  name: string;
  category: Category;
  hostId: number;
  state: State;
  numRooms: number;
  booked: boolean;
}

export interface Host {
  id: number;
  name: string;
  surname: string;
  countryName: string;
}

export interface Country {
  id: number;
  name: string;
  continent: string;
}

export interface User {
  username: string;
  name: string;
  surname: string;
  email: string;
  role: Role;
}

// ─── Request / Response DTOs ───────────────────────────────────────────────

export interface LoginRequest  { username: string; password: string; }
export interface LoginResponse { token: string; }

export interface RegisterRequest {
  name: string;
  surname: string;
  email: string;
  username: string;
  password: string;
}

export interface AccommodationRequest {
  name: string;
  category: Category;
  hostId: number;
  state: State;
  numRooms: number;
  booked: boolean;
}

export interface HostRequest {
  name: string;
  surname: string;
  countryId: number;
}

export interface CountryRequest {
  name: string;
  continent: string;
}
