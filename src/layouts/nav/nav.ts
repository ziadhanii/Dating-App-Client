import { ToastService } from './../../core/services/toast.service';

import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../core/services/account.service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LoginCreds } from '../../types/LoginCreds';

@Component({
  selector: 'app-nav',
  imports: [FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './nav.css',
})
export class Nav {
  protected accountService = inject(AccountService);
  private toastService = inject(ToastService);
  private router = inject(Router);
  protected creds = {} as LoginCreds;
  protected readonly mobileMenuOpen = signal(false);

  login() {
    this.accountService.login(this.creds).subscribe({
      next: (response) => {
        this.router.navigateByUrl('/members');
        this.toastService.success(`Welcome back , ${response.displayName}`);
        this.creds = {} as LoginCreds;
      },
      error: (error) => {
        console.error('Login failed', error);
        this.toastService.error(error.error || 'Login failed , Please check your credentials');
      },
    });
  }

  logout() {
    this.accountService.logout();
    this.toastService.info('You have been logged out successfully');
    this.router.navigateByUrl('/');
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update((open) => !open);
  }
}
