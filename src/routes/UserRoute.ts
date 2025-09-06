import { Router } from 'express';
import { registerUser, loginUser } from '../controller/UserController';
import { validateDto } from '../middleware/ValidateDtoUser';
import { CreateUserDto, LoginUserDto } from '../dto/UserDto';

const router = Router();

router.post('/register', validateDto(CreateUserDto), registerUser);

router.post('/login', validateDto(LoginUserDto), loginUser);

export default router;
