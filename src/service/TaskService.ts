import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class TaskService {
  static async createTask(data: {
    title: string;
    content: string;
    category: string;
    priority: string;
    userId: number;
  }) {
    return await prisma.task.create({
      data: {
        title: data.title,
        content: data.content,
        category: data.category,
        priority: data.priority,
        userId: data.userId,
      },
    });
  }

  static async getTaskByUser(userId: number) {
    return await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async updateTaskById(
    id: number,
    userId: number,
    data: {
      title?: string;
      content?: string;
      category?: string;
      priority?: string;
    }
  ) {
    return await prisma.task.updateMany({
      where: { id, userId },
      data,
    });
  }

  static async deleteTaskById(id: number, userId: number) {
    return await prisma.task.deleteMany({
      where: { id, userId },
    });
  }
}
