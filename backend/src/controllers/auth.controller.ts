// import { Request, Response } from "express";
import { loginUser, registerUser } from "../services/auth.service.js";
// import { registerUser, loginUser } from "../services/auth.service";

export const register = async (req: any, res: any) => {
  try {
    const { name, email, password } = req.body;

    const userId = await registerUser(name, email, password);

    res.status(201).json({
      success: true,
      userId,
    });
  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const login = async (req: any, res: any) => {
  try {
    const { email, password } = req.body;

    const result = await loginUser(email, password);

    res.json(result);
  } catch (err: any) {
    res.status(401).json({
      success: false,
      message: err.message,
    });
  }
};
