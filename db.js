const mysql = require('mysql2');
const db = mysql.createConnection({
    host: "localhost",
    user: 'root',
    password: '',
    database: 'school_management'
});

db.connect((err)=>{
    if(err){
        console.error('error', err);
    } else {
        console.log("connected on db ")
    }
});

module.exports = db; 