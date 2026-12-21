import { Component, inject, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

// PrimeNG
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService } from 'primeng/api';

// Models
import { TableRecord } from './model/table-record';
import { UserRecord } from './model/user-record';
import { TableType, TableData } from '../../../shared/models/table.model'

// Services
import { NotificationService } from '../../services/notification.service';
import { UserService } from '../../services/user.service';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { LoadingSpinnerComponent } from
  '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [
    FormsModule,
    TableModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
    TextareaModule,
    TooltipModule,
    ConfirmDialogModule,
    LoadingSpinnerComponent,
  ],
  providers: [
    ConfirmationService
  ],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent implements OnInit{

  @Input() tableType: TableType = 'record';

  private notificationService = inject(NotificationService);
  private confirmationService = inject(ConfirmationService);
  private usersService = inject(UserService);

  //loader;

  loading = false;

  // --------------------------------
  // DATOS
  // --------------------------------

  userRecords: UserRecord[] = [];

  records: TableRecord[] = [
    {
      id: 1,
      name: 'Hemograma completo',
      category: 'Hematología',
      status: 'Activo',
      description: 'Análisis completo de células sanguíneas.',
      createdAt: '2026-12-01'
    },
    {
      id: 2,
      name: 'Glucosa en sangre',
      category: 'Bioquímica',
      status: 'Pendiente',
      description: 'Determinación de niveles de glucosa.',
      createdAt: '2026-12-02'
    },
    {
      id: 3,
      name: 'Perfil lipídico',
      category: 'Bioquímica',
      status: 'Completado',
      description: 'Análisis de colesterol y triglicéridos.',
      createdAt: '2026-12-03'
    },
    {
      id: 4,
      name: 'Análisis de orina',
      category: 'Urología',
      status: 'Activo',
      description: 'Estudio general de orina.',
      createdAt: '2026-12-04'
    }
  ];



  ngOnInit(): void {
  if (this.isUserTable) {
    this.loadUsers();
  }
}

  // Devuelve los datos correspondientes al tipo de tabla.
  get currentRecords(): TableData[] {
    return this.isUserTable
      ? this.userRecords
      : this.records;
  }

  get isUserTable(): boolean {
    return this.tableType === 'user';
  }

  get tableTitle(): string {
    return this.isUserTable
      ? 'Listado de usuarios'
      : 'Listado de pruebas';
  }

  get tableDescription(): string {
    return this.isUserTable
      ? 'Gestión de usuarios'
      : 'Gestión de registros de prueba';
  }

  private loadUsers(): void {

  this.loading = true;

  this.usersService.getUsers().subscribe({
    next: users => {
      this.userRecords =[...users];
      this.loading = false;
    },
    error: error => {
      console.error('Error al cargar usuarios:', error);

      this.notificationService.error(
        'No se pudieron cargar los usuarios.'
      );

      this.loading = false;
    }
  });
}

  // --------------------------------
  // DIÁLOGOS
  // --------------------------------

  detailDialogVisible = false;
  editDialogVisible = false;

  selectedRecord: TableData | null = null;

  // Formularios específicos de cada tipo.
  editRecordForm: TableRecord = this.emptyRecord();
  editUserForm: UserRecord = this.emptyUser();

  private emptyRecord(): TableRecord {
    return {
      id: 0,
      name: '',
      category: '',
      status: 'Activo',
      description: '',
      createdAt: ''
    };
  }

  private emptyUser(): UserRecord {
    return {
      id: 0,
      name: '',
      email: '',
      password: '',
      role: 'user',
      status: 'Activo',
      description: '',
      createdAt: ''
    };
  }

  // --------------------------------
  // DETALLE
  // --------------------------------

  showDetails(record: TableData): void {
    this.selectedRecord = record;
    this.detailDialogVisible = true;
  }

  closeDetails(): void {
    this.detailDialogVisible = false;
    this.selectedRecord = null;
  }

  // --------------------------------
  // EDICIÓN
  // --------------------------------

  editRecord(record: TableData): void {
    if (this.isUserTable) {
      this.editUserForm = {
        ...(record as UserRecord)
      };
    } else {
      this.editRecordForm = {
        ...(record as TableRecord)
      };
    }

    this.editDialogVisible = true;
  }

  saveRecord(): void {
    if (this.isUserTable) {
      this.saveUser();
    } else {
      this.saveTableRecord();
    }
  }

  private saveTableRecord(): void {
    if (
      !this.editRecordForm.name.trim() ||
      !this.editRecordForm.category.trim()
    ) {
      this.notificationService.warning(
        'El nombre y la categoría son obligatorios.'
      );
      return;
    }

    const index = this.records.findIndex(
      record => record.id === this.editRecordForm.id
    );

    if (index !== -1) {
      this.records[index] = { ...this.editRecordForm };

      this.notificationService.success(
        'El registro se ha actualizado correctamente.'
      );

      this.cancelEdit();
    }
  }

  private saveUser(): void {
    if (
      !this.editUserForm.name.trim() ||
      !this.editUserForm.email.trim() ||
      !this.editUserForm.role.trim()
    ) {
      this.notificationService.warning(
        'El nombre, el email y el rol son obligatorios.'
      );
      return;
    }

    const index = this.userRecords.findIndex(
      user => user.id === this.editUserForm.id
    );

    if (index !== -1) {
      this.userRecords[index] = { ...this.editUserForm };

      this.notificationService.success(
        'El usuario se ha actualizado correctamente.'
      );

      this.cancelEdit();
    }
  }

  cancelEdit(): void {
    this.editDialogVisible = false;
    this.editRecordForm = this.emptyRecord();
    this.editUserForm = this.emptyUser();
  }

  // --------------------------------
  // ELIMINACIÓN
  // --------------------------------

  deleteRecord(record: TableData): void {
    this.confirmationService.confirm({
      message: `¿Estás seguro de eliminar "${record.name}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Eliminar',
      rejectLabel: 'Cancelar',

      accept: () => {
        if (this.isUserTable) {
          this.userRecords = this.userRecords.filter(
            user => user.id !== record.id
          );
        } else {
          this.records = this.records.filter(
            item => item.id !== record.id
          );
        }

        this.notificationService.success(
          this.isUserTable
            ? 'El usuario se ha eliminado correctamente.'
            : 'El registro se ha eliminado correctamente.'
        );
      }
    });
  }
}
