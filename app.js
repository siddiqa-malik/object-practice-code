const person =  {name : "siddiqa", age :23,
    hobbies: ["coding", "reading", "traveling"],  //array under object
    address: {                     // nested object
        city: "peshawar",
        country: "Pakistan"
    }
}
console.log(person);


//accessing objects through different notations 

//dot notation
console.log(person.name);
console.log(person.hobbies);

//nested object through bracket notation
console.log(person["address"]["city"]);

// nested object though dot notation
console.log(person.address.country);

//accessing array through dot notation
console.log(person.hobbies[0]);
console.log(person.hobbies[2]);


//accessing array through bracket notation
console.log(person["hobbies"][1]);
console.log(person ["hobbies"][0]);


//accessing through variables
const userName = "name";
console.log(person[userName]);  // using variable to access object property

//deep nested objects
const order ={
    user: {
        "user Name": "ali",
        email: "ali@example.com",
        address: {
            street: "123 Main St",
            city: "peshawar",
            country: "Pakistan"
        }
    }
}

console.log(order.user.address.street);  // accessing deep nested object through dot notation
console.log(order["user"]["address"]["city"]);

// console.log(order.user.user Name);    // this will cause an error because of space in property name
console.log(order.user["user Name"]);  // this is the correct way to access property with space in name

//function or methods in objects
const car = {
    brand: "Toyota",
    model: "Camry", 
    year: 2020,
    getCarInfo: function() {   // method to get car information
        return this.brand + " " + this.model + " (" + this.year + ")";  // using 'this' to refer to the current object
    }

}
console.log(car.getCarInfo());

// moderen syntax for methods in objects
const bike = {
    brand: "Honda",
    model: "CBR500R",
    year: 2021,
    getBikeInfo() {   // method to get bike information
        return `${this.brand} ${this.model} (${this.year})`;  // using template literals for string interpolation
    }}

    console.log(bike["getBikeInfo"]());
    
    //changing object properties
    person.age = 18;  // changing age property
    console.log(person.age);

    
// adding new property to object
person.email = "siddiqa@example.com";
console.log(person);

//looping through objects
for (let key in person )
{console.log(key ,":", person[key])};


//real life example of objects .....todo
const task = {
    id: 101,
    title : false,
    ProjectStatus: "In Progress",
    user: {
    name: "siddiqa",
    email: "siddiqa@example.com"
    },
 istaskCompleted (){
    this.ProjectStatus = true;
    return "Task Completed";
 }
}
task.istaskCompleted();
console.log(task.ProjectStatus);


//Different concept of this
function greet() {
    console.log("Hello, " + this.name);
}


