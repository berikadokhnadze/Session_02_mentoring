# bot
console.log("Hi there!");
console.log("I am excited to talk to you!");
let bot
bot = "teacherBot";
let botLocation = "the universe";
console.log("Allow me to introduce myself");
let botIntroduction = "My name is  " + bot + ".";
console.log(botIntroduction)
let botLocationSentence = "I live in " + botLocation + ".";
console.log(botLocationSentence);
bot = "professorBot"
let nicknameIntroduction = "My nickname is  " + bot + "." ; // nickname is professorBot
console.log(nicknameIntroduction)
bot = "awesomeTeacherBot"
let newNicknameGreeting = "I love my nickname but I wish people would call me " + bot + "."
console.log(newNicknameGreeting)
let favoriteSubject = "Computer Science"
let favoriteSubjectSentence = "My favorite subject is " + favoriteSubject + "."
console.log(favoriteSubjectSentence)
console.log("Well, it was nice to talk to you.Have a nice day!")
console.log("--- template literals ---")
console.log(`My name is ${bot}.`)
console.log(`I live in ${botLocation}.`)
console.log(`My nickname is ${bot}.`)
console.log (`I love my nickname but I wish people would call me ${bot}.`)
console.log(`My favorite subject is ${favoriteSubject}.`)
//* my name is-ში იქნება "awesomeTeacherBot" რადგან bot-ის ბოლო მნიშვნელობა შეიცვალა

## bug
const discount = 5;
// cons უნდა შევცვალოთ let-ით რადგან გვჭირდება ცვლადის შეცვლა
let price = 25;
price = price - discount;
//ბექსთრიქი აკლია 
console.log(`Final price: ${price} GEL`);
// ბექსთრიქები უნდა
console.log(`Discount: ${discount} GEL`);
let seat = 7;
// let მეორეჯერ არ უნდა 
 seat = 8;
 // პატარა ასოთი უნდა დავწეროთ seat
console.log(seat);

##ticket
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
