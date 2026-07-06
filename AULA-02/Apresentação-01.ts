let usuarioAtivo = true;
let senhaCorreta = true;

console.log("Usuário ativo:", usuarioAtivo, "| Senha correta:", senhaCorreta);

if (usuarioAtivo && senhaCorreta) {
    console.log("Acesso liberado");
} else {
    console.log("Acesso negado");
}

// 2ª combinação: true e false
usuarioAtivo = true;
senhaCorreta = false;

console.log("\nUsuário ativo:", usuarioAtivo, "| Senha correta:", senhaCorreta);

if (usuarioAtivo && senhaCorreta) {
    console.log("Acesso liberado");
} else {
    console.log("Acesso negado");
}

// 3ª combinação: false e true
usuarioAtivo = false;
senhaCorreta = true;

console.log("\nUsuário ativo:", usuarioAtivo, "| Senha correta:", senhaCorreta);

if (usuarioAtivo && senhaCorreta) {
    console.log("Acesso liberado");
} else {
    console.log("Acesso negado");
}

// 4ª combinação: false e false
usuarioAtivo = false;
senhaCorreta = false;

console.log("\nUsuário ativo:", usuarioAtivo, "| Senha correta:", senhaCorreta);

if (usuarioAtivo && senhaCorreta) {
    console.log("Acesso liberado");
} else {
    console.log("Acesso negado");
}