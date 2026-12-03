const router = require('express').Router();
const { Suscripcion } = require('../conexion');

router.get('/', (req, res) => {
    res.render('pages/index');
});

router.get(['/insertarSuscripcion', '/insertaSuscripcion'], (req, res) => {
    res.render('pages/insertaSuscripcion');
});

router.post('/guardarSuscripcion', (req, res) => {
    Suscripcion.create(req.body)
        .then(() => {
            console.log('Se insertó correctamente');
            res.redirect('/listaSuscripciones');
        })
        .catch((e) => {
            console.log("Error al insertar: " + e);
            res.status(400).send("Error al insertar: " + e);
        });
});

router.get(['/listaSuscripciones', '/listarSuscripciones', '/listaSuscripcion'], (req, res) => {
    Suscripcion.findAll({
        order: [['fechaCobro', 'ASC']]
    })
        .then((data) => {
            let gastoMensual = 0;
            data.forEach((suscripcion) => {
                if (suscripcion.estadoSuscripcion === 'Activa') {
                    if (suscripcion.cicloSuscripcion === 'Anual') {
                        gastoMensual += Number(suscripcion.montoSuscripcion) / 12;
                    } else {
                        gastoMensual += Number(suscripcion.montoSuscripcion);
                    }
                }
            });

            res.render('pages/listaSuscripcion', {
                suscripciones: data,
                gastoMensual: gastoMensual,
                gastoAnual: gastoMensual * 12
            });
        })
        .catch((e) => {
            console.log("Error al obtener suscripciones: " + e);
            res.status(500).send("Error al obtener suscripciones: " + e);
        });
});

router.get('/buscarSuscripcion/:idSuscripcion', (req, res) => {
    Suscripcion.findAll({
        where: {
            idSuscripcion: req.params.idSuscripcion
        }
    })
        .then((data) => {
            res.render('pages/modificarSuscripcion', { suscripciones: data });
        })
        .catch((e) => {
            console.log("Error al buscar suscripción: " + e);
            res.status(500).send("Error al buscar suscripción: " + e);
        });
});

router.post('/modificarSuscripcion', (req, res) => {
    const idSuscripcion = req.body.idSuscripcion;
    const suscripcionModificada = {
        nombreSuscripcion: req.body.nombreSuscripcion,
        categoriaSuscripcion: req.body.categoriaSuscripcion,
        montoSuscripcion: req.body.montoSuscripcion,
        cicloSuscripcion: req.body.cicloSuscripcion,
        fechaCobro: req.body.fechaCobro,
        estadoSuscripcion: req.body.estadoSuscripcion
    };

    Suscripcion.update(suscripcionModificada, {
        where: {
            idSuscripcion: idSuscripcion
        }
    })
        .then(() => {
            console.log('Suscripción modificada correctamente');
            res.redirect('/listaSuscripciones');
        })
        .catch((e) => {
            console.log('Error al modificar: ' + e);
            res.status(500).send('Error al modificar: ' + e);
        });
});

router.get('/cambiarEstado/:idSuscripcion', (req, res) => {
    Suscripcion.findByPk(req.params.idSuscripcion)
        .then((suscripcion) => {
            const nuevoEstado = suscripcion.estadoSuscripcion === 'Activa' ? 'Pausada' : 'Activa';
            return Suscripcion.update({ estadoSuscripcion: nuevoEstado }, {
                where: {
                    idSuscripcion: req.params.idSuscripcion
                }
            });
        })
        .then(() => {
            console.log('Estado cambiado correctamente');
            res.redirect('/listaSuscripciones');
        })
        .catch((e) => {
            console.log('Error al cambiar estado: ' + e);
            res.status(500).send('Error al cambiar estado: ' + e);
        });
});

router.get('/eliminarSuscripcion/:idSuscripcion', (req, res) => {
    Suscripcion.destroy({
        where: {
            idSuscripcion: req.params.idSuscripcion
        }
    })
        .then(() => {
            console.log('Suscripción eliminada correctamente');
            res.redirect('/listaSuscripciones');
        })
        .catch((e) => {
            console.log('Error al eliminar: ' + e);
            res.status(400).send('Error al eliminar: ' + e);
        });
});

module.exports = router;
