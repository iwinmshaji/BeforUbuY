import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private auth = inject(AuthService);
  private router = inject(Router);
  name = '';
  email = '';
  password = '';
  city = '';
  error = '';

  register() {
    if (!this.name.trim() || !this.email || !this.password) {
      this.error = 'Please fill all fields';
    } else if (!/^\S+@\S+\.\S+$/.test(this.email)) {
      this.error = 'Enter a valid email';
    } else if (this.password.length < 6) {
      this.error = 'Password must be at least 6 characters';
    } else {
      this.error = this.auth.register({
        name: this.name.trim(),
        email: this.email.trim(),
        password: this.password,
        city: this.city.trim(),
      });
      if (!this.error) {
        alert('Registration successful! Please log in.');
        this.router.navigateByUrl('/login');
      }
    }
  }
}
