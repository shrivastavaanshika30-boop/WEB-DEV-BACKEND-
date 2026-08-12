// // console.log("hi")
// // let fs = require("fs")


// // fs.writeFileSync('a.txt', 'we are learning js ')
// // fs.writeFileSync('students.txt', 'we are learning js ')
// // console.log('started')
// // fs.appendFileSync('a.txt', 'we are learning js ')
// // console.log('ended')
// // console.log('started')
// // fs.appendFile('a.txt', '\nwe are learning js ' , (err) =>{
// //     if(err) {
// //         console.log(error)
// //     }
// //     console.log('completed writing')
// // })
// // console.log('ended')

// // fs.readFileSync('student.txt', 'we are learning js ')
// // const data = fs.readFileSync('a.txt', 'utf-8')
// // const o = data.split('\n')
// // if(fs.existsSync('a.txt')){
// //     c
// // }
// let fs = require('fs')

// // fs.appendFileSync('a.txt', '\njs again')
// // const data = fs.readFileSync('students.txt', 'utf8')
// // const o = data.split('\n')

// if(fs.existsSync('a.txt')) {

//   fs.unlinkSync('a.txt')
// }
// else {
//   console.log('no such file exists')
// }

const http = require('http')

const server = http.createServer((req, res) => {
    res.end('ok')
})

server.listen(4000, () => {
    console.log('server started...')
})
console.log('hi ')