function calcularArea(base:number,altura:number):number{
    return base * altura;
}

function converterCelsius(temp:number):number{
    return (temp * 9/5) +32;
}

let area = calcularArea(5,9);
console.log(`Área: ${area}`);

console.log(`temp: ${converterCelsius(30)}`);

function saudacaopersonalizada(nome:string):void{
    console.log(`olá ${nome}, seja bem vindo`)
}

saudacaopersonalizada("Allan");
saudacaopersonalizada("Arthur");
saudacaopersonalizada("Pedro");
