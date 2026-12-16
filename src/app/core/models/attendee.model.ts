export interface Attendee {
  user: { id: string; username: string; email: string };
  joinedAt: string;
  status: string;
}
