export type CreateBookingInput = {
  event_id: number;
  tickets_booked: number;
};

export type BookingInsert = {
  event_id: number;
  attendee_id: number;
  tickets_booked: number;
  total_price: number;
  status: "confirmed" | "cancelled";
};