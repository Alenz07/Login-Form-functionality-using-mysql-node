const sequelize = require("../utils/database")
const{DataTypes} = require("sequelize")
const user = sequelize.define("user",{
    email:{
        primaryKey: true,
        type: DataTypes.STRING
    },
    password:{
        type:DataTypes.STRING
    }
})
module.exports = user