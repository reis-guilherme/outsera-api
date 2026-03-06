describe('Deleção de usuários na aplicação', () => {

  let userId
  
  before(() => {
    cy.api({
      method: 'GET',
      url: '/users',
      headers: {
        'x-api-key': Cypress.env('API_KEY')
      },
      qs: { page: 1 } 
    }).then((response) => {
      expect(response.status).to.eq(200)
      userId = response.body.data[0].id
    })
  })

  it('Validar a deleção de um usuário com sucesso', () => {
    cy.api({
      method: 'DELETE',
      url: `/users/${userId}`,
      headers: {
          "x-api-key": Cypress.env('API_KEY')  
      },
      failOnStatusCode: false 
    }).then((response) => {
      expect(response.status).be.eq(204)
    })
  })
})