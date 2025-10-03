const {faker} = require("@faker-js/faker");
const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "delta_app",
    password: "Ansh#2022",
});

const geteRandomUser = () => {
    return {
        id: faker.string.uuid(),
        username: faker.internet.username(),
        email: faker.internet.email(),
        password: faker.internet.password(),
    };
};

let q = "INSERT INTO user (id, username, email, password) VALUES ?";
let data = [];
for(let i=1; i<=100; i++){
    let user = geteRandomUser();
    data.push([user.id, user.username, user.email, user.password]);
}

try{
    connection.query(q, [data], (err, result) =>{
        if(err) throw err;
        console.log(result);
    });
}catch(err){
    console.log("Error : ", err);
}

connection.end();