'use strict'

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('courses', 'category', {
      type: Sequelize.ENUM('dev', 'data', 'others'),
      allowNull: false,
      defaultValue: 'others',
    })
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('courses', 'category')
  },
}
