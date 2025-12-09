// 30 days of js day 3 exercise 1 

// q1
let firstname="ernest"
let lastname="boateng"
let country="Ghana"
let city="Accra"
let age=24
let ismarried=false
let year=2025

console.log(typeof firstname)
console.log(typeof lastname)
console.log(typeof country)
console.log(typeof city)
console.log(typeof age)
console.log(typeof ismarried)
console.log(typeof year)

// Q2
console.log(typeof "10"==10)

// Q4
console.log(7>5)
console.log(43<65)
console.log(6>5)

console.log(6>8)
console.log(1>9)
console.log(7>10)

// Q5
console.log(4 > 3)
console.log(4 >= 3)
console.log(4 < 3)
console.log(4 <= 3)
console.log(4 == 4)
console.log(4 === 4)
console.log(4 != 4)
console.log(4 !== 4)
console.log(4 != '4')
console.log(4 == '4')
console.log(4 === '4')

// Q6
console.log(4 > 3 && 10 < 12)
console.log(4 > 3 && 10 > 12)
console.log(4 > 3 || 10 < 12)
console.log(4 > 3 || 10 > 12)
console.log(!(4 > 3))
console.log(!(4 < 3))
console.log(!(false))
console.log(!(4 > 3 && 10 < 12))
console.log(!(4 > 3 && 10 > 12))
console.log(!(4 === '4'))


const yeartoday = new Date()
console.log(yeartoday.getFullYear())

const monthtoday = new Date()
console.log(monthtoday.getMonth())

const datetoday = new Date()
console.log(datetoday.getDate())

const daytoday = new Date()
console.log(daytoday.getDay())

const hoursnow = new Date()
console.log(hoursnow.getHours())

const minutesnow = new Date()
console.log(minutesnow.getMinutes())

const numberofsecs = new Date()
console.log(numberofsecs.getTime())