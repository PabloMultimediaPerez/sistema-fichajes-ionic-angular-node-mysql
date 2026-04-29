'use strict';

var path = require('path');
var http = require('http');
var express = require('express');
const cors = require('cors');
var oas3Tools = require('oas3-tools');

var serverPort = 8080;

// swaggerRouter configuration
var options = {
    routing: {
        controllers: path.join(__dirname, './controllers')
    },
};

// Configura una instancia de Express para manejar CORS antes de oas3Tools
var app = express();
app.use(cors({
    origin: ['http://localhost:8100', 'http://localhost:8101'],  // Permitir solicitudes desde ambos orígenes
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Configura oas3Tools para usar el archivo OpenAPI y aplica las rutas al middleware de Express configurado
var expressAppConfig = oas3Tools.expressAppConfig(path.join(__dirname, 'api/openapi.yaml'), options);
app.use(expressAppConfig.getApp());

// Initialize the Swagger middleware
http.createServer(app).listen(serverPort, function () {
    console.log('Your server is listening on port %d (http://localhost:%d)', serverPort, serverPort);
    console.log('Swagger-ui is available on http://localhost:%d/docs', serverPort);
});
