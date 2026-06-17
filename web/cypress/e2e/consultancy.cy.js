import { personal, company } from '../fixtures/consultancy.json'

Cypress.Commands.add('fillConsultancyForm', ()=> {
    
})

describe('Formulario de consultoria', () => {

    beforeEach(() => {
        cy.start()
        cy.formLoginSubmit('papito@webdojo.com', 'katana123')
        cy.goTo('Formulários', 'Consultoria')

    })

    it('Deve solicitar consultoria individual', () => {


        cy.get('input[placeholder="Digite seu nome completo"]').type(personal.name)
        cy.get('#email').type(personal.email)
        cy.get('#phone').type(personal.phone)
        //.should('have.value', '(11) 99999-1000')

        cy.get('#consultancyType').select('Individual')


        cy.contains('label', 'Tipo de Consultoria')
            .parent()
            .find('select')
            .select(personal.personal)


        if (personal.consultancyType === 'cpf') {
            cy.contains('label', 'Pessoa Física')
                .find('input')
                .click()
                .should('be.checked')

            cy.contains('label', 'Pessoa Jurídica')
                .find('input')
                .should('be.not.checked')

        }

        if (personal.personType === 'cnpj') {
            cy.contains('label', 'Pessoa Jurídica')
                .find('input')
                .click()
                .should('be.checked')

            cy.contains('label', 'Pessoa Física')
                .find('input')
                .should('be.not.checked')
        }

        cy.contains('label', 'CPF')
            .parent()
            .find('input')
            .type(personal.document)
        //.should('have.value', '656.025.300-70')


        personal.discoveryChannels.forEach((channel) => {
            cy.contains('label', channel)
                .find('input')
                .check()
                .should('be.checked')
        })

        cy.get('input[type="file"]')
            .selectFile(personal.file, { force: true })

        cy.get('textarea[placeholder="Descreva mais detalhes sobre sua necessidade"]')
            .type(personal.description)



        personal.techs.forEach((techs) => {
            cy.get('input[placeholder="Digite uma tecnologia e pressione Enter"]')
                .type(techs)
                .type('{enter}')

            cy.contains('label', 'Tecnologias')
                .parent()
                .contains('span', techs)
                .should('be.visible')

        })

        if (personal.terms === true) {
            cy.contains('label', 'termos de uso')
                .find('input')
                .check()
        }
        cy.contains('label', 'termos de uso')
            .find('input')
            .check()

        cy.contains('button', 'Enviar formulário')
            .click()



        cy.contains('h3', 'Sucesso!')
            .should('be.visible')
            .and('have.text', 'Sucesso!')

    })

    it.only('Deve solicitar consultoria In Company', () => {

        cy.get('input[placeholder="Digite seu nome completo"]').type(company.name)
        cy.get('#email').type(company.email)
        cy.get('#phone').type(company.phone)
        //.should('have.value', '(11) 99999-1000')

        cy.get('#consultancyType').select('In compsny')


        cy.contains('label', 'Tipo de Consultoria')
            .parent()
            .find('select')
            .select(company.consultancyType)


        if (company.consultancyType === 'cpf') {
            cy.contains('label', 'Pessoa Física')
                .find('input')
                .click()
                .should('be.checked')

            cy.contains('label', 'Pessoa Jurídica')
                .find('input')
                .should('be.not.checked')

        }

        if (company.personType === 'cnpj') {
            cy.contains('label', 'Pessoa Jurídica')
                .find('input')
                .click()
                .should('be.checked')

            cy.contains('label', 'Pessoa Física')
                .find('input')
                .should('be.not.checked')
        }

        cy.contains('label', 'CNPJ')
            .parent()
            .find('input')
            .type(company.document)
        //.should('have.value', '656.025.300-70')


        company.discoveryChannels.forEach((channel) => {
            cy.contains('label', channel)
                .find('input')
                .check()
                .should('be.checked')
        })

        cy.get('input[type="file"]')
            .selectFile(company.file, { force: true })

        cy.get('textarea[placeholder="Descreva mais detalhes sobre sua necessidade"]')
            .type(company.description)



        company.techs.forEach((techs) => {
            cy.get('input[placeholder="Digite uma tecnologia e pressione Enter"]')
                .type(techs)
                .type('{enter}')

            cy.contains('label', 'Tecnologias')
                .parent()
                .contains('span', techs)
                .should('be.visible')

        })

        if (company.terms === true) {
            cy.contains('label', 'termos de uso')
                .find('input')
                .check()
        }
        cy.contains('label', 'termos de uso')
            .find('input')
            .check()

        cy.contains('button', 'Enviar formulário')
            .click()



        cy.contains('h3', 'Sucesso!', { Timeout: 9000 })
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