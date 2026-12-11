import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { UserData } from '../models/user.model';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}
  private apiUrl = environment.apiEndpoint + '/auth/me';

  userData = signal<UserData | null>(null);

  loadCurrentUser() {
    return this.http.get<UserData>(this.apiUrl).pipe(
      tap((user) => {
        this.userData.set(user);
        console.log('this.userData', this.userData());
      }),
    );
  }

  // getCurrentUser(): Observable<UserData> {
  //   return this.http.get<UserData>(this.apiUrl);
  // }
}
