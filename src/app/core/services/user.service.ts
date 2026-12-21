
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';
import { CacheService } from './cache.service';
import { UserRecord } from '../layout/table/model/user-record';



export interface User {
  id: string;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http = inject(HttpClient);
  private cache = inject(CacheService);

  private readonly apiUrl = 'http://localhost:3000/users';
  private readonly cacheKey = 'users:list';

  getUsers(): Observable<UserRecord[]> {

    const cached = this.cache.get<UserRecord[]>(this.cacheKey);

    if (cached !== null) {
      return of(cached);
    }

    return this.http.get<UserRecord[]>(this.apiUrl).pipe(
      tap(users => {
        this.cache.set(
          this.cacheKey,
          users,
          5 * 60 * 1000
        );
      })
    );
  }

  invalidateCache(): void {
    this.cache.delete(this.cacheKey);
  }
}
