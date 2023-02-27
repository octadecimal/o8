import { cloneDeep } from 'lodash';
import invariant from 'ts-invariant';
import { Signal } from 'type-signals';
import { IEntity } from '../api/IEntity';
import { distanceBetween } from '../math/distance';
import { SeedRandom } from '../math/SeedRandom';
import { Runtime } from './Runtime';

export class Room {
  public readonly onEntityCreated: Signal<(entity: IEntity) => void> = new Signal();
  public readonly onEntityUpdated: Signal<(entity: IEntity) => void> = new Signal();
  public readonly onEntityDeleted: Signal<(id: string) => void> = new Signal();

  public readonly rng: SeedRandom;

  public readonly id: string;
  public readonly entities: Map<string, IEntity> = new Map();

  private _runtime: Runtime;
  private _invalidatedEntities: IEntity[] = [];

  /**
   * Constructor.
   * @param id Room id.
   * @param runtime Runtime.
   */
  public constructor(id: string, runtime: Runtime) {
    this.id = id;
    this._runtime = runtime;
    this.rng = new SeedRandom(id);
  }

  /**
   * Destructor.
   */
  public destroy() {}

  /**
   * Gets a reference to a concrete entity instance, throwing if none is found.
   * @param entityId  Entity definition tye.
   */
  public getEntity<TEntity extends IEntity = IEntity>(entityId: string): TEntity {
    const entity = this.entities.get(entityId);
    invariant(entity, `Entity not found: ${entityId.toString()}`);
    return entity as TEntity;
  }

  /**
   * Gets a reference to a concrete entity instance, throwing if none is found.
   * @param id  Entity definition tye.
   */
  public getEntityMaybe<TEntity extends IEntity = IEntity>(id: string | undefined): TEntity | undefined {
    if (id === undefined) {
      return undefined;
    }
    const entity = this.entities.get(id);
    return entity as TEntity;
  }

  public getEntityWhere<TEntity extends IEntity = IEntity>(predicate: (e: Partial<TEntity>) => boolean): TEntity[] {
    const out: TEntity[] = [];
    for (const entity of this.entities.values()) {
      if (predicate(entity as TEntity)) {
        out.push(entity as TEntity);
      }
    }
    return out;
  }

  /**
   * Creates an entity by type.
   * @param type Entity definition type to be create entity from.
   * @param initialState Initial state of entity, useful for re-loading an entity.
   */
  public createEntity<T extends IEntity = IEntity>(type: PropertyKey, initialState?: Partial<T>): T {
    // Get entity definition.
    const definition = this._runtime.getEntityDefinition(type);

    // Generate entity id.
    const id = this._runtime.createEntityId();

    // Create entity.
    const entity: IEntity = {
      id,
      type,
      position: definition.defaults.position ?? { x: 0, y: 0 },
      rotation: definition.defaults.rotation ?? 0,
      state: cloneDeep(definition.initialState),
      ...cloneDeep(definition.defaults),
      ...cloneDeep(initialState),
    };

    // Save entity.
    this.entities.set(id, entity);

    // Notify.
    this.onEntityCreated.dispatch(entity);

    return entity as T;
  }

  /**
   * Invalidates an entity, marking it as requiring an update to be sent.
   * @param entity
   */
  public invalidateEntity(entity: IEntity) {
    this._invalidatedEntities.push(entity);
  }

  /**
   * Deletes an entity by id.
   * @param id
   */
  public deleteEntity(id: string) {
    if (this.entities.has(id)) {
      this.entities.delete(id);
      this.onEntityDeleted.dispatch(id);
    } else {
      console.warn(this.entities.has(id), `Cannot destroy entity. Entity not found: ${String(id)}`);
    }
  }

  /**
   * Gets the nearest entity by type.
   * @param origin Origin entity.
   * @param type Entity type to search for.
   * @returns Nearest entity of matching type, or undefined if none found.
   */
  public getNearestEntity<TEntity extends IEntity = IEntity>(origin: TEntity, type: string, predicate?: (e: TEntity) => boolean): TEntity | undefined {
    let nearestEntity: TEntity | undefined = undefined;
    let nearestDistance = Number.POSITIVE_INFINITY;

    for (const entity of this.entities.values()) {
      if (entity.type === type) {
        const distance = distanceBetween(origin.position, entity.position);

        if (distance < nearestDistance) {
          if (predicate === undefined || predicate?.(entity as TEntity) === true) {
            nearestEntity = entity as TEntity;
            nearestDistance = distance;
          }
        }
      }
    }

    return nearestEntity;
  }

  /**
   * Update tick.
   */
  public update(deltaTime: number) {
    // Update all entities.
    for (const entity of this.entities.values()) {
      const definition = this._runtime.getEntityDefinition(entity.type);

      // Call entity state action.
      definition.actions[entity.state]({
        entity,
        room: this,
        runtime: this._runtime,
        deltaTime,
        currentTime: this._runtime.time ?? 0,
        send: (event: PropertyKey) => {
          this._runtime.sendEvent(this.id, entity.id, event);
        },
      });
    }

    // Update invalidated entities.
    for (const entity of this._invalidatedEntities) {
      this.onEntityUpdated.dispatch(entity);
    }

    // Clear invalidated entities.
    this._invalidatedEntities = [];
  }
}
