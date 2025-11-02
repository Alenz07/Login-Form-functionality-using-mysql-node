const user = require("../models/users")
const users = require("../models/users")

postData=async(req,res)=>{
    try {
        const {email,password} = req.body
        const user = await users.findOne({ where:{email:email}
        })
        if (!user) {
            return res.status(400).json("User not found")
        }
        
       
        if (user.password !== password) {
            return res.status(400).json("Wrong password")
        }
        res.status(400).json("Login successful")
    } catch (error) {

       res.status(400).json(error)
    }
}

module.exports  = postData