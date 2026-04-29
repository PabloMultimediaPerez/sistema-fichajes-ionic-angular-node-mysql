'use strict';

var db = require('../config/db');  // Importar la conexion a la base de datos

/**
 * Autenticar a un usuario
 *
 * body Login Credenciales del usuario
 */
exports.loginPOST = function(body) {
  return new Promise(function(resolve, reject) {
    const { Usuario, Clave } = body;

    // Busca un usuario que coincida a la vez por nombre y por clave
    db.query('SELECT * FROM usuarios WHERE Usuario = ? AND Clave = ?', [Usuario, Clave], (err, result) => {
      if (err) {
        console.error('Error al autenticar usuario:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else if (result.length === 0) {
        reject({ message: 'Credenciales incorrectas' }); // Si no hay resultados, el login no es valido
      } else {
        resolve({ message: 'Usuario autenticado correctamente', usuario: result[0] }); // Devuelve el usuario autenticado
      }
    });
  });
}
