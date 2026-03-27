import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pagar',
  templateUrl: './pagar.page.html',
  styleUrls: ['./pagar.page.scss']
})
export class PagarPage {
  fornecedor = '';
  vencimento = '';
  pagamento = '';
  valor: number | null = null;

  lista: any[] = [];

  constructor(private router: Router) {}

  adicionar(): void {
    if (!this.fornecedor || !this.vencimento || !this.pagamento || this.valor === null) {
      return;
    }

    this.lista.unshift({
      fornecedor: this.fornecedor,
      vencimento: this.vencimento,
      pagamento: this.pagamento,
      valor: this.valor
    });

    this.fornecedor = '';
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
