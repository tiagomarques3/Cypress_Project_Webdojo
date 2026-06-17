describe('Tocar vídeo', () => {

    beforeEach(() => {
        cy.start()
        cy.formLoginSubmit('papito@webdojo.com', 'katana123')

    })

    it('Deve tocar o vídeo de exemplo', () => {
        cy.contains('Video').click()

        cy.get('iframe[title="Video Player"]')
            .its('0.contentDocument.body')
            .should('not.be.empty')
            .then(cy.wrap)
            .find('.play-button')
            .click()

        cy.get('iframe[title="Video Player"]')
            .its('0.contentDocument.body')
            .should('not.be.empty')
            .then(cy.wrap)
            .find('.pause-button')
            .should('be.visible')
    })
})