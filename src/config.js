const mongoose = require('mongoose');
const connect=mongoose.connect('mongodb://localhost:27017/Login-tut');

//check connection
connect.then(()=>{
    console.log("Connected to the database successfully");
}).catch(()=>{
    console.log("Error connecting to the database: ");
});

const LoginSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,},
    password: {
        type: String,
        required: true,
    }
});
//create a model
const collection = mongoose.model('users', LoginSchema);

module.exports = collection;