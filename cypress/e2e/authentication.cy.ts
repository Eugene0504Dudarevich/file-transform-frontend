describe('Application smoke test', () => {
  it('should open the File Transformation application', () => {
    cy.visit('/');

    cy.get('body').should('be.visible');

    cy.location('origin').should('eq', 'http://localhost:3000');
  });
});
