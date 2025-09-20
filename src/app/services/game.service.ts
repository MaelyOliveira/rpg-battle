import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RankingEntry, SaveRankingData, Enemy } from '../models/game.models';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  getRanking(): Observable<RankingEntry[]> {
    return this.http.get<RankingEntry[]>(`${this.apiUrl}/ranking`);
  }

  saveRanking(data: SaveRankingData): Observable<any> {
    return this.http.post(`${this.apiUrl}/ranking`, data);
  }

  getEnemies(): Observable<Enemy[]> {
    return this.http.get<Enemy[]>(`${this.apiUrl}/enemies`);
  }

  checkServerHealth(): Observable<any> {
    return this.http.get(`${this.apiUrl}/health`);
  }
}
