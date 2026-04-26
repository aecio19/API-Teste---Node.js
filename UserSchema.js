import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: [6, 'A senha deve conter no mínimo 6 caracteres']
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
})

export default mongoose.model('User', userSchema)