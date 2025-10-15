'use client';

import {
  Auth,
  User,
  onAuthStateChanged,
} from 'firebase/auth';
import { useState, useEffect } from 'react';
import { useAuth } from '@/firebase';

export interface UserHook {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

export function useUser(): UserHook {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [isUserLoading, setIsUserLoading] = useState(true);
  const [userError, setUserError] = useState<Error | null>(null);

  useEffect(() => {
    if (!auth) {
      setIsUserLoading(false);
      setUserError(new Error('Firebase Auth is not initialized.'));
      return;
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        setUser(user);
        setIsUserLoading(false);
      },
      (error) => {
        setUserError(error);
        setIsUserLoading(false);
      }
    );

    return () => unsubscribe();
  }, [auth]);

  return { user, isUserLoading, userError };
}
