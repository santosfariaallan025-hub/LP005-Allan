class Aluno {
    nome: string;
    nota: number;

    constructor(nome: string, nota: number) {
        this.nome = nome;
        this.nota = nota;
    }

    estaAprovado(): boolean {
        return this.nota >= 7;
    }
}

let alunos: Aluno[] = [];

function adicionarAluno(nome: string, nota: number): void {
    const aluno = new Aluno(nome, nota);
    alunos.push(aluno);
}

function listarAlunos(): void {
    console.log("=== Lista de Alunos ===");

    alunos.forEach((aluno) => {
        console.log(
            `Nome: ${aluno.nome} | Nota: ${aluno.nota} | Aprovado: ${aluno.estaAprovado()}`
        );
    });
}

function exibirAprovados(): void {
    console.log("=== Alunos Aprovados ===");

    alunos.forEach((aluno) => {
        if (aluno.estaAprovado()) {
            console.log(`${aluno.nome} - Nota: ${aluno.nota}`);
        }
    });
}

adicionarAluno("Ana", 8.5);
adicionarAluno("Carlos", 6.0);
adicionarAluno("Mariana", 9.2);
adicionarAluno("Pedro", 7.0);

listarAlunos();
exibirAprovados();