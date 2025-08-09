import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Notification {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  id: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationsSubject = new BehaviorSubject<Notification[]>([]); // Holds the current list of notifications
  private notifications: Notification[] = []; // Internal array

  private nextId = 0;

  constructor() { }

  getNotifications(): Observable<Notification[]> { // Now emits an array
    return this.notificationsSubject.asObservable();
  }

  private emitNotifications(): void {
    this.notificationsSubject.next([...this.notifications]); // Emit a copy of the current array
  }

  show(message: string, type: 'success' | 'error' | 'info' | 'warning'): void {
    const notification: Notification = { message, type, id: this.nextId++ };
    this.notifications.push(notification);
    this.emitNotifications(); // Emit the updated list

    // Remove notification after a few seconds
    setTimeout(() => {
      this.removeNotification(notification.id);
    }, 5000); // 5 seconds
  }

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  info(message: string): void {
    this.show(message, 'info');
  }

  warning(message: string): void {
    this.show(message, 'warning');
  }

  removeNotification(id: number): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.emitNotifications(); // Emit the updated list after removal
  }

  // This method is no longer strictly necessary if getNotifications emits the full list
  // but can be kept for direct access if needed.
  getCurrentNotifications(): Notification[] {
    return [...this.notifications];
  }
}