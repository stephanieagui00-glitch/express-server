// import files and packages up here, you want const and var first
const express = require('express')
const app = express()
const port = 3000

//	Server should log each request using morgan's dev format
var morgan = require('morgan');
app.use(morgan('dev'));


var JSONData = require('./data.json');
app.get('/data', function(req, res) {
    res.send(JSONData);

});

//Server should respond to GET requests to / route the top spots page Server should respond with a status code of 200
app.get('/', function(req, res) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end();
    
});

// finally export the express application
module.exports = app;
