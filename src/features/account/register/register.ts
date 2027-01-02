import { AccountService } from './../../../core/services/account.service';
import { ToastService } from './../../../core/services/toast.service';
import { Component, inject, input, output, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RegisterCreds } from '../../../types/RegisterCreds';
import { User } from '../../../types/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './register.css',
})
export class Register {
  private accountService = inject(AccountService);
  private toastService = inject(ToastService);
  private router = inject(Router);
  cancelRegister = output<boolean>();
  protected creds = {} as RegisterCreds;

  register() {
    this.accountService.register(this.creds).subscribe({
      next: response => {
        console.log(response);
        this.toastService.success('Registration successful , Welcome to Dating App');
        this.cancel();
        this.router.navigateByUrl('/members');
      },
      error: error => {
        console.log(error);
        this.toastService.error(error.error || 'Registration failed , Please try again');
      }
    });
  }

  cancel() {
    this.cancelRegister.emit(false);
  }
}
