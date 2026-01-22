import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, AppRole } from '../../services/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  standalone: false
})
export class Register {
  fullName = '';
  email = '';
  password = '';
  role: AppRole = 'Employee';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    this.error = '';
    this.auth.register({
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      role: this.role
    }).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (err) => (this.error = err.error || 'Registration failed')
    });
  }
}
