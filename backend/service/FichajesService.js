'use strict';

var db = require('../config/db');  // Importar la conexion a la base de datos

/**
 * Obtener todos los fichajes
 */
exports.fichajesGET = function() {
  return new Promise(function(resolve, reject) {
    db.query('SELECT * FROM fichajes', (err, results) => {
      if (err) {
        console.error('Error al obtener fichajes:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else {
        resolve(results);  // Devuelve la lista de fichajes
      }
    });
  });
}

/**
 * Eliminar un fichaje
 *
 * idFichaje Integer 
 */
exports.fichajesIdFichajeDELETE = function(idFichaje) {
  return new Promise(function(resolve, reject) {
    db.query('DELETE FROM fichajes WHERE IdFichaje = ?', [idFichaje], (err, result) => {
      if (err) {
        console.error('Error al eliminar fichaje:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else {
        // Comprueba si realmente existia un fichaje con ese id antes de confirmar el borrado
        if (result.affectedRows > 0) {
          resolve({ message: 'Fichaje eliminado correctamente' });
        } else {
          reject({ message: 'Fichaje no encontrado' });
        }
      }
    });
  });
}

/**
 * Obtener un fichaje por su ID
 *
 * idFichaje Integer 
 */
exports.fichajesIdFichajeGET = function(idFichaje) {
  return new Promise(function(resolve, reject) {
    db.query('SELECT * FROM fichajes WHERE IdFichaje = ?', [idFichaje], (err, result) => {
      if (err) {
        console.error('Error al obtener fichaje por ID:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else if (result.length === 0) {
        reject({ message: 'Fichaje no encontrado' });  // Fichaje no existe
      } else {
        resolve(result[0]);  // Devuelve el fichaje encontrado
      }
    });
  });
}

/**
 * Obtener fichajes por su IdUsuario
 *
 * idUsuario Integer 
 */
exports.fichajesIdUsuarioGET = function(idUsuario) {
  return new Promise(function(resolve, reject) {
    db.query('SELECT * FROM fichajes WHERE IdUsuario = ?', [idUsuario], (err, results) => {
      if (err) {
        console.error('Error al obtener fichaje por IdUsuario:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else {
        resolve(results || []);  // Devuelve siempre una lista, aunque este vacia
      }
    });
  });
}

/**
 * Actualizar un fichaje
 *
 * body Fichaje Datos a actualizar del fichaje
 * idFichaje Integer 
 */
exports.fichajesIdFichajePUT = function(body, idFichaje) {
  return new Promise(function(resolve, reject) {
    const { FechaHoraEntrada, FechaHoraSalida, HorasTrabajadas, IdTrabajo, IdUsuario, GeolocalizacionLatitud, GeolocalizacionLongitud } = body;
    db.query(
      'UPDATE fichajes SET FechaHoraEntrada = ?, FechaHoraSalida = ?, HorasTrabajadas = ?, IdTrabajo = ?, IdUsuario = ?, GeolocalizacionLatitud = ?, GeolocalizacionLongitud = ? WHERE IdFichaje = ?',
      [FechaHoraEntrada, FechaHoraSalida, HorasTrabajadas, IdTrabajo, IdUsuario, GeolocalizacionLatitud, GeolocalizacionLongitud, idFichaje],
      (err, result) => {
        if (err) {
          console.error('Error al actualizar fichaje:', err);
          reject(err);  // Rechaza la promesa en caso de error
        } else if (result.affectedRows === 0) {
          reject({ message: 'Fichaje no encontrado' });  // Fichaje no existe
        } else {
          resolve({ message: 'Fichaje actualizado correctamente' });
        }
      }
    );
  });
}

/**
 * Actualizar un fichaje
 *
 * body Fichaje Datos necesarios para finalizar el fichaje
 * idFichaje Integer 
 */
exports.fichajesFinalizarFichajePUT = function(body, idFichaje) {
  return new Promise(function(resolve, reject) {
    const { FechaHoraSalida, HorasTrabajadas } = body;
    db.query(
      'UPDATE fichajes SET FechaHoraSalida = ?, HorasTrabajadas = ? WHERE IdFichaje = ?',
      [FechaHoraSalida, HorasTrabajadas, idFichaje],
      (err, result) => {
        if (err) {
          console.error('Error al actualizar fichaje:', err);
          reject(err);  // Rechaza la promesa en caso de error
        } else if (result.affectedRows === 0) {
          reject({ message: 'Fichaje no encontrado' });  // Fichaje no existe
        } else {
          resolve({ message: 'Fichaje finalizado correctamente' });
        }
      }
    );
  });
}

/**
 * Crear un nuevo fichaje
 *
 * body Fichaje Datos del nuevo fichaje
 */
exports.fichajesPOST = function(body) {
  return new Promise(function(resolve, reject) {
    const { FechaHoraEntrada, FechaHoraSalida, HorasTrabajadas, IdTrabajo, IdUsuario, GeolocalizacionLatitud, GeolocalizacionLongitud } = body;
    db.query(
      'INSERT INTO fichajes (FechaHoraEntrada, FechaHoraSalida, HorasTrabajadas, IdTrabajo, IdUsuario, GeolocalizacionLatitud, GeolocalizacionLongitud) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [FechaHoraEntrada, FechaHoraSalida, HorasTrabajadas, IdTrabajo, IdUsuario, GeolocalizacionLatitud, GeolocalizacionLongitud],
      (err, result) => {
        if (err) {
          console.error('Error al crear nuevo fichaje:', err);
          reject(err);  // Rechaza la promesa en caso de error
        } else {
          resolve({ id: result.insertId, ...body });  // Devuelve el identificador generado junto con los datos enviados
        }
      }
    );
  });
}
