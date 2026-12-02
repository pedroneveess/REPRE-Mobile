import { initialUser } from './users';
import { tasks } from './tasks';
import { notices } from './notices';
import { events } from './events';

export const demo = {
  user: { ...initialUser },
  signedIn: false,
  joined: false,
  tasks: tasks.map((task) => ({ ...task })),
  notices: notices.map((notice) => ({ ...notice })),
  events: events.map((event) => ({ ...event })),
};
