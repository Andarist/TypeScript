// @strict: true
// @noEmit: true

interface State<C, Extra = any> {
  node: StateNodeConfig<C, unknown>;
}
interface StateNode<C> {
  config: StateNodeConfig<C, unknown>;
  initialState: State<C>;
}
type StatesConfig<C, S> = Record<keyof S, StateNode<C>>;
interface StateNodeConfig<C, S> {
  states: StatesConfig<C, S>;
  onDone: (c: C) => void;
  parent: StateNode<C>;
}
const s: State<{}> = null! as State<{ m: string }>;
