/// <reference types="cypress" />

const DADOS_INCLUSAO = {
  nome: "Novo Contato",
  email: "teste.inclusao.@exemplo.com",
  telefone: "11987654321",
};

describe("Testes para a inclusão de um novo Contato", () => {
  beforeEach(() => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
  });

  it("Inclusão de um novo contato", () => {
    // Monitora a requisição POST para salvar o contato (para garantir sincronização)
    cy.intercept("POST", "**").as("saveContact");

    // Incluindo novo contato de teste
    cy.get('input[type="text"]').type(DADOS_INCLUSAO.nome);
    cy.get('input[type="email"]').type(DADOS_INCLUSAO.email);
    cy.get('input[type="tel"]').type(DADOS_INCLUSAO.telefone);

    cy.get(".adicionar").click();

    // Espera a requisição de API terminar
    cy.wait("@saveContact");

    // Verifica se o novo contato, foi adicionado com sucesso
    cy.contains(DADOS_INCLUSAO.nome).should("exist");
    cy.contains(DADOS_INCLUSAO.email).should("exist");
  });
});
