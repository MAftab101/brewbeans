import bcrypt from "bcrypt";
import { User } from "../models/userModel.js";
const userRegisterController = async (req, res) => {
  const { name, email, number, password } = req.body;
  if (!name || !email || !number || !password) {
    return res.status(400).json({
      success: false,
      message: "Please Fill All Feilds",
    });
  }
  //Password Hashing
  const hashedPassword = await bcrypt.hash(password, 10);
  //User Created and Sent to the DataBase
  const createdUser = await User.create({
    name,
    email,
    number,
    password: hashedPassword,
  });
  res.send(createdUser); //Backend Frontend ko Response bhjT HA
};
export default userRegisterController;
