module.exports = (sequelize, DataTypes) => {
    const Passenger = sequelize.define ('Passenger', {
        passenger_id:{
            type: Number,
            required: true,
            unique: true
        },
        full_name:{
            type: String,
            required:true
        },
        email:{
            type: String,
            required: true,
            unique:true
        },
        phone:{
            type: Number,
            required:true
        }
    })
return Passenger;
};