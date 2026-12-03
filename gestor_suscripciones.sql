CREATE DATABASE IF NOT EXISTS gestor_suscripciones;
USE gestor_suscripciones;

DROP TABLE IF EXISTS suscripciones;

CREATE TABLE suscripciones (
    idSuscripcion        INT AUTO_INCREMENT PRIMARY KEY,
    nombreSuscripcion    VARCHAR(255)  NOT NULL,
    categoriaSuscripcion VARCHAR(255)  NOT NULL,
    montoSuscripcion     DECIMAL(10,2) NOT NULL,
    cicloSuscripcion     ENUM('Mensual','Anual')  NOT NULL,
    fechaCobro           DATE          NOT NULL,
    estadoSuscripcion    ENUM('Activa','Pausada') NOT NULL DEFAULT 'Activa'
) /*T![auto_id_cache] AUTO_ID_CACHE=1 */;

INSERT INTO suscripciones (nombreSuscripcion, categoriaSuscripcion, montoSuscripcion, cicloSuscripcion, fechaCobro, estadoSuscripcion) VALUES
    ('Netflix Estándar', 'Streaming',   299.00, 'Mensual', DATE_ADD(CURDATE(), INTERVAL 2 DAY),   'Activa'),
    ('Spotify Premium',  'Música',      129.00, 'Mensual', DATE_ADD(CURDATE(), INTERVAL 9 DAY),   'Activa'),
    ('Gimnasio',         'Gimnasio',    499.00, 'Mensual', DATE_ADD(CURDATE(), INTERVAL 1 DAY),   'Activa'),
    ('Plan de celular',  'Telefonía',   349.00, 'Mensual', DATE_ADD(CURDATE(), INTERVAL 15 DAY),  'Activa'),
    ('Internet de casa', 'Internet',    589.00, 'Mensual', DATE_ADD(CURDATE(), INTERVAL 20 DAY),  'Activa'),
    ('Canva Pro',        'Software',   1299.00, 'Anual',   DATE_ADD(CURDATE(), INTERVAL 120 DAY), 'Activa'),
    ('Amazon Prime',     'Streaming',   899.00, 'Anual',   DATE_ADD(CURDATE(), INTERVAL 45 DAY),  'Activa'),
    ('Xbox Game Pass',   'Videojuegos', 279.00, 'Mensual', DATE_ADD(CURDATE(), INTERVAL 6 DAY),   'Pausada');

SELECT * FROM suscripciones ORDER BY fechaCobro;
