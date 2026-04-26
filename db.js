import mongoose from 'mongoose'

async function connectDatabase() {
    await mongoose.connect('mongodb://127.0.0.1:27017/api-login')
}

export default connectDatabase