import { Request, Response } from "express";
import { User } from "../models/User.js";

export const createUser = async (req: Request, res: Response) => {
  try {
    const nuevoUsuario = new User(req.body);
    const saved = await nuevoUsuario.save();
    res.status(201).json(saved);
  } catch (error: any) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

export const getUsers = async (_req: Request, res: Response) => {
  try {
    const usuarios = await User.find();
    res.json(usuarios);
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
