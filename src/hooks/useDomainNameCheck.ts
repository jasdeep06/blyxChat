import { useCallback, useRef } from "react";
import debounce from "lodash.debounce";
import { isDomainTaken } from "@/features/Domains/Services/domainApi";
import axios from "axios";

// export const useDomainNameCheck = () => {
//     const cancelRef = useRef<ReturnType<typeof axios.CancelToken.source> | null>(null);

//   // eslint-disable-next-line react-hooks/exhaustive-deps
//   return useCallback(
//     debounce(async (name: string, cb: (taken: boolean) => void) => {
//       cancelRef.current?.cancel();                      // abort previous in-flight req
//       const src = axios.CancelToken.source();
//       cancelRef.current = src;

//       try {
//         const taken = await isDomainTaken(name, src.token);
//         cb(taken);
//       } catch (err) {
//         if (!axios.isCancel(err)) console.error(err);
//         cb(false);                                      // network errors → unblock UI
//       }
//     }, 400),
//     []
//   );
// };

export const useDebouncedDomainNameCheck = () => {
  const cancelRef = useRef<ReturnType<typeof axios.CancelToken.source> | null>(
    null
  );
  const pendingPromiseRef = useRef<{
    resolve: (v: boolean) => void;
    reject: (err: Error) => void;
  } | null>(null);

  // Internal debounced function
  const debouncedCheck = useRef(
    debounce(async (name: string) => {
      cancelRef.current?.cancel();
      const src = axios.CancelToken.source();
      cancelRef.current = src;

      try {
        const taken = await isDomainTaken(name, src.token as unknown as string);
        pendingPromiseRef.current?.resolve(taken);
      } catch (err) {
        if (!axios.isCancel(err)) console.error(err);
        pendingPromiseRef.current?.resolve(false); // fail-safe: assume name is available
      }
    }, 400)
  ).current;

  // Public function returning a Promise<boolean>
  const checkDomain = useCallback(
    (name: string): Promise<boolean> => {
      return new Promise((resolve, reject) => {
        pendingPromiseRef.current = { resolve, reject };
        debouncedCheck(name);
      });
    },
    [debouncedCheck]
  );

  return checkDomain;
};
