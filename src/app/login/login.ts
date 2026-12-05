import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);
  email = '';
  password = '';
  error = '';

  login() {
    if (!this.email || !this.password) {
      this.error = 'Please fill all fields';
      return;
    }
    if (this.auth.login(this.email.trim(), this.password)) {
      this.router.navigateByUrl('/alerts');
    } else {
      this.error = 'Invalid email or password';
    }
  }
}
