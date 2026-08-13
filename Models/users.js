const mongose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongose.Schema({
    name: {
        type: String,
        required: true, 
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    gender: {
        type: String,
        required: true,
        enum: ['male', 'female', 'other'],
        default: 'male',
    },
    phone: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['superadmin', 'storekeeper', 'salesperson'],
        default: 'salesperson',
    }
   },
   {timestamps: true} // Date created & updated 
 
);

const User = mongose.model('User', userSchema);

module.exports = User; // export the model to be used in other files
