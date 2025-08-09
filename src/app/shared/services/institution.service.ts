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

export interface Page<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

@Injectable({
  providedIn: 'root'
})
export class InstitutionService {
  private apiUrl = 'http://localhost:8080/api/v1/institutions';

  constructor(private http: HttpClient, private notificationService: NotificationService) { }

  getInstitutions(page: number, size: number): Observable<Page<Institution>> {
    return this.http.get<Page<Institution>>(`${this.apiUrl}?page=${page}&size=${size}`).pipe(
      catchError(this.handleError<Page<Institution>>('getInstitutions'))
    );
  }

  deleteInstitution(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.notificationService.success('Institution supprimée avec succès!')),
      catchError(this.handleError<void>(`deleteInstitution id=${id}`))
    );
  }

  addInstitution(institution: Partial<Institution>): Observable<Institution> {
    return this.http.post<Institution>(this.apiUrl, institution).pipe(
      tap(() => this.notificationService.success('Institution ajoutée avec succès!')),
      catchError(this.handleError<Institution>('addInstitution'))
    );
  }

  updateInstitution(id: string, institution: Partial<Institution>): Observable<Institution> {
    return this.http.put<Institution>(`${this.apiUrl}/${id}`, institution).pipe(
      tap(() => this.notificationService.success('Institution mise à jour avec succès!')),
      catchError(this.handleError<Institution>('updateInstitution'))
    );
  }

  getInstitutionById(id: string): Observable<Institution> {
    return this.http.get<Institution>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError<Institution>(`getInstitutionById id=${id}`))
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