import { ILonglostEntity } from '../api/ILonglostEntity';
import { getUsedCapacity } from './getUsedCapacity';

export const hasFreeCapacity = (entity: ILonglostEntity): boolean => {
  let used = getUsedCapacity(entity);
  return used < entity.capacity;
};
