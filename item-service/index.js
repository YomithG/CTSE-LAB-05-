const express = require("express");
const app = express();

app.use(express.json());

let items = ["Book", "Laptop", "Phone"];

app.get("/items", (req, res) => {
  res.json(items);
});

app.post("/items", (req, res) => {
  const item = req.body.name;
  items.push(item);
  res.status(201).json({ message: "Item added", item });
});

app.get("/items/:id", (req, res) => {
  const id = req.params.id;
  if (items[id]) {
    res.json(items[id]);
  } else {
    res.status(404).json({ message: "Item not found" });
  }
});

app.listen(8081, () => {
  console.log("Item service running on port 8081");
});