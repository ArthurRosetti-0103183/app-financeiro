import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss']
})
export class CadastroPage {
  nome = '';
  tipo = '';
  endereco = '';

  listaCadastros: any[] = [];

  constructor(private router: Router) {}

  cadastrar(): void {
    if (!this.nome || !this.tipo || !this.endereco) {
      return;
    }

    this.listaCadastros.unshift({
      nome: this.nome,
      tipo: this.tipo,
      endereco: this.endereco
    });

    this.limparFormulario();
  }

  excluir(index: number): void {
    this.listaCadastros.splice(index, 1);
  }

  limparFormulario(): void {
    this.nome = '';
    this.tipo = '';
    this.endereco = '';
  }

  voltar(): void {
    this.router.navigate(['/menu']);
  }
}
