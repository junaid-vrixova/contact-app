import mongoose from "mongoose";

const usersSchema = mongoose.Schema({
   
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: Number,
        default: 1
    }

})

const tbl_users = mongoose.model("users", usersSchema)
export default tbl_users