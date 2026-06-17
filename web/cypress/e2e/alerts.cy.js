describe('Validações de Alertas em Javascript', () => {

    beforeEach(() => {
        cy.start()
        cy.formLoginSubmit('papito@webdojo.com', 'katana123')
        cy.goTo('Alertas JS', 'JavaScript Alerts')
    })

    it('Deve validar a mensagem de alerta', () => {

        cy.on('window:alert', (msg) => {
            expect(msg).to.equal('Olá QA, eu sou uma Alert Box!')
        })

        cy.contains('button', 'Mostrar Alert').click()
    })

    it('Deve confimar um diálogo e validar a resposta positiva', () => {
        cy.on('window:confirm', (msg) => {
            expect(msg).to.equal('Aperta um botão!')
            return true; //Simula o click no botão ok
        })
        cy.on('window:alert', (msg) => {
            expect(msg).to.equal('Você clicou em Ok!')
        })

        cy.contains('button', 'Mostrar Confirm').click()
    })

    it('Deve cancelar um diálogo e validar a resposta negativa', () => {
        cy.on('window:confirm', (msg) => {
            expect(msg).to.equal('Aperta um botão!')
            return false; //Simula o click no botão ok
        })
        cy.on('window:alert', (msg) => {
            expect(msg).to.equal('Você cancelou!')
        })

        cy.contains('button', 'Mostrar Confirm').click()

    })

    it('Deve interagir com um prompt, inserir um texto e validar uma mensagem', () => {
        cy.window().then((win) => {
            cy.stub(win, 'prompt').returns('Fernando')
        })

        cy.on('window:alert', (msg) => {
            expect(msg).to.equal('Olá Fernando! Boas vindas ao WebDojo!')
        })

        cy.contains('button', 'Mostrar Prompt').click()
    })

})