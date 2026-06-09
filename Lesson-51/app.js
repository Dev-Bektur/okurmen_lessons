//Object
const student={
    name: "Bill",
    age:22,
    hobbies:["Reading", "Baseball"],
    parents: {
        mother: {
            name: "Anna",
            age: 55
        },
        father: {
            name: "Bob",
            age: 56
        }
    },
    getInfo:function(){
        console.log(`This is ${this.name} and his is ${this.parents.father.name}`);
        
    }
}
console.log(student.parents.mother.name);

student.getInfo()