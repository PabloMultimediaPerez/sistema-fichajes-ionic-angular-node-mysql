'use strict';

var db = require('../config/db');  // Importar la conexion a la base de datos

/**
 * Obtener la lista de usuarios
 */
exports.usuariosGET = function() {
  return new Promise(function(resolve, reject) {
    db.query('SELECT * FROM usuarios', (err, results) => {
      if (err) {
        console.error('Error al obtener usuarios:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else {
        resolve(results);  // Devuelve la lista de usuarios
      }
    });
  });
}

/**
 * Eliminar un usuario
 *
 * idUsuario Integer 
 */
exports.usuariosIdUsuarioDELETE = function(idUsuario) {
  return new Promise(function(resolve, reject) {
    db.query('DELETE FROM usuarios WHERE IdUsuario = ?', [idUsuario], (err, result) => {
      if (err) {
        console.error('Error al eliminar usuario:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else {
        // Comprueba si realmente existia un usuario con ese id antes de confirmar el borrado
        if (result.affectedRows > 0) {
          resolve({ message: 'Usuario eliminado correctamente' });
        } else {
          reject({ message: 'Usuario no encontrado' });
        }
      }
    });
  });
}

/**
 * Obtener un usuario por su ID
 *
 * idUsuario Integer 
 */
exports.usuariosIdUsuarioGET = function(idUsuario) {
  return new Promise(function(resolve, reject) {
    db.query('SELECT * FROM usuarios WHERE IdUsuario = ?', [idUsuario], (err, result) => {
      if (err) {
        console.error('Error al obtener usuario por ID:', err);
        reject(err);  // Rechaza la promesa en caso de error
      } else if (result.length === 0) {
        reject({ message: 'Usuario no encontrado' });  // Usuario no existe
      } else {
        resolve(result[0]);  // Devuelve el usuario encontrado
      }
    });
  });
}

/**
 * Actualizar un usuario
 *
 * body Usuario Datos a actualizar del usuario
 * idUsuario Integer 
 */
exports.usuariosIdUsuarioPUT = function(body, idUsuario) {
  return new Promise(function(resolve, reject) {
    let query = 'UPDATE usuarios SET ';
    const values = [];

    // Solo anade a la consulta los campos que hayan llegado realmente en el body
    if (body.Nombre) {
      query += 'Nombre = ?, ';
      values.push(body.Nombre);
    }
    if (body.Usuario) {
      query += 'Usuario = ?, ';
      values.push(body.Usuario);
    }
    if (body.Clave) {
      query += 'Clave = ?, ';
      values.push(body.Clave);
    }

    // Elimina la ultima coma y cierra la consulta con el id del usuario a modificar
    query = query.slice(0, -2) + ' WHERE IdUsuario = ?';
    values.push(idUsuario);

    // Ejecuta la consulta solo si existe al menos un campo para actualizar
    if (values.length > 1) {
      db.query(query, values, (err, result) => {
        if (err) {
          console.error('Error al actualizar usuario:', err);
          reject(err);
        } else if (result.affectedRows === 0) {
          reject({ message: 'Usuario no encontrado' });
        } else {
          resolve({ message: 'Usuario actualizado correctamente' });
        }
      });
    } else {
      reject({ message: 'No se proporcionaron campos para actualizar' }); // Evita lanzar una consulta vacia
    }
  });
};

/**
 * Crear un nuevo usuario
 *
 * body Usuario Datos del nuevo usuario
 */
exports.usuariosPOST = function(body) {
  return new Promise(function(resolve, reject) {
    const { Nombre, Usuario, Clave } = body;
    db.query(
      'INSERT INTO usuarios (Nombre, Usuario, Clave) VALUES (?, ?, ?)',
      [Nombre, Usuario, Clave],
      (err, result) => {
        if (err) {
          console.error('Error al crear nuevo usuario:', err);
          reject(err);  // Rechaza la promesa en caso de error
        } else {
          resolve({ id: result.insertId, ...body });  // Devuelve el identificador generado junto con los datos enviados
        }
      }
    );
  });
}
