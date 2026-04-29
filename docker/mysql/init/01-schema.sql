CREATE TABLE IF NOT EXISTS usuarios (
    IdUsuario INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    Nombre VARCHAR(100) NOT NULL,
    Usuario VARCHAR(50),
    Clave VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS trabajos (
    IdTrabajo INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    Nombre VARCHAR(200) NOT NULL
);

CREATE TABLE IF NOT EXISTS ApiKey (
    idKey INTEGER PRIMARY KEY AUTO_INCREMENT,
    `Key` VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS fichajes (
    IdFichaje INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    FechaHoraEntrada DATETIME,
    FechaHoraSalida DATETIME,
    HorasTrabajadas INTEGER,
    IdTrabajo INTEGER,
    IdUsuario INTEGER,
    GeolocalizacionLatitud FLOAT,
    GeolocalizacionLongitud FLOAT,
    FOREIGN KEY (IdTrabajo) REFERENCES trabajos(IdTrabajo),
    FOREIGN KEY (IdUsuario) REFERENCES usuarios(IdUsuario)
);
