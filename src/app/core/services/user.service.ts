import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User, RegistrationData } from '../models/user.model';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}
  private apiUrl = environment.apiEndpoint + '/auth/me';

  getCurrentUser(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
