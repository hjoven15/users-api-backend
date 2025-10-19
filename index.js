const express = require("express");
const cors = require("cors");
let users = require("./data/users");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const newUser = req.body;
  users.unshift(newUser);
  res.json(newUser);
});

app.listen(3000, () => {
  console.log("API ejecutándose en http://localhost:3000");
});
