/// <reference types="cypress" />

const DADOS_REMOCAO = {
  nome: "Remocao Teste",
  email: "teste.remocao.@teste.com",
  telefone: "123456789",
};

describe("Testes para a Remoção de um Contato Específico", () => {
  beforeEach(() => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
    // Monitora as requisições de API para garantir que o Cypress espera o servidor responder
    cy.intercept("POST", "**").as("saveContact");
    cy.intercept("DELETE", "**").as("deleteContact");
  });

  it("Deve criar um contato e removê-lo em seguida", () => {
    // --- ADIÇÃO DO CONTATO  ---
    cy.log("SETUP: Adicionando contato único para remoção.");

    // Preenche os campos com os dados
    cy.get('input[type="text"]').type(DADOS_REMOCAO.nome);
    cy.get('input[type="email"]').type(DADOS_REMOCAO.email);
    cy.get('input[type="tel"]').type(DADOS_REMOCAO.telefone);
    cy.get(".adicionar").click();

    cy.wait("@saveContact", { timeout: 20000 });
    cy.wait(500);

    // Confirma que o contato foi adicionado
    cy.contains(DADOS_REMOCAO.nome).should("exist");

    // --- REMOÇÃO DO CONTATO ---
    cy.contains(DADOS_REMOCAO.nome).parents(".contato").find(".delete").click();

    cy.wait("@deleteContact");

    cy.contains(DADOS_REMOCAO.nome).should("not.exist");
    cy.contains(DADOS_REMOCAO.email).should("not.exist");
  });
});
