interface Endereco {
  logradouro: string;
  numero: number;
  cidade: string;
  estado: string;
  cep: number;
}

interface Usuario {
  nome: string;
  idade: number;
  ativo: boolean;
  email: string;
  endereco: Endereco;
}


let usuarios: Usuario[] = [
  {
    nome: "João",
    idade: 25,
    ativo: true,
    email: "joao@email.com",
    endereco: {
      logradouro: "Rua das Flores",
      numero: 120,
      cidade: "São Paulo",
      estado: "SP",
      cep: 12345678
    }
  },
  {
    nome: "Maria",
    idade: 30,
    ativo: false,
    email: "maria@email.com",
    endereco: {
      logradouro: "Avenida Brasil",
      numero: 450,
      cidade: "Rio de Janeiro",
      estado: "RJ",
      cep: 23456789
    }
  },
  {
    nome: "Carlos",
    idade: 22,
    ativo: true,
    email: "carlos@email.com",
    endereco: {
      logradouro: "Rua Central",
      numero: 85,
      cidade: "Belo Horizonte",
      estado: "MG",
      cep: 34567890
    }
  }
];


console.log("=== Lista de Usuários ===");

for (const usuario of usuarios) {
  console.log(
    `Nome: ${usuario.nome} | ` +
    `Idade: ${usuario.idade} | ` +
    `Ativo: ${usuario.ativo} | ` +
    `Email: ${usuario.email} | ` +
    `Endereço: ${usuario.endereco.logradouro}, ${usuario.endereco.numero}, ` +
    `${usuario.endereco.cidade} - ${usuario.endereco.estado}, CEP: ${usuario.endereco.cep}`
  );
}


usuarios[1].ativo = true;


console.log("\n=== Lista Após Alteração ===");

for (const usuario of usuarios) {
  console.log(
    `Nome: ${usuario.nome} | ` +
    `Idade: ${usuario.idade} | ` +
    `Ativo: ${usuario.ativo} | ` +
    `Email: ${usuario.email} | ` +
    `Endereço: ${usuario.endereco.logradouro}, ${usuario.endereco.numero}, ` +
    `${usuario.endereco.cidade} - ${usuario.endereco.estado}, CEP: ${usuario.endereco.cep}`
  );
}
