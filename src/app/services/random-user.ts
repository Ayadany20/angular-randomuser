import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RandomUserService {

  private http = inject(HttpClient);

  private api = 'https://randomuser.me/api/';

  obtenerPersona(): Observable<any> {
    return this.http.get<any>(this.api);
  }
}