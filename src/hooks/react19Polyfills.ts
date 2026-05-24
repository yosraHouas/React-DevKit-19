import { useState, useTransition, useCallback, useRef } from 'react';

// Polyfill useActionState (React 19)
// Returns [state, dispatch, isPending]
export function useActionState<S, P>(
  action: (prevState: S, payload: P) => Promise<S> | S,
  initialState: S
): [S, (payload: P) => void, boolean] {
  const [state, setState] = useState<S>(initialState);
  const [isPending, startTransition] = useTransition();

  const dispatch = useCallback(
    (payload: P) => {
      startTransition(async () => {
        const next = await action(state, payload);
        setState(next);
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [action, state]
  );

  return [state, dispatch, isPending];
}

// Polyfill for form action= pattern
export function useFormAction(
  action: (prevState: unknown, formData: FormData) => Promise<unknown>,
  initialState: unknown
) {
  return useActionState(action, initialState);
}

// Context for useFormStatus polyfill
import { createContext, useContext } from 'react';

interface FormStatusValue {
  pending: boolean;
}

export const FormStatusContext = createContext<FormStatusValue>({ pending: false });

export function useFormStatus(): FormStatusValue {
  return useContext(FormStatusContext);
}

// Polyfill useOptimistic (React 19)
// Returns [optimisticState, updateFn]
export function useOptimistic<T, A>(
  state: T,
  reducer: (state: T, action: A) => T
): [T, (action: A) => void] {
  const [optimistic, setOptimistic] = useState<T>(state);
  const pendingRef = useRef(false);

  // Sync with real state when not pending
  if (!pendingRef.current && optimistic !== state) {
    setOptimistic(state);
  }

  const update = useCallback(
    (action: A) => {
      pendingRef.current = true;
      setOptimistic(prev => reducer(prev, action));
    },
    [reducer]
  );

  return [pendingRef.current ? optimistic : state, update];
}
