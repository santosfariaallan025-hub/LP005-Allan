class Aluno {
  nome: string;
  idade: number;
  nota: number;

  constructor(nome: string, idade: number, nota: number) {
    this.nome = nome;
    this.idade = idade;
    this.nota = nota;
  }

  verificarAprovacao(): string {
    if (this.nota >= 6) {
      return "Aprovado";
    } else {
      return "Reprovado";
    }
  }
}

const aluno1 = new Aluno("João", 17, 8.5);
const aluno2 = new Aluno("Maria", 16, 5.5);
const aluno3 = new Aluno("Pedro", 18, 6.0);

console.log(`${aluno1.nome} - ${aluno1.verificarAprovacao()}`);
console.log(`${aluno2.nome} - ${aluno2.verificarAprovacao()}`);
console.log(`${aluno3.nome} - ${aluno3.verificarAprovacao()}`);