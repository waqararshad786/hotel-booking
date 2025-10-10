import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/hotel`);
        console.log("MongoDB connected");
    } catch (error) {
        console.log(error.message)
    }
}

export default connectDb;