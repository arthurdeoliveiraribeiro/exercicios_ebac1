class DetalhesDoPedido{

    finalizarComprar(){
        cy.get('.dropdown-toggle > .text-skin > .icon-basket').click()
        cy.get('.view-cart:visible').first().click({ force: true })
        cy.get('.checkout-button').click()

    }

    detalharPedido(){
        cy.get('#billing_first_name').clear().type('arthur')
        cy.get('#billing_last_name').clear().type('oliveira ribeiro')
        cy.get('#billing_postcode').clear().type('29163489')
        cy.get('#billing_phone').clear().type('27992016485')
        cy.get('#billing_email').clear().type('arthuroliveiraribeiro9@gmail.com')
        cy.get('#payment_method_cheque').click({ force: true })
        cy.get('#terms').click({ force: true })
        cy.get('#place_order').click({ force: true })


    }

}
export default new DetalhesDoPedido()