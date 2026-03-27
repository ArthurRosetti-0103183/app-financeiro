import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss']
})
export class MenuPage {
  constructor(private router: Router) {}

  irCadastro(): void {
    this.router.navigate(['/cadastro']);
  }

  irReceber(): void {
    this.router.navigate(['/receber']);
  }

  irPagar(): void {
    this.router.navigate(['/pagar']);
  }
}
