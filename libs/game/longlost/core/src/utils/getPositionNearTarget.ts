import { angleBetween } from '@o8/core';
import invariant from 'ts-invariant';
import { ILonglostEntity } from '../api/ILonglostEntity';

export const getPositionNearTarget = (source: ILonglostEntity, target: ILonglostEntity) => {
  const angleDisplacement = Math.random() * 2 - 1;
  const angle = angleBetween(source.position, target.position) + angleDisplacement;

  invariant(target.size, `Cannot get position near target. Target has no size.\n${JSON.stringify({ source, target }, null, 2)}`);

  return {
    entity: target.id,
    x: target.position.x - (target.size + 10) * Math.cos(angle),
    y: target.position.y - (target.size + 10) * Math.sin(angle),
  };
};
