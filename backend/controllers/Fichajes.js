'use strict';

var utils = require('../utils/writer.js');
var Fichajes = require('../service/FichajesService');

module.exports.fichajesGET = function fichajesGET (req, res, next) {
  Fichajes.fichajesGET()
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.fichajesIdFichajeDELETE = function fichajesIdFichajeDELETE (req, res, next, idFichaje) {
  Fichajes.fichajesIdFichajeDELETE(idFichaje)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.fichajesIdFichajeGET = function fichajesIdFichajeGET (req, res, next, idFichaje) {
  Fichajes.fichajesIdFichajeGET(idFichaje)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.fichajesIdUsuarioGET = function fichajesIdUsuarioGET (req, res, next, idUsuario) {
  Fichajes.fichajesIdUsuarioGET(idUsuario)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.fichajesIdFichajePUT = function fichajesIdFichajePUT (req, res, next, body, idFichaje) {
  Fichajes.fichajesIdFichajePUT(body, idFichaje)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.fichajesFinalizarFichajePUT = function fichajesFinalizarFichajePUT (req, res, next, body, idFichaje) {
  Fichajes.fichajesFinalizarFichajePUT(body, idFichaje)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.fichajesPOST = function fichajesPOST (req, res, next, body) {
  Fichajes.fichajesPOST(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response, 500);
    });
};
