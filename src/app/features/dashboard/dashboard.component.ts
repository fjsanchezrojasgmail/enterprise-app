import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TableComponent } from '../../core/layout/table/table.component'

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ButtonModule,TableComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {}
