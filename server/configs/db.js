import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/hotel-booking`);
        console.log("MongoDB connected");
    } catch (error) {
        console.log(error.message)
    }
}

export default connectDb;