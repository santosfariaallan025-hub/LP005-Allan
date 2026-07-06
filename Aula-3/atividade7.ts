let numeros: number[] = [12,34,45,56,88];
let soma: number = 0;

let maior: number = numeros[0];
let menor: number = numeros[0];

for(let n of numeros){
    soma += n;
    if(maior<n){
        maior = n;
    }
    if(menor>n){
        menor = n
    }
}

console.log(`soma: ${soma}`);
let media: number numeros.length
console.log(`média: ${media}`);
