const { Sequelize } = require('sequelize');
const SuscripcionModel = require('./models/suscripcion');

const conexion = new Sequelize(
    process.env.DB_NAME || 'gestor_suscripciones',
    process.env.DB_USER || 'RbX9Q9h6Ny6NxwR.root',
    process.env.DB_PASSWORD || 'fUbmGnmlGuW4oSQJ',
    {
        host: process.env.DB_HOST || 'gateway01.us-west-2.prod.aws.tidbcloud.com',
        port: process.env.DB_PORT || 4000,
        dialect: 'mysql',
        logging: false,
        dialectOptions: {
            ssl: {
                minVersion: 'TLSv1.2',
                rejectUnauthorized: true
            }
        }
    }
);

const Suscripcion = SuscripcionModel(conexion);

conexion.sync({ force: false })
    .then(() => {
        console.log('Conexión a la base de datos correcta');
    })
    .catch((e) => {
        console.log('Error al conectar con la base de datos: ' + e);
    });

module.exports = { Suscripcion };