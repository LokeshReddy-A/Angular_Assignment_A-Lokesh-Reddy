import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, AsyncSubject, ReplaySubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  address: {
    city: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // We use behavior subject to store search query. It has an initial value and emits current value to new subscribers
  private searchQuerySubject = new BehaviorSubject<string>('');
  searchQuery$ = this.searchQuerySubject.asObservable();

  // Replay subject is taught to cache the users list so if we navigate back, we get them instantly
  private usersSubject = new ReplaySubject<User[]>(1);
  users$ = this.usersSubject.asObservable();

  // Async subject to emit exactly once when the first fetch is done
  private loadCompleteSubject = new AsyncSubject<boolean>();
  loadComplete$ = this.loadCompleteSubject.asObservable();

  constructor(private http: HttpClient) { }

  // Simple API call to fetch users
  fetchUsers() {
    this.http.get<User[]>('https://jsonplaceholder.typicode.com/users').pipe(
      tap(users => {
        this.usersSubject.next(users);
        // mark load as complete
        this.loadCompleteSubject.next(true);
        this.loadCompleteSubject.complete();
      })
    ).subscribe();
  }

  // Update search query for sibling communication
  setSearchQuery(query: string) {
    this.searchQuerySubject.next(query);
  }
}
