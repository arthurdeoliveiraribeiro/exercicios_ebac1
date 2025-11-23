class ProdutosPage {



    visitarUrl(){
        cy.visit('produtos')
    }
    fazerLogin(){
        cy.visit('http://lojaebac.ebaconline.art.br/minha-conta/')
        cy.get('#username').type('arthuroliveiraribeiro9@gmail.com')
        cy.get('#password').type('123arthur')
        cy.get('.woocommerce-form > .button').click()
    }

    buscarProduto(nomeProduto){
        cy.get('[name="s"]').eq(1).type(nomeProduto)
        cy.get('.button-search').eq(1).click()

    }

    addProdutoCarrinho(tamanho, cor, quantidade){
        cy.get('.button-variable-item-' + tamanho).click()
        cy.get('.button-variable-item-' + cor).click()
        cy.get('.input-text').clear().type(quantidade)
        cy.get('.single_add_to_cart_button').click()

    }

}


export default new ProdutosPage()