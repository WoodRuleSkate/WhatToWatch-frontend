export interface Film {
  id?: number;
  title: string;
  releaseYear: number;
  genre: string;
  description: string;
  posterUrl: string;
  director: string;
  addedBy?: number;
  createdAt?: Date;
}
