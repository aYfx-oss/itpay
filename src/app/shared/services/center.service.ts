import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, of } from 'rxjs';
import { NotificationService } from './notification.service';

export interface Contact {
  firstName: string;
  lastName: string;
  firstPhoneNumber: string;
  secondPhoneNumber: string;
  fax: string;
  email: string;
}

export interface Institution {
  id: string;
  reference: string;
  initial: string;
  name: string;
  acquirerId: string;
  country: string;
  status: string;
  logo: string;
  affiliationId: string;
  contact: Contact;
  centerId: string;
}

export interface Center {
  id: string;
  reference: string;
  name: string;
  country: string;
  status: string;
  logo: string;
  contact: Contact;
  timeZone: string;
  institutions: Institution[];
}

@Injectable({
  providedIn: 'root'
})
export class CenterService {
  private apiUrl = 'http://localhost:8080/api/v1/centers';

  constructor(private http: HttpClient, private notificationService: NotificationService) { }

  getAllCenters(): Observable<Center[]> {
    return this.http.get<Center[]>(this.apiUrl).pipe(
      catchError(this.handleError<Center[]>('getAllCenters', []))
    );
  }

  addCenter(center: Partial<Center>): Observable<Center> {
    return this.http.post<Center>(this.apiUrl, center).pipe(
      tap(() => this.notificationService.success('Centre ajouté avec succès!')),
      catchError(this.handleError<Center>('addCenter'))
    );
  }

  getCenterById(id: string): Observable<Center> {
    return this.http.get<Center>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError<Center>(`getCenterById id=${id}`))
    );
  }

  deleteCenter(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.notificationService.success('Centre supprimé avec succès!')),
      catchError(this.handleError<void>(`deleteCenter id=${id}`))
    );
  }

  updateCenter(id: string, center: Partial<Center>): Observable<Center> {
    return this.http.put<Center>(`${this.apiUrl}/${id}`, center).pipe(
      tap(() => this.notificationService.success('Centre mis à jour avec succès!')),
      catchError(this.handleError<Center>('updateCenter'))
    );
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(error); // log to console instead
      this.notificationService.error(`${operation} failed: ${error.message}`);
      return of(result as T);
    };
  }
}