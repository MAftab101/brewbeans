import mongoose from "mongoose";
const connectDB = async () => {
  await mongoose.connect(process.env.DATABASE_URL);
  console.log(
    `DataBase Successfully connected on HOST:${mongoose.connection.host.yellow}`,
  );
};
export default connectDB;
