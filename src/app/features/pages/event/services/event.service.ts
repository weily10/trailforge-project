import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { eventType } from '../../../../models/eventType.model';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private apiUrl = 'http://localhost:8080/api/events/save';

  constructor(private http: HttpClient) {}

  saveEvent(eventData: FormData): Observable<any> {
    return this.http.post(this.apiUrl, eventData);
  }

  getEvents(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:8080/api/events');
  }

  getEventById(id: string): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/api/events/${id}`);
  }
}
