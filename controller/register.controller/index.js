
const userRepo = require("../../repo/userrepo")

const registerUser = async(req , res) => {

    try {

        const { } = req.user;

        const registerUser = await userRepo.registerUser()

    }catch(e){

    }
}

module.exports = { registerUser }