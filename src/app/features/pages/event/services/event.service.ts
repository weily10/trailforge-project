import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { User } from 'src/app/core/models/user.model';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private apiUrl = environment.apiEndpoint + '/api/events';

  constructor(private http: HttpClient) {}

  saveEvent(eventData: FormData): Observable<any> {
    return this.http.post(this.apiUrl + '/save', eventData);
  }

  getEvents(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getEventsWithAttendees(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/withAttendees');
  }

  getMyEvents(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/mine');
  }

  getEventById(id: string): Observable<any> {
    return this.http.get<any>(this.apiUrl + `/${id}`);
  }

  joinEvent(userId: string, eventId: string): Observable<any> {
    // Generates: http://localhost:8080/api/events/12345/join?userId=67890
    const url = `${this.apiUrl}/${eventId}/join?userId=${userId}`;

    return this.http.post<any>(url, {});
  }

  getAttendees(eventId: string): Observable<any[]> {
    const url = `${this.apiUrl}/${eventId}/attendees`;
    return this.http.get<any[]>(url, {});
  }

  cancelEvent(eventId: string, hostId: string): Observable<any> {
    console.log(eventId, 'host', hostId);

    const url = `${this.apiUrl}/${eventId}/${hostId}/cancelEvent`;
    return this.http.put<any>(url, {});
  }
}
