const { MongoClient, ObjectID } = require('mongodb');
const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);
let db;
async function connectDB() {
  await client.connect();
  db = client.db('testdb');
}
const express = require('express');
const app = express();
app.use(express.json());

app.listen('3000', () => {
  console.log('Server is learning on 3000');
});
