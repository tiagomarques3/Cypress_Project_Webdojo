describe('Formulario de consultoria', () => {

    it('Deve solicitar consultoria individual', () => {
        cy.start()
        cy.formLoginSubmit('papito@webdojo.com', 'katana123')

        cy.contains('button', 'Formulários')
            .should('be.visible')
            .click()

        cy.contains('h1', 'Consultoria')
        .should('be.visible')
    })
})