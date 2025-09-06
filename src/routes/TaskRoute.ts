import { Router } from 'express';
import { TaskController } from '../controller/TaskController';
import { validateNoteDto, validateDeleteNoteDto } from '../middleware/ValidateDtoTask';
import { CreateTaskDto, UpdateTaskDto, DeleteTaskDto } from '../dto/TaskDto';

const router = Router();

router.post('/createTask', validateNoteDto(CreateTaskDto), TaskController.createTask);

router.post('/myTasks', TaskController.getUserTask);

router.put('/updateTask', validateNoteDto(UpdateTaskDto), TaskController.updateTask)

router.delete('/deleteTask', validateDeleteNoteDto(DeleteTaskDto), TaskController.deleteTask)

export default router;
