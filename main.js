// let value = [1, 2, 4, 5, 7, 8, 10, "a", 3, "b", 17, "c", 6, "d", "e", "f", "g"];
// let number = 0;
// value.forEach((item) => {
//     if (typeof item === 'number') {
//         number += item;
//     }
// })
// console.log(number)

// let cart = ["oranges", "Mango", "tooth brush", "Milk", "beans"]
// cart.push("sugar", "bread", "yam", "meat")
// console.log(cart)
// cart.splice(1, 2)
// console.log(cart)

// let names = ["Andrew", "John", "james", "Valentine"];
// let longestName = 0;
// names.forEach((item) => {
//     if (item.length <= longestName.length) {
//         return
//     } else {
//         longestName = item
//     }
// })
// console.log(`the longest Name is ${longestName}`)

// let numbers = [1, 2, 3, 4, 5, 6, 7]
// // let even = numbers.filter((number) => {
// //     if (number % 2 == 0) {
// //         return number
// //     }
// // })
// // console.log(even)

// let even = numbers.filter((number => number % 2 == 0))
// console.log(even)

// let val = ["Mango", "Guava", 9, "Pear"]
// console.log(val.includes("number"))
// let sum = numbers.reduce((a, v) => a+v)
// console.log(sum)

// let fruits = [["mango", 'guava'], ["pear", 'pineapple'], "mango", 'orange']
let fruits = [
    {
        name: 'mango',
        price: 200,
        stock: 5
    },
    {
        name: 'orange',
        price: 100,
        stock: 6
    },
    {
        name: 'apple',
        price:500,
        stock: 10
    }
]
// let mango = fruits.find((fruit, index) => {
//     console.log(fruit, index)
//     return fruit == "mango"
// })
// console.log(mango)
let mango =fruits.find((fruit, index) => {
    return fruit.name == "mango" && fruit.stock > 0
})
console.log(mango)

function checkFruit(name){
    return fruits.find((fruit) => fruit.name == name)
}

function buyFruit(name, qty) {
    let fruit = checkFruit(name);

    if(fruit == undefined || typeof(fruit) != "object") {
        console.log(`the fruit ${name} is not available`)
        return
    }
    if (fruit.stock < qty) {
        console.log(`quantity required for ${name} is not available. we only have ${fruit.stock} available`)
        return;
    }
}

buyFruit("mango", 5)