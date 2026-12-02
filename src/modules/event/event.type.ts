export enum Category {
  "tech",
  "music",
  "workshop",
}

export interface EventResponse {
  id: number
  title: string;
  description: string;
  category: Category;
  event_date: Date;
  location: string;
  total_seats: number;
  available_seats: number;
  price: number;
  organizer_id: number;
  created_at: Date;
  updated_at: Date;
};

export type EventInput = {
  title: string;
  description: string;
  price: number;
  category: Category;
  event_date: Date;
  location: string;
  total_seats: number;
  available_seats: number;
  organizer_id: number
};
