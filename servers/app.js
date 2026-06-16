const express = require('express');

//express app
const app = express();

//express listen for app
app.listen(3000);

//
app.get('/', function (req, res) {
  //res.write('Hello express');
  //res.end();
  //res.send('<p>Home page</p>');
  res.sendFile('./views/index.html', { root: __dirname });
});

app.get('/about', function (req, res) {
  //res.write('Hello express');
  //res.end();
  //res.send('<p>About page</p>');
  res.sendFile('./views/about.html', { root: __dirname });
});

app.get('/404', function (req, res) {
  //res.write('Hello express');
  //res.end();
  res.send('<p>home page</p>');
});

app.get('/about-us', (req, res) => {
  res.redirect('/about');
});

app.use((req, res) => {
  res.status(404).sendFile('./views/404.html', { root: __dirname });
});
