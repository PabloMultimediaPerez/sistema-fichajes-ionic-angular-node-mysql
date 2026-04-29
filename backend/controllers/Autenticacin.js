'use strict';

var utils = require('../utils/writer.js');
var Autenticacin = require('../service/AutenticacinService');

module.exports.loginPOST = function loginPOST (req, res, next, body) {
  Autenticacin.loginPOST(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
