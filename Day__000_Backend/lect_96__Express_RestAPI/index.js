import express from "express"

const server = express();

server.get("/", (req,res) => {
  //res.end("hello this is express server")
  res.send("hello this is express server")
})

server.get("/users", (req, res) => {
  res.json({ name: "Ajit", age: 19 });
})

server.listen(3000, () => {
  console.log("server is running on port", 3000);
})







