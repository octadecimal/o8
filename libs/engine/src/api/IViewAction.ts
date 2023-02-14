import { IEntity } from '@o8/core';

export interface IViewAction<TEntity extends IEntity = any> {
  state: TEntity;
  view: TEntity;
}
