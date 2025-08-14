// const stu1={
//     name:"adam",
//     age:25,
//     marks:95,
// }
// const stu2={
//     name:"krish",
//     age:25,
//     marks:95,
// }
// const stu3={
//     name:"eve",
//     age:25,
//     marks:95,
// }

// let arr=[1,2,3];
// arr.sayHello=()=>{
//     console.log("hello i am arr");
// // }

// function PersonMaker(name,age){
//     const person={
//         name:name,
//         age:age,
//         talk(){
//             console.log(`hi my name is ${this.name}`);
//         }
//     };
//     return person;
// }

//Constructors

// function Person(name,age){
//     const person={
//         name:name,
//         age:age,
//         talk(){
//             console.log(`hi my name is ${this.name}`);
//         }
//     };
//     return person;
// }
 
//  function Person(name,age){
//     this.name=name;
//     this.age=age;
//  }
//  Person.prototype.talk=function(){
//     console.log(`hi my name is ${this.name}`);
//  }

// let p1=new Person("adam",25);
// let p2=new Person("elly",26);

// class Person{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
//     talk(){
//         console.log(`hi my name is ${this.name}`); 
//     }
// }
// let p1= new Person ("adam",25);
// let p2= new Person ("elly",26);

//Inheritence
class Person{
    constructor(name,age){
        console.log("person class constructor");
        this.name=name;
        this.age=age;
    }
    talk(){
        console.log(`hi i am ${this.name}`);   
    }
}
class Student extends Person{
    constructor(name,age,marks){
        console.log("student class constructor");
        super(name,age);
        this.marks=marks;
    }
}
class Teacher extends Person{
    constructor(name,age,subject){
        super(name,age);
        this.subject=subject;
    }
}
// let stu1=new Student("adam",25,89);