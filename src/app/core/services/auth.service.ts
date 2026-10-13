import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User, RegistrationData } from '../models/user.model';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = `${environment.apiEndpoint}/auth`;

  constructor(private http: HttpClient) {}

  register(userData: RegistrationData): Observable<User> {
    // This sends a POST request to http://localhost:8080/api/users/register
    return this.http.post<User>(`${this.apiUrl}/register`, userData);
  }

  login(credentials: User): Observable<User> {
    console.log('getting url', `${this.apiUrl}/login`);
    
    // This sends a POST request to http://localhost:8080/api/users/login
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((response: any) => {
        // Assuming the response contains a token
        if (response.token) {
          sessionStorage.setItem('authToken', response.token);
        }
      }),
    );
  }

  getToken() {
    return sessionStorage.getItem('authToken');
  }
}
