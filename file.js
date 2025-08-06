const fs = require("fs");
// write a file //

// sync 
// fs.writeFileSync("./file.txt" , "hey");  
//   . / means current direcectory 


// // async 
// fs.writeFile("./file.txt" , " hey asynchronous " , (err) => {} );

// read a file //\

// const result = fs.readFileSync("./contact.txt" , "utf-8");

// console.log(result)

// append file

// fs.appendFileSync("./file.txt" , `hey there \n`)

// fs.cpSync("./file.txt" , " ./copy.txt ")

// fs.unlinkSync("./copy.txt")

// fs.existsSync(" .\copy.txt ")



// sync .... blocking 
// fs.writeFileSync("./test.txt" , "hey");



// async ..... non blockingg 
// fs.writeFile("./test.txt" , "hello world " , (err)=> {});


// blocking ...... 
// console.log("1")
// const result = fs.readFileSync("contact.txt" , "utf-8");
// console.log(result)

// console.log("2")

// non blocking 
// console.log("1")
// fs.readFile("contact.txt" , "utf-8" , (err,result) => {
//     console.log(result);
// })
// console.log("2")

const os = require('os')
console.log(os.cpus().length);