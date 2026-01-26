import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserRegisterRequest } from '../../core/api/models';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth-service';

@Component({
    selector: 'app-register.component',
    imports: [
        CommonModule,
        FormsModule,
    ],
    templateUrl: './register.component.html',
    styleUrl: './register.component.css',
})
export class RegisterComponent {

    userRegisterRequest: UserRegisterRequest = {
        email: '',
        firstName: '',
        lastName: '',
        password: '',
        roles: [],
        telephone: ''

    }

    errorsMsg: string[] = [];
    isLoading = false;

    constructor(
        private router: Router,
        private authService: AuthService

    ){}

    register(): void {
        this.errorsMsg = [];
        this.isLoading = true;

        this.authService.register(this.userRegisterRequest).subscribe({
            next: () => {
                this.isLoading = false;
                // Après inscription, on redirige vers le login
                this.router.navigate(['/login']);
            },
            error: (err) => {
                this.isLoading = false;
                if (err.error && err.error.validationErrors) {
                    this.errorsMsg = err.error.validationErrors;
                } else {
                    this.errorsMsg.push("Une erreur est survenue lors de l'inscription.");
                }
            }
        });
    }

    login(): void {
        this.router.navigate(['/login']);
    }

}
