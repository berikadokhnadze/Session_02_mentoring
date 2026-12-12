//
const cinemaName = "Kino 10X"
const movieName = "Space Crystal"
const hall = 3
const startTime = "19:30"
console.log("Cinema: " + cinemaName + ",")
console.log("Movie: " + movieName + ",")
console.log("Hall: " + hall + ",")
console.log("Time: " + startTime)
const guestName = "Berika"
const row = 5
let seat = 12
//ამ ცვალდების შეცვლა შესაძლებელია რადგან let-ი გვაქვს გამოყენული
let price = 15
price = price + 10 
let isVip = true
console.log(`===== ${cinemaName} =====
Movie: ${movieName}
Hall: ${hall}  | Time: ${startTime}    
Guest: ${guestName}
Seat: row ${row}, seat ${seat}
Price: ${price} GEL
VIP: ${isVip}
====================`)
//movieName - string; hall - number; starTime - string; Vip - boolean
console.log(typeof movieName, typeof hall, typeof startTime, typeof isVip)
let friendSeat = 13
let temp = seat 
seat = friendSeat
friendSeat = temp
console.log(`Your seat: ${seat}, friend's seat: ${friendSeat}`)
console.log("---after upgrade ---")
console.log(`===== ${cinemaName} ====
Movie: ${movieName}
Hall: ${hall} | Time: ${startTime}
Guest: ${guestName}
Seat: row ${row}, seat ${seat}
Price: ${price} GEL
VIP: ${isVip}
======================= `)
const friendFirstPrice = 15;
const friendSecondPrice = 15;
const groupTotal = price + friendFirstPrice + friendSecondPrice;
console.log(`Group total: ${groupTotal} GEL`);