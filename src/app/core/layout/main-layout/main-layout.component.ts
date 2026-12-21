
import {
  Component,
  HostListener,
  OnInit,
  PLATFORM_ID,
  inject,
  signal
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';

import { DrawerModule } from 'primeng/drawer';

import { NavigationService } from '../../services/navigation.service';
import { PermissionService } from '../../services/permission.service';
import { MessagesService } from '../../services/messages.service';

import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';

import { NAVIGATION_CONFIG } from '../../../shared/config/navigation.config';
import { SidebarItem } from '../../../shared/models/sidebar.model';

import { BreadcrumbComponent } from '../breadcrumb/breadcrumb.component';
import { FooterComponent } from '../footer/footer.component';

import { LoadingSpinnerComponent } from
  '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    DrawerModule,
    SidebarComponent,
    TopbarComponent,
    BreadcrumbComponent,
    LoadingSpinnerComponent,
    FooterComponent
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent implements OnInit {

  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly navigationService = inject(NavigationService);
  private readonly permissionService = inject(PermissionService);
  private readonly messagesService = inject(MessagesService);

  // Estado del layout
  readonly sidebarCollapsed = signal(false);
  readonly mobileSidebarVisible = signal(false);
  readonly isMobile = signal(false);

  // Tema
  readonly isDarkTheme = signal(false);

  // Navegación
  readonly navigationSections = this.navigationService.visibleSections;

  ngOnInit(): void {
    this.navigationService.setSections(NAVIGATION_CONFIG);
    this.checkViewport();
    this.messagesService.info("Inicio Correcto", "Test Inicio");

  }

  // RESPONSIVE
  @HostListener('window:resize')
  onWindowResize(): void {
    this.checkViewport();
  }

  private checkViewport(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const mobile = window.innerWidth < 992;

    this.isMobile.set(mobile);

    if (!mobile) {
      this.mobileSidebarVisible.set(false);
    }
  }

  // SIDEBAR ESCRITORIO
  toggleSidebar(): void {
    this.sidebarCollapsed.update(value => !value);
  }

  // SIDEBAR MÓVIL
  openMobileSidebar(): void {
    this.mobileSidebarVisible.set(true);
  }

  closeMobileSidebar(): void {
    this.mobileSidebarVisible.set(false);
  }

  // NAVEGACIÓN
  onNavigation(item: SidebarItem): void {
    this.closeMobileSidebar();

    // Las rutas internas ya son gestionadas por RouterLink.
    // Los enlaces externos son gestionados por el propio navegador.
    console.log('Elemento seleccionado:', item);
  }

  // TEMA
  toggleTheme(): void {
    this.isDarkTheme.update(value => !value);

    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.toggle(
        'app-dark',
        this.isDarkTheme()
      );
    }
  }

  // PERFIL
  onProfileClick(): void {
    this.router.navigate(['/profile']);
  }

  // CONFIGURACIÓN
  onSettingsClick(): void {
    this.router.navigate(['/settings']);
  }

  // CERRAR SESIÓN
  onLogout(): void {
    // Aquí debe ejecutarse el logout real del AuthService.
    this.permissionService.clear();
    this.navigationService.clear();

    this.router.navigate(['/login']);
  }
}
