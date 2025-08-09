import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConfirmationService {
  private confirmationSubject = new Subject<boolean>();

  public message: string = '';
  public title: string = '';
  public isVisible: boolean = false;

  constructor() { }

  open(title: string, message: string): Observable<boolean> {
    this.title = title;
    this.message = message;
    this.isVisible = true;
    // Return a new subject for each confirmation to avoid multi-casting issues
    this.confirmationSubject = new Subject<boolean>();
    return this.confirmationSubject.asObservable();
  }

  confirm(): void {
    this.isVisible = false;
    this.confirmationSubject.next(true);
    this.confirmationSubject.complete();
  }

  cancel(): void {
    this.isVisible = false;
    this.confirmationSubject.next(false);
    this.confirmationSubject.complete();
  }
}
