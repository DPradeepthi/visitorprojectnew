import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: false
})
export class Login {
  email = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.error = '';
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        this.auth.saveSession(res);

        if (res.role === 'Employee') this.router.navigate(['/employee/my-requests']);
        else if (res.role === 'Admin') this.router.navigate(['/admin/users']);
        else if (res.role === 'Security') this.router.navigate(['/security/today']);
      },
      error: (err) => (this.error = err.error || 'Login failed')
    });
  }
}
