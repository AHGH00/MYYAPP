import { Injectable, inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard {
  private authService = inject(AuthService);
  private router = inject(Router);
  
  canActivate(): boolean {
    if (this.authService.getAuthStatus()) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}

/**
 * Functional guard for protecting routes
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  if (authService.getAuthStatus()) {
    return true;
  }
  router.navigate(['/login']);
  return false;
};
