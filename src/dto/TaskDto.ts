import { IsInt, IsOptional, IsString } from "class-validator";

export class CreateTaskDto{
    @IsString()
    title!: string;  
    
    @IsString()
    content!: string;

    @IsString()
    category!: string;

    @IsString()
    priority!: string;
}

export class UpdateTaskDto {
  @IsInt()
  id!: number;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  priority?: string;
}

export class DeleteTaskDto {
  @IsInt()
  id!: number;
}