import type { ComponentProps } from 'react';
import type { Feather } from '@expo/vector-icons';
export type UtilityState = {
  title: string;
  description: string;
  icon: ComponentProps<typeof Feather>['name'];
  code?: string;
  danger?: boolean;
  action: string;
  secondary?: string;
};
export const utilityStates: Record<string, UtilityState> = {
  'not-found': {
    code: '404',
    title: 'Página não encontrada',
    description: 'O endereço que você abriu não existe ou foi movido.',
    icon: 'search',
    action: 'Ir para o início',
    secondary: 'Voltar',
  },
  error: {
    code: '500',
    title: 'Algo deu errado',
    description:
      'Não foi possível concluir o que você pediu. Tente de novo em instantes.',
    icon: 'alert-triangle',
    danger: true,
    action: 'Tentar de novo',
    secondary: 'Ir para o início',
  },
  offline: {
    title: 'Você está sem conexão',
    description:
      'Confira a sua internet e tente de novo. O que você estava fazendo não foi perdido.',
    icon: 'wifi-off',
    danger: true,
    action: 'Tentar de novo',
  },
  forbidden: {
    code: '403',
    title: 'Você não tem acesso',
    description:
      'Somente o representante da turma pode criar tarefas. Fale com ele se precisar de ajuda.',
    icon: 'lock',
    action: 'Voltar às tarefas',
  },
  'session-expired': {
    title: 'Sua sessão expirou',
    description:
      'Por segurança, você foi desconectado. Entre de novo para continuar.',
    icon: 'clock',
    action: 'Entrar',
  },
  maintenance: {
    title: 'Estamos em manutenção',
    description: 'O REPRE volta em alguns minutos. Obrigado pela paciência.',
    icon: 'tool',
    action: 'Tentar de novo',
  },
  'link-sent': {
    title: 'Confira o seu e-mail',
    description: 'Enviamos um link para redefinir a senha para ana@email.com.',
    icon: 'mail',
    action: 'Voltar ao login',
    secondary: 'Reenviar link',
  },
};
