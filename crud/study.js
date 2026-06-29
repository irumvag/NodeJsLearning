const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
const FILE_NAME = './data.json';
function readFile() {
  try {
    let data = fs.readFileSync(FILE_NAME, 'utf-8');
    return data.trim().length ? JSON.parse(data) : [];
  } catch (err) {
    console.log(err);
    return [];
  }
}

app.get('/items', (req, res) => {
  console.log('getting all items');
  let items = readFile();
  res.json(items);
});

//add to items
app.post('/item', (req, res) => {
  let items = readFile();
  let newItems = {
    id: items.length + 1,
    name: req.body.name,
    school: req.body.school,
  };
  items.push(newItems);
  try {
    fs.writeFileSync(FILE_NAME, JSON.stringify(items, null, 2));
    res.json(readFile());
  } catch (err) {
    res.redirect('/404');
  }
});

// put items
app.put('/newitem', (req, res) => {
  let items = readFile();

  try {
    fs.writeFileSync(FILE_NAME, JSON.stringify(items, null, 2));
    return res.json([{ message: 'The new item added', item: req.bod }]);
  } catch (err) {
    res.redirect('/404');
    console.log(err);
  }
});

// 404 fallback
app.use((req, res) => {
  res.json({ status: 'request failed try again' });
});

app.listen(3000, () => {
  console.log('server is running on port 3000');
});
