export class eventType {
  id?: string | null;
  imgUrl?: string | null;
  title!: string | null;
  attendeeCount?: number | null;
  date!: Date | null;
  location!: string | null;
  summary!: string | null;
  hostUserName?: {
    email: string | null;
    id: string | null;
  };
  active?: number;
}
