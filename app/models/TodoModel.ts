interface TodoModel {
  id: string;
  category?: string;
  title: string;
  dueDate: Date;
  progress: number;
  description?: string;
  subTasks?: SubTask[];
}
