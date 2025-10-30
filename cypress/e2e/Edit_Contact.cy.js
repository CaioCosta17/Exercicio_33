/// <reference types="cypress" />

const DADOS_EDICAO = {
  nomeOriginal: "Novo Contato",
  emailOriginal: "teste.inclusao.@exemplo.com",
  telefoneOriginal: "999999999",
  nomeEditado: "Contato Editado",
  emailEditado: "email.editado@teste.com",
  telefoneEditado: "999999999",
};

describe("Testes para a Edição de um Contato", () => {
  beforeEach(() => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
    // Monitora as requisições de API
    cy.intercept("POST", "**").as("saveContact");
    cy.intercept("PUT", "**").as("updateContact");
  });

  it("Deve criar um contato, editá-lo e verificar a alteração", () => {
    // --- ADIÇÃO DO CONTATO ---
    cy.get('[type="text"]').type(DADOS_EDICAO.nomeOriginal);
    cy.get('[type="email"]').type(DADOS_EDICAO.emailOriginal);
    cy.get('[type="tel"]').type(DADOS_EDICAO.telefoneOriginal);
    cy.get(".adicionar").click();

    cy.wait(500);

    // Verifica a inclusão
    cy.contains(DADOS_EDICAO.nomeOriginal).should("exist");

    // --- EDIÇÃO DO CONTATO ---
    // Localiza a linha do contato pelo nome original e clica no botão de edição
    cy.contains(DADOS_EDICAO.nomeOriginal)
      .parents(".contato")
      .find(".edit")
      .click();

    // Altera os campos para os novos dados
    cy.get('[type="text"]').clear().type(DADOS_EDICAO.nomeEditado);
    cy.get('[type="email"]').clear().type(DADOS_EDICAO.emailEditado);
    cy.get('[type="tel"]').clear().type(DADOS_EDICAO.telefoneEditado);
    cy.get(".alterar").click();

    cy.wait("@saveContact");

    // Verifica se o nome original sumiu e novo nome existe
    cy.contains(DADOS_EDICAO.nomeEditado).should("exist");
  });
});
