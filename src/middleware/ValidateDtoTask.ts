import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { Request, Response, NextFunction, RequestHandler } from 'express';
import { CreateTaskDto, DeleteTaskDto, UpdateTaskDto } from '../dto/TaskDto';

export function validateNoteDto(dtoClass: any) {
  return async (req: Request, res: Response, next: NextFunction) =>{
    const dtoObject = plainToInstance(CreateTaskDto, req.body);
    const errors = await validate(dtoObject);

    if (errors.length > 0) {
      const errorMessages = errors.map(error => error.constraints);
      return res.status(400).json(errorMessages);
    }

    req.body = dtoObject;
    next();    
  };
}

export function validateUpdateNoteDto(dtoClass: any): RequestHandler {
  return async (req: Request, res: Response, next: NextFunction) => {
    const dtoObject = plainToInstance(UpdateTaskDto, req.body);
    const errors = await validate(dtoObject);

    if (errors.length > 0) {
      const errorMessages = errors.map(err => err.constraints);
      return res.status(400).json(errorMessages);
    }

    req.body = dtoObject;
    next();
  };
}

export function validateDeleteNoteDto(dataClass: any): RequestHandler {
  return async (req, res, next) => {
    const dtoObject = plainToInstance(DeleteTaskDto, req.body);
    const errors = await validate(dtoObject);
    if (errors.length > 0) {
      const errorMessages = errors.map(err => err.constraints);
      return res.status(400).json(errorMessages);
    }
    req.body = dtoObject;
    next();
  };
}
