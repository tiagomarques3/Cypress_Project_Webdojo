describe('Formulario de consultoria', () => {

    beforeEach(() => {
        cy.start()
        cy.formLoginSubmit('papito@webdojo.com', 'katana123')
        cy.goTo('Formulários', 'Consultoria')
    })

    it('Deve solicitar consultoria individual', () => {


        cy.get('input[placeholder="Digite seu nome completo"]').type('Fernando Papito')
        cy.get('#email').type('papito@teste.com.br')
        cy.get('#phone').type('11999991000')
            .should('have.value', '(11) 99999-1000')

        cy.get('#consultancyType').select('Individual')

        /*Outro modelo, caso não tenha um locator legal:
        cy.contains('label', 'Tipo de Consultoria')
            .parent() -> elemento pai
            .find('select') -> elemento alvo
            .select('Individual')
            })*/

        cy.contains('label', 'Pessoa Física')
            .find('input')
            .click()
            .should('be.checked')

        cy.contains('label', 'Pessoa Jurídica')
            .find('input')
            .should('be.not.checked')

        cy.contains('label', 'CPF')
            .parent()
            .find('input')
            .type('65602530070')
            .should('have.value', '656.025.300-70')

        const discoveryChannels = [
            'Instagram',
            'LinkedIn',
            'Udemy',
            'YouTube',
            'Indicação de Amigo'
        ]
        discoveryChannels.forEach((channel) => {
            cy.contains('label', channel)
                .find('input')
                .check()
                .should('be.checked')
        })

        cy.get('input[type="file"]')
            .selectFile('./cypress/fixtures/pato-lorem.pdf', { force: true })

        cy.get('textarea[placeholder="Descreva mais detalhes sobre sua necessidade"]')
            .type('"Uma noite destas, vindo da cidade para o Engenho Novo, encontrei no trem da Central um rapaz aqui do bairro, que eu conheço de vista e de chapéu. Cumprimentou-me, sentou-se ao pé de mim, falou da lua e dos ministros, e acabou recitando-me versos. A viagem era curta, e os versos podiam ser menos. Sucedeu, porém, que, como eu estava cansado, fechei os olhos três ou quatro vezes; tanto bastou para que ele interrompesse a leitura e metesse os versos no bolso. Vi-lhe fazer um gesto de despeito, e murmurei alguma palavra de agradecimento."')

        const techs = [
            'Cypress',
            'Selenium',
            'WebDriverIO',
            'Playwright',
            'Robot Framework'
        ]

        techs.forEach((techs) => {
            cy.get('input[placeholder="Digite uma tecnologia e pressione Enter"]')
                .type(techs)
                .type('{enter}')

            cy.contains('label', 'Tecnologias')
                .parent()
                .contains('span', techs)
                .should('be.visible')

        })

        cy.contains('label', 'termos de uso')
            .find('input')
            .check()

        cy.contains('button', 'Enviar formulário')
            .click()



        cy.contains('h3', 'Sucesso!')
            .should('be.visible')
            .and('have.text', 'Sucesso!')

    })

    it('Deve verificar mensagem campos obrigatórios', () => {

        cy.contains('button', 'Enviar formulário')
            .click()

        cy.contains('p', 'Digite nome e sobrenome')
            .should('be.visible')
            .and('have.class', 'text-red-400')
            .and('have.css', 'color', 'rgb(248, 113, 113)')

        cy.contains('p', 'Informe um email válido')
            .should('be.visible')
            .and('have.class', 'text-red-400')
            .and('have.css', 'color', 'rgb(248, 113, 113)')

        cy.contains('p', 'Você precisa aceitar os termos de uso')
            .should('be.visible')
            .and('have.class', 'text-red-400')
            .and('have.css', 'color', 'rgb(248, 113, 113)')
    })


})