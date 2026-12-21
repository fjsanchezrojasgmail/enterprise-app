import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';
import { MenuModule } from 'primeng/menu';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { TooltipModule } from 'primeng/tooltip';

import { MenuItem } from 'primeng/api';

import { TopbarUser } from '../../../shared/models/topbar.model';
import { TopbarNotification } from '../../../shared/models/topbar.model';
import { LanguageOption } from '../../../shared/models/topbar.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    BadgeModule,
    AvatarModule,
    MenuModule,
    OverlayBadgeModule,
    TooltipModule,
  ],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
})
export class TopbarComponent {
  private readonly router = inject(Router);
  private authService = inject(AuthService);

  @Input() sidebarCollapsed = false;

  @Input() user: TopbarUser = {
    name: 'Usuario',
    email: 'usuario@empresa.com',
    initials: 'US',
    role: 'Administrador',
  };

  //con una notificacion de prueba
  @Input() notifications: TopbarNotification[] = [
    {
      id: 0,
      title: 'Notificacion prueba',
      description: 'prueba',
      date: '2026-12-19 23:12:45',
      read: false,
      icon: 'icon',
      route: 'route',
    },
  ];

  @Input() currentLanguage = 'es';

  @Input() languages: LanguageOption[] = [
    { label: 'Español', value: 'es', flag: '🇪🇸' },
    { label: 'English', value: 'en', flag: '🇬🇧' },
  ];

  @Input() isDarkTheme = false;

  @Input() showSearch = true;

  @Input() showLanguageSelector = true;

  @Input() showNotifications = true;

  @Input() showUserMenu = true;

  @Output() sidebarToggle = new EventEmitter<void>();

  @Output() mobileSidebarToggle = new EventEmitter<void>();

  @Output() themeToggle = new EventEmitter<boolean>();

  @Output() languageChange = new EventEmitter<string>();

  @Output() search = new EventEmitter<string>();

  @Output() notificationClick = new EventEmitter<TopbarNotification>();

  @Output() markAllNotificationsRead = new EventEmitter<void>();

  @Output() profileClick = new EventEmitter<void>();

  @Output() settingsClick = new EventEmitter<void>();

  @Output() logoutClick = new EventEmitter<void>();

  searchValue = '';

  userMenuItems: MenuItem[] = [];

  get unreadNotifications(): number {
    return this.notifications.filter((notification) => !notification.read).length;
  }

  get userInitials(): string {
    if (this.user.initials) {
      return this.user.initials;
    }

    return this.user.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join('')
      .toUpperCase();
  }

  get notificationMenuItems(): MenuItem[] {
    return this.notifications.map((notification) => ({
      label: notification.title,
      icon: notification.icon ?? 'pi pi-bell',
      styleClass: notification.read ? 'notification-read' : 'notification-unread',
      command: () => this.notificationClick.emit(notification),
    }));
  }

  ngOnInit(): void {
    this.buildUserMenu();
  }

  ngOnChanges(): void {
    this.buildUserMenu();
  }

  private buildUserMenu(): void {
    this.userMenuItems = [
      {
        label: this.user.name,
        items: [
          {
            label: 'Mi perfil',
            icon: 'pi pi-user',
            command: () => this.profileClick.emit(),
          },
          {
            label: 'Configuración',
            icon: 'pi pi-cog',
            command: () => this.settingsClick.emit(),
          },
          {
            separator: true,
          },
          {
            label: 'Cerrar sesión',
            icon: 'pi pi-sign-out',
            styleClass: 'text-danger',
            command: () => this.logoutClick.emit(),
          },
        ],
      },
    ];
  }

  onSearch(): void {
    const value = this.searchValue.trim();

    if (!value) {
      return;
    }

    this.search.emit(value);
  }

  onLanguageChange(language: string): void {
    this.languageChange.emit(language);
  }

  onThemeToggle(): void {
    this.themeToggle.emit(!this.isDarkTheme);
  }

  onMarkAllRead(): void {
    this.markAllNotificationsRead.emit();
  }

  openMobileSidebar(): void {
    this.mobileSidebarToggle.emit();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}
