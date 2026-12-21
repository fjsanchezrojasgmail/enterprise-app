import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [BreadcrumbModule],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss'
})
export class BreadcrumbComponent implements OnInit {

  private readonly router = inject(Router);

  items: MenuItem[] = [];

  home: MenuItem = {
    icon: 'pi pi-home',
    routerLink: '/dashboard'
  };

  ngOnInit(): void {
    this.buildBreadcrumbs();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.buildBreadcrumbs();
      });
  }

  private buildBreadcrumbs(): void {
    const breadcrumbs: MenuItem[] = [];
    const root = this.router.routerState.snapshot.root;

    this.collectBreadcrumbs(root, [], breadcrumbs);

    // La última posición representa la página actual.
    this.items = breadcrumbs.map((item, index) => {
      const isLast = index === breadcrumbs.length - 1;

      return {
        ...item,
        disabled: isLast,
        routerLink: isLast ? undefined : item.routerLink
      };
    });
  }

  private collectBreadcrumbs(
    route: ActivatedRouteSnapshot,
    parentSegments: string[],
    breadcrumbs: MenuItem[]
  ): void {

    const currentSegments = [
      ...parentSegments,
      ...route.url.map(segment => segment.path)
    ];

    const label = route.data['breadcrumb'];

    if (label) {
      breadcrumbs.push({
        label,
        routerLink: '/' + currentSegments.join('/')
      });
    }

    if (route.firstChild) {
      this.collectBreadcrumbs(
        route.firstChild,
        currentSegments,
        breadcrumbs
      );
    }
  }
}
