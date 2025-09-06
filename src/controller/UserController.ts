import { Request, Response } from 'express';
import { createUser, findUserByEmail, login } from '../service/UserService';

export const registerUser = async (req: Request, res: Response) => {
  const { username, email, password, phone } = req.body;
  const existing = await findUserByEmail(email);
  if(existing){
    return res.status(409).json({ message: 'Ya existe el usuario' });
  }

  const user = await createUser({ username, email, password, phone});
  res.status(201).json(user);
};

export const loginUser = async (req: Request, res: Response) =>{
  const { username, password} = req.body;
  
  try {
    const user = await login(username, password);
    res.status(200).json({ message: 'Login exitoso', user });
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }

}
