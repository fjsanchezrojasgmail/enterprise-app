import { Component } from '@angular/core';
import { TableComponent } from '../../core/layout/table/table.component';

@Component({
  selector: 'app-users-component',
  imports: [TableComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {}
