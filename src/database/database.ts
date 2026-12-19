import { open } from '@op-engineering/op-sqlite';

export const db = open({
  name: 'works_without_signal.sqlite',
});