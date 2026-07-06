function somar(a: number, b: number): number {
    let resultado: number = a + b;
    return resultado;
}

console.log(somar(5, 3));
console.log(somar(10, 20));
console.log(somar(7, 15));


function verificarParOuImpar(n: number): string {
    let resposta: string;

    if (n % 2 === 0) {
        resposta = "Par";
    } else {
        resposta = "Ímpar";
    }

    return resposta;
}

console.log(verificarParOuImpar(2));
console.log(verificarParOuImpar(5));
console.log(verificarParOuImpar(8));
console.log(verificarParOuImpar(11));
console.log(verificarParOuImpar(20));


function saudacao(nome: string): void {
    let mensagem: string = `Olá, ${nome}! Bem-vindo ao sistema.`;
    console.log(mensagem);
}

saudacao("Allan");
saudacao("Maria");
saudacao("João");
saudacao("Ana");