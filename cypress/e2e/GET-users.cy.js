import usersSchema from '../schemas/GET-users.schema.json'

describe('Lista de usuários na aplicação', () => {
  it('Validar a listagem de usuários com sucesso', () => {
    cy.api({
      method: 'GET',
      url: '/users',
      headers: {
          "x-api-key": Cypress.env('API_KEY')
      },
      qs: {
        page: 2
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).be.eq(200)
      expect(response.body.page).be.eq(2)
      cy.wrap(response).validateSchema(usersSchema)
    })
  })
})