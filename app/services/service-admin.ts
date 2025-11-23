import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { Admin } from '../models/admin';

@Injectable({
  providedIn: 'root',
})
export class ServiceAdmin {
  user!: string;
  pwd!:string
    private http: HttpClient = inject(HttpClient);
  private API_URL = 'http://localhost:3000/admin';
getAdmin(): Observable<any> {
    return this.http.get(this.API_URL);
  }


guard(username: string, pass: string): Observable<boolean> {
  return this.getAdmin().pipe(
    map(res => {
      this.user = res.username;
      this.pwd = res.password;
      let connected = username == this.user && pass == this.pwd;
      if (connected) {
        localStorage.setItem("state", "connected");
      }
      else
        localStorage.setItem("state", "disconnected");
      return connected;
    })
  );
}
 logOut() {
 localStorage.setItem('state', 'disconnected')
 }
 changerMdp(admin:Admin){
      return this.http.put<any>(`${this.API_URL}`,admin);

 }
  }

