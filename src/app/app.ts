import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { HeaderComponent } from './core/components/header/header.component';
import { AlertComponent } from './core/components/alert/alert.component';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/auth/auth.service';
import { filter, map, startWith } from 'rxjs/operators';
import { combineLatest, Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, AlertComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TallerAngularV2');
  private authService = inject(AuthService);
  private router = inject(Router);

  // Muestra el header sólo si está autenticado y no está en /login o /register
  showHeader$: Observable<boolean> = combineLatest([
    this.authService.isAuthenticated$,
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      startWith(null),
      map(() => this.router.url)
    )
  ]).pipe(map(([auth, url]) => auth && !['/login', '/register'].includes(url)));
}
