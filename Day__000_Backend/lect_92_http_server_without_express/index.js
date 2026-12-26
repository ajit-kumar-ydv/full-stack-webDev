import http from "node:http";

const shoes = [
  {
    title: "relaxo",
    price: 250,
  },
  {
    title: "rupani",
    price: 400
  },
  {
    title: "paragon",
    price: 499
  },
  {
    title: "bata",
    price: 999
  }
];

const server = http.createServer((req, res) => {
  //console.log("HTTP Methods",req.method)
  //res.end("<h1>AJIT KUMAR</h1>")
  //res.statusCode="201"
  //res.setHeader("Content-type", "application/json");
  //res.end(JSON.stringify({name:"Ajit",age:24}))

  let url = req.url;
  if (url === "/") {
    res.end("<h1>Welcome to store</h1>");
  } else if (url === "/products") {
    res.setHeader("content-type","application/json")
    res.end(JSON.stringify(shoes));
  } else {
    res.end("not found")
  }
}); // Returns a new instance of server.

server.listen(3000, () => {
  console.log("Server started on port", 3000);
});
