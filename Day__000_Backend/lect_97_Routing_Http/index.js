import express from "express";
import products from "./products.json" with { type: "json" };

const app = express();
//console.log(products)
app.use(express.text()) // middleware text ko accept krega
app.use(express.json()) // middleware json ko accept krega
const students = [
  {
    id: 1,
    name: "ajit",
    age: 19,
  },
  {
    id: 2,
    name: "ajit",
    age: 19,
  },
  {
    id: 3,
    name: "anu",
    age: 20,
  },
  {
    id: 4,
    name: "sumit",
    age: 26,
  },
];

app.get("/students/:id", (req, res) => {
  //console.log(req.url)
  //console.log(req.params.id)
  const { id } = req.params;
  let student = students.find((std) => std.id === Number(id));
  if (student) return res.send(student);
  res.status(404).json({ message: "Student not found" });
});
app.get("/products", (req, res) => {
  //console.log(req.url) // ---> /xyz
  //console.log(req.query)// ---> {}
  //console.log(req.headers("token"))
  const { name } = req.query;
  let result = [...products];
  if (name) {
    result = result.filter((p) =>
      p.name.toLowerCase().includes(name.toLowerCase()),
    );
    if (result.length) return res.json(result);
    return res.status(404).json({message:"Product not found"})
  }
  res.json(result);
});

app.post("/products", (req, res) => {
  //console.log("added")
  //console.log(req.body) // use middleware nhi to undefined aayega
  const { name, category, price } = req.body;
  let newId = products.length + 1;
  let newProduct = {
    id: newId,
    name,
    category,
    price,
    rating: 0,
  };
  products.push(newProduct);
  res.status(201).json({
    data: newProduct,
    message: "Product added"
  })
})

app.get("/", (req, res) => {
  res.status(201);
  res.send("hello Ajit");
});
app.get("/about", (req, res) => {
  res.send("About");
});
app.get("/contact", (req, res) => {
  res.send("Contact");
});

app.listen(3000, (req, res) => {
  console.log("Server is running on PORT:", 3000);
});
