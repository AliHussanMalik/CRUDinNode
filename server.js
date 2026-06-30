require('dotenv').config();
console.log(process.env.PORT)
// console.log(require)
const app = require('./src/app');
const PORT = process.env.PORT ;
const MyName = process.env.NAME ;

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
    console.log(`My name from  is ${MyName}`)
})