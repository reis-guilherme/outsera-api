import { faker } from '@faker-js/faker'
import userSchema from '../schemas/PUT-user.schema.json'

describe('Alteração de informações do usuário na aplicação', () => {

  let userId;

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

  it('Validar a alteração de usuário com sucesso', () => {

    const fakerName = faker.person.fullName()
    const fakerJob = faker.person.jobTitle()

    cy.api({
      method: 'PUT',
      url: `/users/${userId}`,
      headers: {
        "x-api-key": Cypress.env('API_KEY')
      },
      body:
      {
        "name": fakerName,
        "job": fakerJob
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).be.eq(200)
      expect(response.body.name).to.eq(fakerName)
      expect(response.body.job).to.eq(fakerJob)
      cy.wrap(response).validateSchema(userSchema)
    })
  })
})