const userEnums = require('./userEnums');

let users = [];

const getUsers = () => {
    return users;
}

const createUserId = () => {
    if (users.length === 0) {
        return 1;
    }

    const maxId = users.reduce((max, user) => {
        return user.id > max ? user.id : max;
    }, 0);

    return maxId + 1;     
}

const addUser = (email, name) => {
    if (email === "" || email.length < 5 || !email.includes('.') || email.indexOf('@') <= 0 || email.lastIndexOf('@') === email.length - 1)
    {

            return userEnums.USER_VALIDATE_CODE.BAD_EMAIL;
    }

    if(name === "") {
        return userEnums.USER_VALIDATE_CODE.EMPTY_NAME;
    }
    
    const user = {
        id: createUserId(),
        name: name,
        email: email
    }

    users.push(user);

    return userEnums.USER_VALIDATE_CODE.SUCCESS;
}

const deleteUser = (idToDelete) => {
    if(!users.find(user => user.id === idToDelete)) {
        return userEnums.USER_DELETE_CODE.NOT_FOUND;
    }

    users = users.filter(users => users.id !== idToDelete)

    return userEnums.USER_DELETE_CODE.DELETED;
}

module.exports = {
    getUsers,
    addUser,
    deleteUser
}