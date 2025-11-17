import { AuthenService } from './../../services/authen.service';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authen } from '../../type/authen';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
})
export class LoginComponent {
  AuthenService = inject(AuthenService);
  router = inject(Router);

  loginform = new FormGroup<Authen>({
    username: new FormControl<string>('', { nonNullable: true }),
    password: new FormControl<string>('', { nonNullable: true }),
  });
  
  constructor() {
    const user = this.AuthenService.getUserName();
    if (user) {
      this.router.navigate(['/product']);
    }
  }

  get f() {
    return this.loginform.controls;
  }

  async onSubmit() {
    // console.log(this.loginform.value);
    this.AuthenService.getLogin(this.loginform.value).subscribe((res) => {
      this.AuthenService.saveUserName(this.f.username.value);
      this.router.navigate(['/product']);
    }
    );
  }
}
