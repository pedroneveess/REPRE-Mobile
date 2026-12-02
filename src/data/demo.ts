import { initialUser } from './users';
import { tasks } from './tasks';
import { notices } from './notices';
import { events } from './events';
import type { Task, Notice, SchoolEvent } from '../types/models';

export const demo = {
  user: { ...initialUser },
  signedIn: false,
  joined: false,
  tasks: tasks.map((task) => ({ ...task })),
  notices: notices.map((notice) => ({ ...notice })),
  events: events.map((event) => ({ ...event })),
};

export function saveTasks(value: Task[]) {
  demo.tasks = value;
}
export function saveNotices(value: Notice[]) {
  demo.notices = value;
}
export function saveEvents(value: SchoolEvent[]) {
  demo.events = value;
}
