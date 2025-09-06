"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const UserService_1 = require("../service/UserService");
const registerUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { username, email, password, phone } = req.body;
    const existing = yield (0, UserService_1.findUserByEmail)(email);
    if (existing) {
        return res.status(409).json({ message: 'Ya existe el usuario' });
    }
    const user = yield (0, UserService_1.createUser)({ username, email, password, phone });
    res.status(201).json(user);
});
exports.registerUser = registerUser;
const loginUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { username, password } = req.body;
    try {
        const user = yield (0, UserService_1.login)(username, password);
        res.status(200).json({ message: 'Login exitoso', user });
    }
    catch (error) {
        res.status(401).json({ message: error.message });
    }
});
exports.loginUser = loginUser;
