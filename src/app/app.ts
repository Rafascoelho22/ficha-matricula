import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

interface Aluno {
  nome: string;
  email: string;
  idade: number | null;
  senha: string;
  confirmarSenha: string;
  genero: string;
  cidade: string;
  termos: boolean;
}

interface ResumoMatricula {
  nome: string;
  email: string;
  idade: number;
  genero: string;
  cidade: string;
  termos: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Ficha de Matrícula IFES');

  protected aluno: Aluno = {
    nome: '',
    email: '',
    idade: null,
    senha: '',
    confirmarSenha: '',
    genero: '',
    cidade: '',
    termos: false
  };

  protected resumo: ResumoMatricula | null = null;
  protected mensagem = '';

  protected senhasBatem(): boolean {
    return this.aluno.senha === this.aluno.confirmarSenha;
  }

  protected cadastrar(form: NgForm): void {
    if (form.invalid || !this.senhasBatem()) {
      this.mensagem = '';
      return;
    }

    this.resumo = {
      nome: this.aluno.nome.trim(),
      email: this.aluno.email.trim(),
      idade: Number(this.aluno.idade),
      genero: this.aluno.genero,
      cidade: this.aluno.cidade,
      termos: this.aluno.termos ? 'Aceito' : 'Não aceito'
    };

    this.mensagem = 'Cadastro realizado com sucesso!';
    this.aluno = {
      nome: '',
      email: '',
      idade: null,
      senha: '',
      confirmarSenha: '',
      genero: '',
      cidade: '',
      termos: false
    };
    form.resetForm({ termos: false });
  }
}
