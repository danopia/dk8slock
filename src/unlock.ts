import { K8sLeaser } from "./lease/mod.ts";
import type { LockOptions } from "./options.ts";

/**
 * Deletes a Lease of the given name.
 */
export async function unlock(name: string, options?: LockOptions) {
  try {
    await using leaser = new K8sLeaser(options?.namespace);
    await leaser.deleteLease({ name, abortSignal: options?.abortSignal });
  } catch (e) {
    if (e instanceof Error && e.message.includes("404")) {
      return;
    }
    throw e;
  }
}
