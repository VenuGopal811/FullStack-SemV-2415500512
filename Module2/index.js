class Student{
  #r_no
  constructor(name) {
    this.name = name;
  }
  getRollNo() {
    return this.#r_no;
  }
  setRollNo(r_no) {
    this.#r_no = r_no;
  }
}

let s1 = new Student("John");
console.log(s1.name); // John
s1.setRollNo(101);
console.log(s1.getRollNo()); // 101