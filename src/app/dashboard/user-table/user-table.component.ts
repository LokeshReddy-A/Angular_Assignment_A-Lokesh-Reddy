import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, User } from '../../services/user.service';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-table.component.html',
  styleUrls: ['./user-table.component.css']
})
export class UserTableComponent implements OnInit, OnChanges {
  // parent to child pass data
  @Input() allUsers: User[] = [];
  
  // child to parent communication
  @Output() userClicked = new EventEmitter<User>();

  filteredUsers: User[] = [];
  currentQuery: string = '';

  constructor(private userService: UserService) {}

  ngOnInit() {
    // sibling communication using behavior subject
    this.userService.searchQuery$.subscribe(query => {
      this.currentQuery = query;
      this.applyFilter();
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['allUsers']) {
      this.applyFilter();
    }
  }

  applyFilter() {
    if (!this.currentQuery) {
      this.filteredUsers = [...this.allUsers];
      return;
    }
    
    const lowerQuery = this.currentQuery.toLowerCase();
    this.filteredUsers = this.allUsers.filter(u => 
      u.username.toLowerCase().includes(lowerQuery) || 
      u.id.toString().includes(lowerQuery)
    );
  }

  onRowClick(user: User) {
    // send data from child to parent
    this.userClicked.emit(user);
  }
}
