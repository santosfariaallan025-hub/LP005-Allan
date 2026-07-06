console.log("for classico")
let numeros: number[] = [10, 25, 37, 42, 58];

for (let i:number=0;i<numeros.length;i++){
    console.log(`indice ${1}: ${numeros[i]}`);
}

console.log("For..of:");
for(let n of numeros){
    console.log(n);
}

console.log("foreach");
numeros.forEach(
    (n,i) => {
        console.log(`indice: ${i}: ${n}`);
    }
)