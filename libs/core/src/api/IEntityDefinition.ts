import { StateMachine } from 'xstate';
import { EntityId } from './EntityId';
import { IEntity } from './IEntity';
import { EntityStateAction } from './IEntityStateActions';

export interface IEntityDefinition<TEntity extends IEntity = any, TMachine extends StateMachine<any, any, any> = any> {
  type: EntityId;
  createStateMachine: () => TMachine;
  initialState: string;
  stateActions: Record<string, EntityStateAction<TEntity>>;
}
