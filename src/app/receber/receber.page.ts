import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-receber',
  templateUrl: './receber.page.html',
  styleUrls: ['./receber.page.scss']
})
export class ReceberPage {
  cliente = '';
  vencimento = '';
  pagamento = '';
  valor: number | null = null;

  lista: any[] = [];

  constructor(private router: Router) {}

  adicionar(): void {
    if (!this.cliente || !this.vencimento || !this.pagamento || this.valor === null) {
      return;
    }

    this.lista.unshift({
      cliente: this.cliente,
      vencimento: this.vencimento,
      pagamento: this.pagamento,
      valor: this.valor
    });

    this.cliente = '';
    this.vencimento = '';
    this.pagamento = '';
    this.valor = null;
  }

  excluir(index: number): void {
    this.lista.splice(index, 1);
  }

  voltar(): void {
    this.router.navigate(['/menu']);
  }
}
