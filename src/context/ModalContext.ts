import { createContext, useContext } from 'react';

type ModalCtx = { openReserve: () => void };

export const ModalContext = createContext<ModalCtx>({ openReserve: () => {} });

export function useModal() {
  return useContext(ModalContext);
}
