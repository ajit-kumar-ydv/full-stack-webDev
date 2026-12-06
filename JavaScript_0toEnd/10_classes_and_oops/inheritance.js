class User{
  constructor(username) {
    this.username = username
  }
  logMe() {
    console.log(`USERNAME is ${this.username}`)
  }
}


class Teacher extends User{
  constructor(username,email,password) {
    super(username)
    this.email = email
    this.password=password

  }
  addCourse() {
    console.log(`A new course was added by ${this.username}`);

  }
}


const Teacher1 = new Teacher("TeacherOne","one@gmail.com","123")

Teacher1.addCourse()
Teacher1.logMe()


const user1 = new User("AJIT")
user1.logMe()
//tea.addCourse()

console.log(Teacher1 instanceof Teacher) // true
console.log(Teacher1 instanceof User) //true

console.log(user1 instanceof Teacher) // false
console.log(user1 instanceof User)// True



