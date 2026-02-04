import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private API = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  /**
   * Analyze a captured webcam frame
   */
  analyze(formData: FormData): Observable<any> {
    return this.http.post(`${this.API}/analyze`, formData);
  }
}
