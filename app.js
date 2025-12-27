const express = require('express');
const userEnums = require('./users/userEnums');
const users = require('./users/users.js');

require('dotenv').config();
const cors = require('cors');

const server = express();
server.use(cors());
server.use(express.json());

const port = process.env.PORT;

server.post('/add', (req, res) => {
    console.log(req.body)
    const email = req.body.email;
    const name = req.body.name;
    if (!email || !name) {
        return res.status(400).json({ returnCode: userEnums.USER_VALIDATE_CODE.MISSED_PARAMETERS});
    }

    const result = users.addUser(email, name);
    
    return res.status(result == userEnums.USER_VALIDATE_CODE.SUCCESS ? 200 : 400).
                     json({ returnCode: result});
});

server.get('/users', (req, res) => {
    res.json(users.getUsers());
});

server.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(id)

    if (isNaN(id)) {
        return res.status(400).json({ returnCode: userEnums.USER_DELETE_CODE.MISSED_PARAMETERS });
    }

    result = users.deleteUser(id)
    console.log(result)

switch (result) {
        case userEnums.USER_DELETE_CODE.DELETED:
            return res.status(200).json({ returnCode: result });

        case userEnums.USER_DELETE_CODE.NOT_FOUND:
            return res.status(404).json({ returnCode: result });

        default:
            return res.status(400).json({ returnCode: result });
    }
  }
)

server.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

