import { definePlugin } from 'millennium';
import { install } from './ui';

export default definePlugin(() => {
  const cleanup = install();
  return {
    title: 'Steam Update All',
    icon: <span aria-hidden="true">⇩</span>,
    content: <span>Steam Update All</span>,
    onDismount: cleanup,
  };
});
