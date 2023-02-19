import invariant from 'ts-invariant';
import { ILonglostEntity } from '../api/ILonglostEntity';

export const transferEntireStorage = (source: ILonglostEntity, destination: ILonglostEntity) => {
  invariant(source.storage, `Cannot transfer storage. Source has no storage: $${String(source.id)}`);

  destination.storage ??= {};

  for (const key of Object.keys(source.storage)) {
    // Add to destination.
    destination.storage[key] ??= 0;
    destination.storage[key] += source.storage[key];

    // Remove from source.
    source.storage[key] = 0;
  }

  console.log(source.id, source.storage, destination.id, destination.storage);
};

export const transferStorage = (source: ILonglostEntity, destination: ILonglostEntity, transfer: Record<string, number>) => {
  invariant(source.storage, `Cannot transfer storage. Source has no storage: $${String(source.id)}`);

  destination.storage ??= {};

  const keys = transfer ? Object.keys(transfer) : Object.keys(source);

  for (const key of keys) {
    // Get the maximum amount of transferable storage.
    const transferAmount = Math.min(transfer[key], source.storage[key]);

    // Add to destination.
    destination.storage[key] ??= 0;
    destination.storage[key] += transferAmount;

    // Remove from source.
    source.storage[key] -= transferAmount;

    console.log(source.id, source.storage, destination.id, destination.storage);
  }
};
