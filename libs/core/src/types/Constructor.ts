/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Utility type which wraps a class constructor.
 */
export type Constructor<T = any> = { new (...args: any[]): T };
