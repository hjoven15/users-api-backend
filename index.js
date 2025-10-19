import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let users = [
  {
    name: "Juan Pérez",
    phone: "3216549870",
    email: "juanperez@example.com",
    address: "Calle 123 #45-67",
    age: 25,
    photoUrl: "https://randomuser.me/api/portraits/men/1.jpg",
  },
];

// GET /users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST /users
app.post("/users", (req, res) => {
  const newUser = req.body;
  users.unshift(newUser);
  res.json(newUser);
});

app.listen(3000, () => {
  console.log("API ejecutándose en http://localhost:3000");
});
