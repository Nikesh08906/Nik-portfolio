import { createContext, useContext } from 'react';

/** off → starting (camera prompt + model download) → on. */
export type GestureStatus = 'off' | 'starting' | 'on';

export interface GestureContextValue {
  status: GestureStatus;
  /** false on phones, insecure origins and browsers without camera access: the button is hidden. */
  supported: boolean;
  start: () => void;
  stop: () => void;
}

export const GestureContext = createContext<GestureContextValue>({
  status: 'off',
  supported: false,
  start: () => {},
  stop: () => {},
});

export const useGestures = (): GestureContextValue => useContext(GestureContext);
