import { createContext } from 'react';

type ModalCtx = { openReserve: () => void };

export const ModalContext = createContext<ModalCtx>({ openReserve: () => {} });
