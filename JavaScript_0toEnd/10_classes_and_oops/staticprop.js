class User{
  constructor(username) {
    this.username=username
  }
  logMe() {
    console.log(`Username: ${this.username}`)
  }
  static createId() {
    return `123`
  }
}



const ajit=new User("Ajit")
//console.log(ajit.createId())


class Teacher extends User{
  constructor(username, email) {
    super(username)
    this.email = email
  }
}

const Teacher1 = new Teacher("T1","t1@gmail.com")

Teacher1.logMe()
