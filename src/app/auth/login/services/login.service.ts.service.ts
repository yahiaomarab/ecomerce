import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class LoginServiceTsService {
  constructor(private http: HttpClient) {}
  userLogin(email: String, password: String) {
    return this.http.post(environment.baseUrl + 'auth/login', {
      email: email,
      password: password,
    });
  }
}
