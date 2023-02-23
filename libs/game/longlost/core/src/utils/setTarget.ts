import invariant from 'ts-invariant';
import { ILonglostEntity } from '../api/ILonglostEntity';
import { getPositionNearTarget } from './getPositionNearTarget';
import { getTravelTime } from './getTravelTime';

export const setTarget = (entity: ILonglostEntity, target: ILonglostEntity, currentTime: number) => {
  invariant(!isNaN(currentTime), 'Cannot set target. currentTime is NaN.');

  // Snapshot entity origin.
  entity.origin = {
    x: entity.position.x,
    y: entity.position.y,
    r: entity.rotation,
  };

  // Get position near target.
  entity.target = getPositionNearTarget(entity, target);

  // Set task time.
  entity.task.start = currentTime;
  entity.task.time = getTravelTime(entity, entity.target);
};
