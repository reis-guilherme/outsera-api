import loginSchema from '../schemas/POST-login.schema.json'

describe('Login na aplicação', () => {
  it('Validar o login com sucesso', () => {
    cy.api({
      method: 'POST',
      url: '/login',
      headers: {
          "x-api-key": Cypress.env('API_KEY')
      },
      body: {
        email: "eve.holt@reqres.in",
        password: "cityslicka"
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).be.eq(200)
      expect(response.body.token).not.null
      cy.wrap(response).validateSchema(loginSchema)
    })
  }),

  it('Validar o login incorreto', () => {
    cy.api({
      method: 'POST',
      url: '/login',
      headers: {
          "x-api-key": Cypress.env('API_KEY')
      },
      body: {
        email: "outsera-teste@api.com",
        password: "outsera"
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).be.eq(400)
      expect(response.body.error).be.eq('user not found')
    })
  })
})
