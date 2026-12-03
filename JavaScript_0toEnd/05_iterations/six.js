
/*

const coding = ["js", "ruby", "java", "python", "cpp"]

const values=coding.forEach((item) => {
  //console.log(item)
  return item
})

console.log(values)
// forEach()=> koi bhi value return nhikrtas hai

*/

/******************************************** */
// map, filter , reduce


const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9]

// const newNums= myNums.filter((num)=> num>4)
// console.log(newNums) // [5, 6, 7, 8, 9]

// const newNums = []
// myNums.forEach((num) => {
//   if(num>4) newNums.push(num)
// })
// console.log(newNums) // [5, 6, 7, 8, 9]


const books = [
  {
    "book_title": "The Alchemist",
    "genre": "Fiction",
    "publish": 1988
  },
  {
    "book_title": "Atomic Habits",
    "genre": "Self-Help",
    "publish": 2018
  },
  {
    "book_title": "Wings of Fire",
    "genre": "Autobiography",
    "publish": 1999
  },
  {
    "book_title": "Rich Dad Poor Dad",
    "genre": "Personal Finance",
    "publish": 1997
  },
  {
    "book_title": "Harry Potter and the Philosopher's Stone",
    "genre": "Fantasy",
    "publish": 1997
  },
  {
    "book_title": "The Great Gatsby",
    "genre": "Classic Fiction",
    "publish": 1925
  },
  {
    "book_title": "Ikigai",
    "genre": "Self-Help",
    "publish": 2016
  },
  {
    "book_title": "1984",
    "genre": "Dystopian Fiction",
    "publish": 1949
  },
  {
    "book_title": "The Psychology of Money",
    "genre": "Finance",
    "publish": 2020
  },
  {
    "book_title": "Deep Work",
    "genre": "Productivity",
    "publish": 2016
  }
];


let userBooks = books.filter((book) => (book.genre === "Fantasy"))

userBooks = books.filter((bk) => (bk.publish >= 1980))

userBooks = books.filter((bk) => {
  return (bk.publish>=2000 && bk.genre=="Self-Help")
})
console.log(userBooks)








