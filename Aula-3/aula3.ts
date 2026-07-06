class carro{
    marca:string;
    modelo:string;
    ano:number;

    constructor(marca:string,modelo:string,ano:number){
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    exibirDetalhes():void{
        console.log(`marca ${this.marca}`);
        console.log(`modelo: ${this.modelo}`);
        console.log(`ano: ${this.ano}`);
    }
}

let c1 = new carro("VW", "Up",2016);
let c2 = new carro("BMW", "X1", 2026);

console.log("Dados do carro 1");
c1.exibirDetalhes();

console.log("Dados do carro 2");
c2.exibirDetalhes();

c1.ano = 2020;
console.log("Dados do carro 1");
c1.exibirDetalhes();