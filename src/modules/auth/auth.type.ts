export enum Role {
  "attendee",
  "organizer",
}

export interface Auth {
  name: string;
  email: string;
  password: string;
}

export interface JWTPayload {
  id: string;
  role: Role;
}
