import { generateToken } from "../data/tokentest.js";

export const loginService = async (email, password) => {
  const validEmail = process.env.AUTH_EMAIL || "test@gmail.com";
  const validPassword = process.env.AUTH_PASSWORD || "123456";

  const isValid =
    email === validEmail &&
    password === validPassword;

  if (!isValid) return null; 

  const user = {
    id: "123", 
    email,
  };

  const token = generateToken(user);

  return {
    user,
    token,
  };
};
