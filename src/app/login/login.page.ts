import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage {
  nome = '';
  senha = '';

  constructor(private router: Router) {}

  avancar(): void {
    this.router.navigate(['/menu']);
  }
}
