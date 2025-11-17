import { inject, Injectable } from '@angular/core';
import { Authen } from '../type/authen';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthenService {
  http = inject(HttpClient);
  // userName: string = '';
  constructor() { }

  getLogin(data: any) {
    return this.http.post<Authen[]>(`${environment.apiBaseUrl}/user/login`, data);
  }

  saveUserName(username: string) {
    localStorage.setItem('username', username);
    // this.userName = username;
  }

  getUserName() {
    return localStorage.getItem('username');
  }
}
