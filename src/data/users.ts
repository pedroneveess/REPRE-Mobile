import type { Member, User } from '../types/models';
export const initialUser: User = {
  name: 'Ana Souza',
  email: 'ana@email.com',
  birthday: '',
  role: 'student',
};
export const members: Member[] = [
  { id: 'ana', name: 'Ana', email: 'ana@email.com', role: 'representative' },
  { id: 'bruno', name: 'Bruno', email: 'bruno@email.com', role: 'student' },
  { id: 'carla', name: 'Carla', email: 'carla@email.com', role: 'student' },
  { id: 'diego', name: 'Diego', email: 'diego@email.com', role: 'student' },
];
