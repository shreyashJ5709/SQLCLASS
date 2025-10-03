const {faker} = require("@faker-js/faker");

const geteRandomUser = () => {
    return {
        id: faker.string.uuid(),
        username: faker.internet.username(),
        email: faker.internet.email(),
        password: faker.internet.password(),
    };
};

console.log(geteRandomUser());