//Object
const student={
    name: "John",
    age:22,
    hobbies:["Reading", "Baseball"],
    parents: {
        mother: {
            name: "Anna",
            age: 55
        },
        father: {
            name: "Steve",
            age: 56
        }
    }
}
console.log(student.parents.mother.name);