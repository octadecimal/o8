import { IEntityViewDefinition } from '@o8/engine';
import { ILonglostEntity } from '@o8/game/longlost/core';
import { LonglostEntityView } from './LonglostEntityView';

type Entity = ILonglostEntity;

export const LonglostSystemViewDefinition = (): IEntityViewDefinition<Entity> => {
  return {
    type: 'system',
    view: LonglostSystemView,
  };
};

export class LonglostSystemView extends LonglostEntityView<Entity> {
  public update(time: number): void {
    //
  }
}
