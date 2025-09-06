import { Request, Response } from 'express';
import { TaskService } from '../service/TaskService';

export class TaskController {
  static async createTask(req: Request, res: Response) {
    try {
      const { title, content, category, priority, userId } = req.body;

      if (!userId) return res.status(400).json({ message: 'userId es obligatorio' });

      const note = await TaskService.createTask({ title, content, category, priority, userId });
      return res.status(201).json(note);
    } catch (error) {
      console.error('Error al crear nota:', error);
      return res.status(500).json({ message: 'Error interno al crear la nota' });
    }
  }

  static async getUserTask(req: Request, res: Response) {
    try {
      const { userId } = req.body;

      if (!userId) return res.status(400).json({ message: 'userId es obligatorio' });

      const notes = await TaskService.getTaskByUser(userId);
      return res.status(200).json(notes);
    } catch (error) {
      console.error('Error al obtener notas:', error);
      return res.status(500).json({ message: 'Error interno al obtener notas' });
    }
  }

  static async updateTask(req: Request, res: Response) {
    try {
      const { id, title, content, category, priority, userId } = req.body;

      if (!id) return res.status(400).json({ message: 'id de la nota es obligatorio' });
      if (!userId) return res.status(400).json({ message: 'userId es obligatorio' });

      const data = { title, content, category, priority };

      const result = await TaskService.updateTaskById(id, userId, data);

      if (result.count === 0) {
        return res.status(404).json({ message: 'Nota no encontrada o no tienes permiso' });
      }

      return res.json({ message: 'Nota actualizada correctamente' });
    } catch (error) {
      console.error('Error al actualizar nota:', error);
      return res.status(500).json({ message: 'Error interno al actualizar la nota' });
    }
  }

  static async deleteTask(req: Request, res: Response) {
    try {
      const { id, userId } = req.body;

      if (!id) return res.status(400).json({ message: 'id de la nota es obligatorio' });
      if (!userId) return res.status(400).json({ message: 'userId es obligatorio' });

      const result = await TaskService.deleteTaskById(id, userId);

      if (result.count === 0) {
        return res.status(404).json({ message: 'Nota no encontrada o no tienes permiso' });
      }

      return res.json({ message: 'Nota eliminada correctamente' });
    } catch (error) {
      console.error('Error al eliminar nota:', error);
      return res.status(500).json({ message: 'Error interno al eliminar la nota' });
    }
  }
}
