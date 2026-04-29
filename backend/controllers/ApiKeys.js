'use strict';

var utils = require('../utils/writer.js');
var ApiKeys = require('../service/ApiKeysService');

module.exports.apikeysGET = function apikeysGET (req, res, next) {
  ApiKeys.apikeysGET()
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.apikeysIdKeyDELETE = function apikeysIdKeyDELETE (req, res, next, idKey) {
  ApiKeys.apikeysIdKeyDELETE(idKey)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.apikeysIdKeyGET = function apikeysIdKeyGET (req, res, next, idKey) {
  ApiKeys.apikeysIdKeyGET(idKey)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.apikeysIdKeyPUT = function apikeysIdKeyPUT (req, res, next, body, idKey) {
  ApiKeys.apikeysIdKeyPUT(body, idKey)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.apikeysPOST = function apikeysPOST (req, res, next, body) {
  ApiKeys.apikeysPOST(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
