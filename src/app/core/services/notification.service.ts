
import { Injectable, inject } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private messageService = inject(MessageService);

  /**
   * Notificación de éxito
   */
  success(
    message: string,
    title: string = 'Operación correcta'
  ): void {
    this.messageService.add({
      severity: 'success',
      summary: title,
      detail: message,
      life: 3000
    });
  }

  /**
   * Notificación de error
   */
  error(
    message: string,
    title: string = 'Error'
  ): void {
    this.messageService.add({
      severity: 'error',
      summary: title,
      detail: message,
      life: 5000
    });
  }

  /**
   * Notificación informativa
   */
  info(
    message: string,
    title: string = 'Información'
  ): void {
    this.messageService.add({
      severity: 'info',
      summary: title,
      detail: message,
      life: 3000
    });
  }

  /**
   * Notificación de advertencia
   */
  warning(
    message: string,
    title: string = 'Advertencia'
  ): void {
    this.messageService.add({
      severity: 'warn',
      summary: title,
      detail: message,
      life: 4000
    });
  }

  /**
   * Limpiar todas las notificaciones
   */
  clear(): void {
    this.messageService.clear();
  }

}
