

let firstName="Arpitha";
let lastName="Shetty";
console.log(firstName+ lastName)
console.log(firstName.toUpperCase())
console.log(firstName.toLowerCase())
console.log(firstName.replace('Arpitha',"Arps"))
console.log(firstName[0])
console.log(firstName.substring(0,4))

let fruits=['Apple','Banana','Orange','Cherry','Litchi','Fig']
console.log(fruits)
fruits.push('Pineapple')
console.log(fruits)
fruits.pop("Pineapple")
console.log(fruits)
fruits.shift()
console.log(fruits)
fruits=fruits.filter((fruit)=>fruit!='Banana')
console.log(fruits)
fruits=fruits.map((fruit)=>fruit!='Banana')
console.log(fruits)

let student={
    'name':'arpitha',
    'sub':'CSE'

}
console.log(student.name)

