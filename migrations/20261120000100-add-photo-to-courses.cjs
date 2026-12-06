'use strict'

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('courses', 'photo', {
      type: Sequelize.STRING(2048),
      allowNull: true,
    })
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('courses', 'photo')
  },
}
