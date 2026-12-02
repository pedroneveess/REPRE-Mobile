import type { Notice } from '../types/models';
export const notices: Notice[] = [
  {
    id: 'exams',
    author: 'Representante',
    initials: 'RE',
    date: '14/10',
    title: 'Calendário de provas atualizado',
    message: 'As datas da próxima semana foram revisadas.',
    audience: 'Turma',
  },
  {
    id: 'registration',
    author: 'Grêmio',
    initials: 'GR',
    date: '13/10',
    title: 'Inscrições abertas',
    message: 'Participe das ações do mês.',
    audience: 'Grêmio',
  },
  {
    id: 'training',
    author: 'Atlética',
    initials: 'AT',
    date: '12/10',
    title: 'Treino aberto',
    message: 'Treino de sexta aberto a todos.',
    audience: 'Atlética',
  },
  {
    id: 'meeting',
    author: 'Grêmio',
    initials: 'GR',
    date: '08/10',
    title: 'Reunião geral',
    message: 'Encontro aberto a todos na quinta.',
    audience: 'Grêmio',
  },
];
