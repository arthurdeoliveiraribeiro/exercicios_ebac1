
/// <reference types="cypress"/>

import produtosPage from "../support/page_objects/produtos.page"
import detalhesDoPedidoPage from "../support/page_objects/detalhesDoPedido.page"


context('Exercicio - Testes End-to-end - Fluxo de pedido', () => {
    
    beforeEach(()=>{
        produtosPage.visitarUrl()
    })

    it.only('Exercicio - Testes End-to-end - Fluxo de pedido', () => {


        cy.fixture('produtos').then(produtos => {
            produtosPage.fazerLogin()
            // Percorre cada produto da lista usando forEach
            produtos.forEach(produto => {

                // Busca o produto e adiciona no carrinho usando os dados da massa
                produtosPage.buscarProduto(produto.nomeProduto)
                produtosPage.addProdutoCarrinho(
                    produto.tamanho,
                    produto.cor,
                    produto.quantidade
                )
                
            })
        })
        detalhesDoPedidoPage.finalizarComprar()
        detalhesDoPedidoPage.detalharPedido()
        cy.get('.page-title', { timeout: 10000 })
            .should('be.visible')
            .and('contain.text', 'Pedido recebido')
    })
})