export interface IEvent {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  available_seats: number;
  price: number;
}
export interface IUpdateEvent {
  title?: string;
  description?: string;
  category?: string;
  date?: string;
  location?: string;
  total_seats?: number;
  price?: number;
}
export interface IEventQuery {
  search?: string;
}

export type IUpdateEventPayload = IUpdateEvent & {
  available_seats?: number;
};
