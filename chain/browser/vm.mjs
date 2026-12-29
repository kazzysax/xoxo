// In a browser there is no Node "vm". A game file only reaches this point after its fingerprint matched the one on Sui and the team has read it,
// and it runs in this page with the browser's own names hidden from it. Keep the page that watches matches in a Worker or a frame of its own when you can.
const HIDE = [
  'window',
  'self',
  'document',
  'globalThis',
  'fetch',
  'XMLHttpRequest',
  'WebSocket',
  'localStorage',
  'sessionStorage',
  'indexedDB',
  'navigator',
  'location',
  'parent',
  'top',
  'frames',
  'Worker',
  'importScripts',
  'Function',
  'Date',
  'performance',
  'crypto',
  'setTimeout',
  'setInterval',
  'queueMicrotask',
  'console',
  'postMessage',
  'opener',
  'history',
  'caches',
];
const KEEP = ['abs', 'trunc', 'floor', 'ceil', 'round', 'min', 'max', 'sign', 'imul', 'clz32', 'sqrt'],
  Maths = Object.freeze(Object.fromEntries(KEEP.map(k => [k, Math[k]])));
export class Script {
  constructor(source) {
    this.source = source;
  }
  runInContext(c) {
    if (!this.source) return;
    c.game = new Function('Math', ...HIDE, `'use strict'; let game;\n${this.source}\n;return game;`)(Maths);
  }
}
export default { Script, createContext: () => ({}), runInContext() {} };
