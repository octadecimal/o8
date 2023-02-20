import { lerp } from '@o8/core';
import { clamp } from 'lodash';
import { ILonglostEntity } from '../api/ILonglostEntity';

export const stepTowards = (entity: ILonglostEntity, currentTime: number) => {
  const progress = clamp((currentTime - entity.task.start) / entity.task.time, 0, 1);

  entity.position.x = lerp(entity.origin.x, entity.target.x, progress);
  entity.position.y = lerp(entity.origin.y, entity.target.y, progress);

  return progress;
};
