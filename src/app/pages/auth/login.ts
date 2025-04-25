import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { CommonModule } from '@angular/common';
import { AppFloatingConfigurator } from '../../layout/component/app.floatingconfigurator';
import { UserService } from '../../services/user.service';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { NgxUiLoaderService } from 'ngx-ui-loader';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ToastModule, ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule],
  providers: [MessageService], // Provide MessageService
  template: `
        <p-toast></p-toast> <!-- Snackbar Component -->
    
      <div class="bg-surface-50 dark:bg-surface-950 flex align-items-center justify-content-center min-h-screen overflow-hidden" style="width: 100vw;">
       <div class="flex flex-column align-items-center justify-content-center">
        <div class="border-round-3xl p-3" style="background: linear-gradient(180deg, var(--primary-color) 10%, rgba(33,150,243,0) 30%)">
          <div class="w-full bg-surface-0 dark:bg-surface-900 p-4 sm:p-6 md:p-8" style="border-radius: 53px;">
            <div class="text-center mb-4">
              <svg viewBox="0 0 54 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="mb-4" style="width: 4rem; margin: 0 auto;">
                <!-- Your logo here -->
              </svg>
              <div class="text-surface-900 dark:text-surface-0 text-3xl font-medium mb-3">Welcome!</div>
              <span class="text-color-secondary font-medium">Sign in to continue</span>
            </div>

            <form #loginForm="ngForm" (ngSubmit)="submitLogin()">
              <div class="mb-3">
                <label for="email1" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">Email</label>
                <input 
                  pInputText 
                  id="email1" 
                  type="text" 
                  placeholder="Email address" 
                  class="w-full md:w-30rem mb-2" 
                  [(ngModel)]="email" 
                  name="email" 
                  required 
                />
                <div *ngIf="emailError" class="text-red-500 text-sm mt-1">Email is required.</div>
              </div>

              <div class="mb-3">
              <label for="password1" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">Password</label>
              <p-password 
                id="password1"
                [(ngModel)]="password"
                name="password"
                placeholder="Password"
                [toggleMask]="true"
                styleClass="w-full md:w-30rem mb-2" 
                [feedback]="false">
              </p-password>
              <div *ngIf="passwordError" class="text-red-500 text-sm mt-1">Password is required.</div>
            </div>


              <div class="flex justify-content-between mt-4">
                <p-button 
                  label="Back To Home" 
                  icon="pi pi-arrow-left" 
                  class="p-button-secondary" 
                  (click)="goToLanding()">
                </p-button>
                <p-button 
                  type="submit" 
                  label="Sign In">
                </p-button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
    `
})
export class Login {
  email: string = '';
  password: string = '';
  checked: boolean = false;
  emailError: boolean = false;
  passwordError: boolean = false;

  constructor(
    private router: Router,
    private userService: UserService,
    private messageService: MessageService,
    private ngxLoader: NgxUiLoaderService
  ) { }

  submitLogin() {
    this.emailError = !this.email;
    this.passwordError = !this.password;

    if (this.emailError || this.passwordError) {
      this.messageService.add({ severity: 'error', summary: 'Validation Error', detail: 'Please fill in all required fields.' });
      return;
    }

    this.ngxLoader.start();

    const loginData = { email: this.email, password: this.password };

    this.userService.signIn(loginData).subscribe(
      (res: any) => {
        this.ngxLoader.stop();

        if (res && res.token) {
          localStorage.setItem('token', res.token);

          this.messageService.add({ severity: 'success', summary: 'Login Successful', detail: 'Redirecting to Dashboard...' });

          setTimeout(() => {
            this.router.navigate(['/app/dashboard']);
          }, 500);
        } else {
          this.messageService.add({ severity: 'error', summary: 'Login Failed', detail: 'Invalid response from server.' });
        }
      },
      (error) => {
        this.ngxLoader.stop();
        this.messageService.add({ severity: 'error', summary: 'Login Failed', detail: error?.error?.message || "Invalid credentials, please try again." });
      }
    );
  }

  goToLanding() {
    this.router.navigate(['/']);
  }

}
