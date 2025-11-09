const express = require('express');  // <— this line must be FIRST
const url = require('url');

const port = process.env.PORT || 3000;
const app = express();

// note that typically the variables here are `req` and `res` but we are using `request` and `response` for clarity
// modify the server code to look like this
//const server = http.createServer(function(request, response) {
 // response.setHeader('Content-Type', 'application/json');
 // response.end(JSON.stringify({ text: 'hi', number: [1, 2, 3] }));
//});

/**
 * Responds with plain text
 */
function respondText(req, res) {
  res.setHeader('Content-Type', 'text/plain');
  res.end('hi');
}

/**
 * Responds with plain text
 * 
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse} res
 */
function respondText(req, res) {
  res.setHeader('Content-Type', 'text/plain');
  res.end('hi');
}

/**
 * Responds with JSON
 */
function respondJson(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ text: 'hi', numbers: [1, 2, 3] }));
}

/**
 * Responds with the input string in various formats
 */
function respondEcho(req, res) {
  const input = req.query.input || '';
  res.setHeader('Content-Type', 'application/json');
  res.end(
    JSON.stringify({
      normal: input,
      shouty: input.toUpperCase(),
      charCount: input.length,
      backwards: input.split('').reverse().join(''),
    })
  );
}

/**
 * Responds with 404 Not Found
 */
function respondNotFound(req, res) {
  res.status(404).type('text').send('Not Found');
}

// Routes
app.get('/', respondText);
app.get('/json', respondJson);
app.get('/echo', respondEcho);

// Fallback route
app.use(respondNotFound);

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});