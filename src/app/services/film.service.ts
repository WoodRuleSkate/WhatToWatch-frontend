import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Film } from '../models/film.model';
import { Comment } from '../models/comment.model';

@Injectable({
  providedIn: 'root'
})
export class FilmService {
  private apiUrl = 'http://localhost:3001/api/films';

  constructor(private http: HttpClient) {}

  // Get all movies
  getFilms(filters?: {genre?: string, year?: number}): Observable<Film[]> {
    let url = this.apiUrl;

    // If there are filters, add them as query parameters
    if(filters) {
      const params = new URLSearchParams();
      if(filters.genre) {
        params.append('genre', filters.genre);
      }
      if(filters.year) {
        params.append('year', filters.year.toString());
      }
      if(params.toString()) {
        url += `?${params.toString()}`;
      }
    }

    return this.http.get<Film[]>(url);
  }

  // Get a single movie by ID
  getFilm(id: number): Observable<Film> {
    return this.http.get<Film>(`${this.apiUrl}/${id}`);
  }
  // Add a new movie
  addFilm(film: Film): Observable<Film> {
    return this.http.post<Film>(this.apiUrl, film);
  }
  // Update an existing movie
  updateFilm(id: number, film: Film): Observable<Film> {
    return this.http.put<Film>(`${this.apiUrl}/${id}`, film);
  }
  // Delete a movie
  deleteFilm(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  // Get comments for a movie
  getComments(filmId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.apiUrl}/${filmId}/comments`);
  }

  // Add a comment to a movie
  addComment(filmId: number, content: string): Observable<Comment> {
    return this.http.post<Comment>(`${this.apiUrl}/${filmId}/comments`, { content });
  }
  // Get a list of genres
  getGenres(): Observable<string[]> {
    return this.http.get<string[]>(`http://localhost:3001/api/genres`);
  }

}
