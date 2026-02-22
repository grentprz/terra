export type StateListener<T> = (state: T) => void;
export type Unsubscribe = () => void;

export abstract class ViewModel<T extends Record<string, any>> {
  private listeners: Set<StateListener<T>> = new Set();
  private disposables: Array<() => void> = [];
  private _state: T;
  
  constructor(protected initialState: T) {
    this._state = { ...initialState };
  }
  
  get state(): Readonly<T> {
    return this._state;
  }
  
  protected setState(newState: Partial<T>): void {
    this._state = { ...this._state, ...newState };
    this.notifyListeners();
  }
  
  subscribe(listener: StateListener<T>): Unsubscribe {
    this.listeners.add(listener);
    listener(this._state);
    return () => {
      this.listeners.delete(listener);
    };
  }
  
  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this._state));
  }
  
  protected createCommand<TPayload = void, TResult = void>(
    execute: (payload: TPayload) => Promise<TResult>,
    canExecute?: (payload: TPayload) => boolean
  ) {
    return {
      execute: async (payload: TPayload): Promise<TResult> => {
        if (canExecute && !canExecute(payload)) {
          throw new Error('Command cannot execute');
        }
        return execute(payload);
      },
      canExecute: canExecute || (() => true)
    };
  }
  
  dispose(): void {
    this.disposables.forEach(dispose => dispose());
    this.listeners.clear();
  }
  
  protected addDisposable(dispose: () => void): void {
    this.disposables.push(dispose);
  }
}