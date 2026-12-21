import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  output,
  Output,
  signal
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { TooltipModule } from 'primeng/tooltip';
import {
  NavigationItem,
  NavigationSection
} from '../../../shared/models/navigation.model';



@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    TooltipModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {

  @Input() collapsed = false;
  @Input() mobile = false;

  @Input() appName = 'Enterprise';
  @Input() appSubtitle = 'Management System';
  @Input() appLogo?: string;
  @Input() version = 'v1.0.0';

  @Input() sections: NavigationSection[] = [];

  //@Input() userPermissions: string[] = [];
  //@Input() userRoles: string[] = [];

  @Output() notificationClick =
      new EventEmitter<NavigationItem>();

  navigate = output<NavigationItem>();

  expandedItems = signal<Set<string>>(new Set());

  private readonly activeMatchOptions = {
    paths: 'subset' as const,
    queryParams: 'ignored' as const,
    matrixParams: 'ignored' as const,
    fragment: 'ignored' as const
  };

  constructor(private readonly router: Router) {}

  ngOnInit(): void {
    this.expandActiveItems();
  }


  /**
   * Filtra las secciones y sus elementos según los permisos.
   */
  /**
 * Las secciones ya llegan filtradas desde NavigationService.
 */
get visibleSections(): NavigationSection[] {
  return this.sections;
}

  private filterItems(items: NavigationItem[]): NavigationItem[] {
    return items
      //.filter(item => this.hasAccess(item))
      .map(item => ({
        ...item,
        children: item.children
          ? this.filterItems(item.children)
          : undefined
      }));
  }



  /**
   * Determina si un elemento tiene submenús.
   */
  hasChildren(item: NavigationItem): boolean {
    return !!item.children?.length;
  }

  /**
   * Comprueba si un elemento está expandido.
   */
  isExpanded(item: NavigationItem): boolean {
    return this.expandedItems().has(item.id);
  }

  /**
   * Abre o cierra un submenú.
   */
  toggleItem(item: NavigationItem): void {
    if (!this.hasChildren(item)) {
      return;
    }

    const current = new Set(this.expandedItems());

    if (current.has(item.id)) {
      current.delete(item.id);
    } else {
      current.add(item.id);
    }

    this.expandedItems.set(current);
  }

  /**
   * Comprueba si la ruta del elemento está activa.
   */
  isRouteActive(route?: string): boolean {
    if (!route) {
      return false;
    }

    return this.router.isActive(
      route,
      this.activeMatchOptions
    );
  }

  /**
   * Comprueba si un elemento o alguno de sus hijos está activo.
   */
  isItemActive(item: NavigationItem): boolean {
    if (this.isRouteActive(item.route)) {
      return true;
    }

    return item.children?.some(child =>
      this.isItemActive(child)
    ) ?? false;
  }

  /**
   * Expande automáticamente los padres de la ruta activa.
   */
  expandActiveItems(): void {
    const expanded = new Set(this.expandedItems());

    const visit = (items: NavigationItem[]): void => {
      for (const item of items) {
        if (item.children?.length) {
          if (item.children.some(child => this.isItemActive(child))) {
            expanded.add(item.id);
          }

          visit(item.children);
        }
      }
    };

    for (const section of this.visibleSections) {
      visit(section.items);
    }

    this.expandedItems.set(expanded);
  }

  /**
   * Notifica al layout cuando se selecciona una opción.
   */
  onNavigate(item: NavigationItem): void {
    if (item.disabled) {
      return;
    }

    if (item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
    }

    this.navigate.emit(item);
  }

  /**
   * Limpia el estado de expansión.
   */
  collapseAll(): void {
    this.expandedItems.set(new Set());
  }
}
