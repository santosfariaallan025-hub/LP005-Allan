let turma:string[] = ["Ana","Bruno","carlos"];

console.log(turma);

turma.push("henry");
console.log(turma);

let removido = turma.pop();
console.log(removido);
console.log(turma);

turma.unshift("rafael");
console.log(turma);

removido = turma.shift();
console.log(removido);
console.log(turma);

turma.splice(1,1);
console.log(turma)