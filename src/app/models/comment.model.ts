export interface Comment {
  id?: number;
  filmId: number;
  userId: number;
  userName?: string;
  content: string;
  createdAt?: Date;
  }
