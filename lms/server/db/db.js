import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connections = await mongoose.connect(process.env.MONGO_URI);
    console.log(
      "MongoDB Connected",
      mongoose.connection.host,
      mongoose.connection.name
    );
  } catch (error) {
    console.log("error occured in db", error);
  }
};
export default connectDB;
