import type { SchoolEvent } from '../types/models';
export const events: SchoolEvent[] = [
  {
    id: 'exam',
    title: 'Prova de matemática',
    type: 'Prova',
    description: 'Conteúdo do capítulo 4.',
    start: '22/10/2026 16:01',
    end: '22/10/2026 17:00',
  },
  {
    id: 'meeting',
    title: 'Reunião da turma',
    type: 'Reunião',
    description: 'Encontro dos alunos com o representante.',
    start: '23/10/2026 16:01',
    end: '23/10/2026 17:00',
  },
  {
    id: 'class',
    title: 'Reposição de aula',
    type: 'Aula',
    description: 'Reposição no horário da tarde.',
    start: '31/10/2026 15:58',
    end: '31/10/2026 17:00',
  },
];
