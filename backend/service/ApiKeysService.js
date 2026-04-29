'use strict';

var db = require('../config/db');  // Importar la conexion a la base de datos

/**
 * Obtener todas las claves API
 */
exports.apikeysGET = function() {
  return new Promise(function(resolve, reject) {
    db.query('SELECT * FROM apikeys', (err, results) => {
      if (err) {
        console.error('Error al obtener claves API:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else {
        resolve(results);  // Devuelve la lista de claves API
      }
    });
  });
}

/**
 * Eliminar una clave API
 *
 * idKey Integer 
 */
exports.apikeysIdKeyDELETE = function(idKey) {
  return new Promise(function(resolve, reject) {
    db.query('DELETE FROM apikeys WHERE idKey = ?', [idKey], (err, result) => {
      if (err) {
        console.error('Error al eliminar clave API:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else {
        // Comprueba si realmente existia una clave con ese id antes de confirmar el borrado
        if (result.affectedRows > 0) {
          resolve({ message: 'Clave API eliminada correctamente' });
        } else {
          reject({ message: 'Clave API no encontrada' });
        }
      }
    });
  });
}

/**
 * Obtener una clave API por su ID
 *
 * idKey Integer 
 */
exports.apikeysIdKeyGET = function(idKey) {
  return new Promise(function(resolve, reject) {
    db.query('SELECT * FROM apikeys WHERE idKey = ?', [idKey], (err, result) => {
      if (err) {
        console.error('Error al obtener clave API por ID:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else if (result.length === 0) {
        reject({ message: 'Clave API no encontrada' });  // Clave API no existe
      } else {
        resolve(result[0]);  // Devuelve la clave API encontrada
      }
    });
  });
}

/**
 * Actualizar una clave API
 *
 * body ApiKey Datos a actualizar de la clave API
 * idKey Integer 
 */
exports.apikeysIdKeyPUT = function(body, idKey) {
  return new Promise(function(resolve, reject) {
    const { Key } = body;
    db.query(
      'UPDATE apikeys SET Key = ? WHERE idKey = ?',
      [Key, idKey],
      (err, result) => {
        if (err) {
          console.error('Error al actualizar clave API:', err);
          reject(err);  // Rechaza la promesa en caso de error
        } else if (result.affectedRows === 0) {
          reject({ message: 'Clave API no encontrada' });  // Clave API no existe
        } else {
          resolve({ message: 'Clave API actualizada correctamente' });
        }
      }
    );
  });
}

/**
 * Crear una nueva clave API
 *
 * body ApiKey Datos de la nueva clave API
 */
exports.apikeysPOST = function(body) {
  return new Promise(function(resolve, reject) {
    const { Key } = body;
    db.query(
      'INSERT INTO apikeys (Key) VALUES (?)',
      [Key],
      (err, result) => {
        if (err) {
          console.error('Error al crear nueva clave API:', err);
          reject(err);  // Rechaza la promesa en caso de error
        } else {
          resolve({ id: result.insertId, ...body });  // Devuelve el identificador generado junto con los datos enviados
        }
      }
    );
  });
}
