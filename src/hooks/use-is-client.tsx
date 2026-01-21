import { useSyncExternalStore } from 'react';

export function useIsClient() {

  // This hook returns true if running on the client, false on the server
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export default useIsClient;
