import invariant from 'ts-invariant';
import { ILonglostEntity } from '../api/ILonglostEntity';

export const isActionCharged = (entity: ILonglostEntity, currentTime: number): boolean => {
  invariant(entity.action, `Cannot test if action is charged. Entity has no action: ${String(entity.id)}`);

  return currentTime >= entity.action.start + entity.action.duration;
};
