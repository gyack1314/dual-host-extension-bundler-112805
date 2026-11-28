import { bump } from './cycles.mjs';
export let scale = 2;
export function lookup(x) { return x * scale; }
export function adjust() { scale = bump(scale); }
