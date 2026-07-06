class Usuario {
  email: string;
  senha: string;
  perfil: string;

  constructor(email: string, senha: string, perfil: string) {
    this.email = email;
    this.senha = senha;
    this.perfil = perfil;
  }

  autenticar(email: string, senha: string): void {
    if (this.email === email && this.senha === senha) {
      console.log("Login realizado com sucesso!");
    } else {
      console.log("E-mail ou senha incorretos.");
    }
  }

  alterarSenha(senhaAtual: string, novaSenha: string): void {
    if (this.senha === senhaAtual) {
      this.senha = novaSenha;
      console.log("Senha alterada com sucesso!");
    } else {
      console.log("Senha atual incorreta.");
    }
  }
}

let usuario1 = new Usuario("allan@email.com", "123456", "Administrador");

usuario1.autenticar("allan@email.com", "123456");
usuario1.alterarSenha("123456", "novaSenha123");
usuario1.autenticar("allan@email.com", "novaSenha123");