const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req.url, req.method);
  res.setHeader('Content-Type', 'text/html');
  res.write('<head><link rel="stlyesheet" href="#"></link>></head>');
  res.write('<p>hello, Ninjas.</p>');
  res.end('<h1>hello world. Gad!</h1>');
});

server.listen(3000, 'localhost', () => {
  console.log('listening to port 3000 ....');
});
