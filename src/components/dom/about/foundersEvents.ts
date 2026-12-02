export type FounderId = "nishanth" | "sathvik";

export type FounderActionCommand =
  | { type: "wave"; founder: FounderId }
  | { type: "handshake" };

type Listener = (cmd: FounderActionCommand) => void;

const listeners = new Set<Listener>();

/** Normalized cursor position relative to #the-founders (-1..1 on X and Y). */
export const founderPointer = { x: 0, y: 0 };

export function subscribeFounderCommand(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function emitFounderCommand(cmd: FounderActionCommand): void {
  for (const listener of listeners) {
    listener(cmd);
  }
}
