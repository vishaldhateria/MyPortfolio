import * as migration_20260605_211913 from './20260605_211913';

export const migrations = [
  {
    up: migration_20260605_211913.up,
    down: migration_20260605_211913.down,
    name: '20260605_211913'
  },
];
