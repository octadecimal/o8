import invariant from 'ts-invariant';
import { ILonglostEntity } from '../api/ILonglostEntity';

export const hasFreeCapacity = (entity: ILonglostEntity): boolean => {
  let used = 0;

  invariant(entity.storage, `Cannot check if entity has free capacity. Entity has no storage: ${String(entity.id)}`);
  invariant(entity.capacity, `Cannot check if entity has free capacity. Entity has no storage: ${String(entity.id)}`);

  for (const key of Object.keys(entity.storage)) {
    used += entity.storage[key];
  }

  return used < entity.capacity;
};
