import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchComponent } from './search/search.component';
import { UserTableComponent } from './user-table/user-table.component';
import { UserService, User } from '../services/user.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SearchComponent, UserTableComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  users: User[] = [];
  selectedUserMessage: string = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    // trigger simple api call to fetch users
    this.userService.fetchUsers();

    // subscribe to replay subject to get users list even if we left the view and came back
    this.userService.users$.subscribe(data => {
      this.users = data;
    });

    // just an example of async subject triggering when data is fully loaded
    this.userService.loadComplete$.subscribe(() => {
      console.log('Initial user load complete - triggered by async subject');
    });
  }

  // receiving data from child to parent via event emitter
  handleUserClick(user: User) {
    this.selectedUserMessage = `You clicked on ${user.name} from ${user.address.city}`;
  }
}
