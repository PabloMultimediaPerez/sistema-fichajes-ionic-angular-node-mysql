'use strict';

var db = require('../config/db');  // Importar la conexion a la base de datos

/**
 * Obtener la lista de trabajos
 */
exports.trabajosGET = function() {
  return new Promise(function(resolve, reject) {
    db.query('SELECT * FROM trabajos', (err, results) => {
      if (err) {
        console.error('Error al obtener trabajos:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else {
        resolve(results);  // Devuelve la lista de trabajos
      }
    });
  });
}

/**
 * Eliminar un trabajo
 *
 * idTrabajo Integer 
 */
exports.trabajosIdTrabajoDELETE = function(idTrabajo) {
  return new Promise(function(resolve, reject) {
    db.query('DELETE FROM trabajos WHERE IdTrabajo = ?', [idTrabajo], (err, result) => {
      if (err) {
        console.error('Error al eliminar trabajo:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else {
        // Comprueba si realmente existia un trabajo con ese id antes de confirmar el borrado
        if (result.affectedRows > 0) {
          resolve({ message: 'Trabajo eliminado correctamente' });
        } else {
          reject({ message: 'Trabajo no encontrado' });
        }
      }
    });
  });
}

/**
 * Obtener un trabajo por su ID
 *
 * idTrabajo Integer 
 */
exports.trabajosIdTrabajoGET = function(idTrabajo) {
  return new Promise(function(resolve, reject) {
    db.query('SELECT * FROM trabajos WHERE IdTrabajo = ?', [idTrabajo], (err, result) => {
      if (err) {
        console.error('Error al obtener trabajo por ID:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else if (result.length === 0) {
        reject({ message: 'Trabajo no encontrado' });  // Trabajo no existe
      } else {
        resolve(result[0]);  // Devuelve el trabajo encontrado
      }
    });
  });
}

/**
 * Obtener un trabajo a partir de su nombre
 *
 * Nombre String 
 */
exports.trabajosNombreTrabajoGET = function(Nombre) {
  return new Promise(function(resolve, reject) {
    db.query('SELECT * FROM trabajos WHERE Nombre = ?', [Nombre], (err, result) => {
      if (err) {
        console.error('Error al obtener trabajo por Nombre:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else if (result.length === 0) {
        reject({ message: 'Trabajo no encontrado' });  // Trabajo no existe
      } else {
        resolve(result[0]);  // Devuelve el trabajo encontrado
      }
    });
  });
}

/**
 * Actualizar un trabajo
 *
 * body Trabajo Datos a actualizar del trabajo
 * idTrabajo Integer 
 */
exports.trabajosIdTrabajoPUT = function(body, idTrabajo) {
  return new Promise(function(resolve, reject) {
    const { Nombre } = body;
    db.query(
      'UPDATE trabajos SET Nombre = ? WHERE IdTrabajo = ?',
      [Nombre, idTrabajo],
      (err, result) => {
        if (err) {
          console.error('Error al actualizar trabajo:', err);
          reject(err);  // Rechaza la promesa en caso de error
        } else if (result.affectedRows === 0) {
          reject({ message: 'Trabajo no encontrado' });  // Trabajo no existe
        } else {
          resolve({ message: 'Trabajo actualizado correctamente' });
        }
      }
    );
  });
}

/**
 * Crear un nuevo trabajo
 *
 * body Trabajo Datos del nuevo trabajo
 */
exports.trabajosPOST = function(body) {
  return new Promise(function(resolve, reject) {
    const { Nombre } = body;
    db.query(
      'INSERT INTO trabajos (Nombre) VALUES (?)',
      [Nombre],
      (err, result) => {
        if (err) {
          console.error('Error al crear nuevo trabajo:', err);
          reject(err);  // Rechaza la promesa en caso de error
        } else {
          resolve({ id: result.insertId, ...body });  // Devuelve el identificador generado junto con los datos enviados
        }
      }
    );
  });
}
