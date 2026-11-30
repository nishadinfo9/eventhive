export enum Category {
  "tech",
  "music",
  "workshop",
}

export type Event = {
  organizer_id: number;
  title: string;
  description: string;
  price: number;
  category: Category;
  date: Date;
  location: string;
  total_seats: number;
  available_seats: number;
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
