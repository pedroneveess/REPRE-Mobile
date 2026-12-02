import type { Task } from '../types/models';
export const tasks: Task[] = [
  {
    id: 'project',
    title: 'Entrega do projeto',
    subject: 'Português',
    description: 'Entregar a versão final do projeto no caderno.',
    due: '14/10/2026 16:00',
    priority: 'Alta',
    completed: false,
    overdue: true,
  },
  {
    id: 'exercises',
    title: 'Lista de exercícios 4',
    subject: 'Matemática',
    description:
      'Resolver os exercícios 1 a 12 do capítulo 4 e entregar no caderno.',
    due: '22/10/2026 16:00',
    priority: 'Alta',
    completed: false,
    overdue: false,
  },
  {
    id: 'report',
    title: 'Relatório do laboratório',
    subject: 'Física',
    description: 'Organizar os resultados e as conclusões da experiência.',
    due: '23/10/2026 10:00',
    priority: 'Média',
    completed: false,
    overdue: false,
  },
  {
    id: 'review',
    title: 'Questionário de revisão',
    subject: 'Química',
    description: 'Responder às perguntas de revisão.',
    due: '14/10/2026 10:00',
    priority: 'Baixa',
    completed: true,
    overdue: false,
  },
];
