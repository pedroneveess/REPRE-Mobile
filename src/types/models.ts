export type Role = 'student' | 'representative';
export type Priority = 'Baixa' | 'Média' | 'Alta';
export type Task = {
  id: string;
  title: string;
  subject: string;
  description: string;
  due: string;
  priority: Priority;
  completed: boolean;
  overdue: boolean;
};
export type User = {
  name: string;
  email: string;
  birthday: string;
  role: Role;
};
export type Member = { id: string; name: string; email: string; role: Role };
export type Notice = {
  id: string;
  author: string;
  initials: string;
  date: string;
  title: string;
  message: string;
  audience: string;
};
export type SchoolEvent = {
  id: string;
  title: string;
  type: string;
  description: string;
  start: string;
  end: string;
};
export type Organization = { id: string; name: string; description: string };
