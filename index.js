const {faker} = require("@faker-js/faker");
const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "delta_app",
    password: "Ansh#2022",
});

let q = "INSERT INTO user (id, username, email, password) VALUES ?";
let users = [
    ["123", "123_user", "user123@gmail.com", "123user"],
    ["123b", "123b_user", "user123b@gmail.com", "123buser"],
    ["123c", "123c_user", "user123c@gmail.com", "123cuser"]
];
try{
    connection.query(q, [users], (err, result) =>{
        if(err) throw err;
        console.log(result);
    });
}catch(err){
    console.log("Error : ", err);
}

const geteRandomUser = () => {
    return {
        id: faker.string.uuid(),
        username: faker.internet.username(),
        email: faker.internet.email(),
        password: faker.internet.password(),
    };
};