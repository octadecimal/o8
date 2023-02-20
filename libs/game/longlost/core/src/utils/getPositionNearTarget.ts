import { angleBetween } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';

export const getPositionNearTarget = (source: ILonglostEntity, target: ILonglostEntity) => {
  const angleDisplacement = Math.random() * 2 - 1;
  const angle = angleBetween(source.position, target.position) + angleDisplacement;

  return {
    entity: target.id,
    x: target.position.x - (target.size + 10) * Math.cos(angle),
    y: target.position.y - (target.size + 10) * Math.sin(angle),
  };
};
