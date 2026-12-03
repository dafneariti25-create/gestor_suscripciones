const { DataTypes } = require('sequelize');

module.exports = (conexion) => {
    const Suscripcion = conexion.define('suscripcion', {
        idSuscripcion: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombreSuscripcion: {
            type: DataTypes.STRING,
            allowNull: false
        },
        categoriaSuscripcion: {
            type: DataTypes.STRING,
            allowNull: false
        },
        montoSuscripcion: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        cicloSuscripcion: {
            type: DataTypes.ENUM('Mensual', 'Anual'),
            allowNull: false
        },
        fechaCobro: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        estadoSuscripcion: {
            type: DataTypes.ENUM('Activa', 'Pausada'),
            allowNull: false,
            defaultValue: 'Activa'
        }
    }, {
        tableName: 'suscripciones',
        timestamps: false
    });

    return Suscripcion;
};
