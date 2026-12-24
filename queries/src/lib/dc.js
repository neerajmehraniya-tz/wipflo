// Small runtime helpers shared by the generated Queries components.
import { useEffect, useReducer, useRef } from 'react';

/** Text helper: null/undefined render as an empty string. */
export const s = (v) => (v == null ? '' : String(v));

const styleCache = new Map();
/** Turns a CSS string ("color:red;gap:4px") into a React style object. Objects pass through. */
export function sty(v) {
  if (v == null || v === '') return undefined;
  if (typeof v === 'object') return v;
  if (styleCache.has(v)) return styleCache.get(v);
  const out = {};
  String(v).split(';').forEach((decl) => {
    const i = decl.indexOf(':');
    if (i < 0) return;
    const prop = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!prop) return;
    const key = prop.startsWith('--') ? prop : prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[key] = val;
  });
  styleCache.set(v, out);
  return out;
}

/**
 * Minimal class-component base the prototype logic is written against:
 * this.state / this.setState / this.props, plus componentWillUnmount.
 */
export class LogicBase {
  constructor(props = {}) {
    this._st = {};
    this.props = props;
    this._alive = true;
    this._rendering = false;
    this._notify = () => {};
  }
  get state() { return this._st; }
  set state(v) {}
  setState(o) {
    if (!this._alive) return;
    const n = typeof o === 'function' ? o(this._st, this.props) : o;
    if (!n) return;
    this._st = Object.assign({}, this._st, n);
    if (this._rendering) queueMicrotask(this._notify);
    else this._notify();
  }
}

/** Hook: runs a logic class and returns its view-model on every render. */
export function useLogic(createClass, cfg) {
  const [, force] = useReducer((x) => x + 1, 0);
  const ref = useRef(null);
  if (!ref.current) {
    const C = createClass(LogicBase, cfg);
    const inst = new C({});
    inst._notify = force;
    ref.current = inst;
  }
  useEffect(() => () => {
    ref.current._alive = false;
    (ref.current._listeners || []).forEach(([t, f, o]) => document.removeEventListener(t, f, o));
    if (ref.current.componentWillUnmount) ref.current.componentWillUnmount();
  }, []);
  const inst = ref.current;
  inst._rendering = true;
  // Track document listeners the logic adds so they are removed when this screen unmounts.
  const add = document.addEventListener;
  document.addEventListener = function (type, fn, opts) {
    (inst._listeners = inst._listeners || []).push([type, fn, opts]);
    return add.call(document, type, fn, opts);
  };
  try { return inst.renderVals(); } finally {
    document.addEventListener = add;
    inst._rendering = false;
  }
}
