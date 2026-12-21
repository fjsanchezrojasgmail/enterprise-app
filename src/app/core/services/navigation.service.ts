import {
  Injectable,
  computed,
  inject,
  signal
} from '@angular/core';

import { PermissionService } from './permission.service';

import {
  NavigationItem,
  NavigationSection
} from '../../shared/models/navigation.model';

import { NAVIGATION_CONFIG } from '../../shared/config/navigation.config';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {

  private readonly permissionService = inject(PermissionService);

  private readonly _sections = signal<NavigationSection[]>(
    structuredClone(NAVIGATION_CONFIG)
  );

  readonly sections = this._sections.asReadonly();

  readonly visibleSections = computed(() => {
    return this._sections()
      .map(section => ({
        ...section,
        items: this.filterItems(section.items)
      }))
      .filter(section => section.items.length > 0);
  });


  /**
   * Establece toda la configuración de navegación.
   */
  setSections(sections: NavigationSection[]): void {
    this._sections.set(structuredClone(sections));
  }

  /**
   * Devuelve la configuración completa.
   */
  getSections(): NavigationSection[] {
    console.log("Secciones devueltas: ", this._sections);
    return this._sections();
  }

  /**
   * Añade una sección.
   */
  addSection(section: NavigationSection): void {
    this._sections.update(sections => [
      ...sections.filter(item => item.id !== section.id),
      section
    ]);
  }

  /**
   * Elimina una sección.
   */
  removeSection(sectionId: string): void {
    this._sections.update(sections =>
      sections.filter(section => section.id !== sectionId)
    );
  }

  /**
   * Reemplaza los elementos de una sección.
   */
  updateSection(
    sectionId: string,
    items: NavigationItem[]
  ): void {
    this._sections.update(sections =>
      sections.map(section =>
        section.id === sectionId
          ? { ...section, items }
          : section
      )
    );
  }

  /**
   * Filtra recursivamente los elementos del menú.
   */
  private filterItems(items: NavigationItem[]): NavigationItem[] {
    return items
      .filter(item => this.permissionService.canAccess({
        permissions: item.permissions,
        roles: item.roles,
        requireAllPermissions: item.requireAllPermissions,
        requireAllRoles: item.requireAllRoles
      }))
      .map(item => ({
        ...item,
        children: item.children
          ? this.filterItems(item.children)
          : undefined
      }))
      .filter(item =>
        !item.children || item.children.length > 0
        || !!item.route || !!item.externalUrl
      );
  }

  /**
   * Busca un elemento por su identificador.
   */
  findItem(itemId: string): NavigationItem | undefined {
    const search = (items: NavigationItem[]): NavigationItem | undefined => {
      for (const item of items) {
        if (item.id === itemId) {
          return item;
        }

        if (item.children?.length) {
          const result = search(item.children);

          if (result) {
            return result;
          }
        }
      }

      return undefined;
    };

    for (const section of this._sections()) {
      const result = search(section.items);

      if (result) {
        return result;
      }
    }

    return undefined;
  }

  /**
   * Limpia toda la navegación.
   */
  clear(): void {
    this._sections.set([]);
  }
}
