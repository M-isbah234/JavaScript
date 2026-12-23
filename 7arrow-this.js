const user = {
  name: "Isbah",

  regular() {
    console.log(this.name); // "Isbah" (owns `this` -> user)
  },

  arrow: () => {
    console.log(this.name); // undefined (no own `this`)
  }
};

user.regular();
user.arrow();
////////

////////
const btn = { id:"999"};
function normalClick() {
  console.log(this.id); // "load-btn"
const arrowClick = () => {   //arrowClick will have the this that is present in this sccope (i.e 999)
    console.log(this.id); // undefined
  };
  arrowClick.call(btn);
}

// Arrow function: apna `this` nahi hota
// const arrowClick = () => {
//   console.log(this.id); // undefined
// };
normalClick.call( btn);

////////

////////
const teacher = {designation: "Math Teacher"};
function mathTeacher() {
  console.log(this.designation);
  const bestTeacher =()=>{
    console.log(this.designation);
  }
bestTeacher.call(teacher);
}
mathTeacher.call(teacher);
//////////

/////////
const student = {name: "Ali"};
function studentName() {
  console.log(this.name);
  const bestStudent =()=>{
    console.log(this.name);
  }
bestStudent.call(student);
}
studentName.call(student); 
/////