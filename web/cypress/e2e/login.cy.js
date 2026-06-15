
describe('Login', () => {

  beforeEach(() => {
    cy.start()
    cy.formLoginSubmit('papito@webdojo.com', 'katana123')
  })

  it('Deve logar com sucesso', () => {

    cy.get('[data-cy="user-name"]')
      .should('be.visible')
      .and('have.text', 'Fernando Papito')

    cy.get('[data-cy="welcome-message"]')
      .should('be.visible')
      .and('have.text', 'Olá QA, esse é o seu Dojo para aprender Automação de Testes.')
  })

  it('Não deve logar com senha inválida', () => {

    cy.contains('Acesso negado! Tente novamente.')
      .should('be.visible')

  })

  it('Não deve logar com e-mail não cadastrado', () => {
    cy.start()
    cy.formLoginSubmit('404@webdojo.com', 'katana123')

    cy.contains('Acesso negado! Tente novamente.')
      .should('be.visible')

  })

  it('Não deve logar com e-mail inválido', () => {

    cy.contains('p', 'Hmm... esse email parece estar errado 🤔')
      .should('be.visible')

  })
})