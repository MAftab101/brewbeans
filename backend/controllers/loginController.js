import loginService from "../services/loginService.js";

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter email and password.",
      });
    }

    const result = await loginService(email, password);

    return res.status(200).json({
      success: true,
      message: "Login successful!",

      // Frontend expects response.data.token
      token: result.accessToken,

      refreshToken: result.refreshToken,
      user: result.user,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

export default loginController;
