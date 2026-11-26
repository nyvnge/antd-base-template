type Listener = () => void;

interface TopProgressSnapshot {
  readonly progress: number;
  readonly visible: boolean;
}

let progress = 0;
let visible = false;
let snapshot: TopProgressSnapshot = { progress, visible };
const listeners = new Set<Listener>();

function updateSnapshot() {
  snapshot = { progress, visible };
}

const emit = () => listeners.forEach((listener) => listener());

export function subscribeTopProgress(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getTopProgressSnapshot(): TopProgressSnapshot {
  return snapshot;
}

export function startTopProgress() {
  visible = true;
  progress = 0.08;
  updateSnapshot();
  emit();
}

export function bumpTopProgress() {
  if (!visible) return;
  progress = Math.min(progress + (0.9 - progress) * 0.3, 0.9);
  updateSnapshot();
  emit();
}

export function doneTopProgress() {
  progress = 1;
  updateSnapshot();
  emit();
  setTimeout(() => {
    visible = false;
    progress = 0;
    updateSnapshot();
    emit();
  }, 200);
}