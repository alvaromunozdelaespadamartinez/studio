'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { FbiaWorkflow } from '@/lib/types';

export function useWorkflows(userId: string | undefined) {
  const [workflows, setWorkflows] = useState<FbiaWorkflow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    };

    const q = query(collection(db, 'users', userId, 'fba_investments'), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const workflowsData: FbiaWorkflow[] = [];
        querySnapshot.forEach((doc) => {
          workflowsData.push({ id: doc.id, ...doc.data() } as FbiaWorkflow);
        });
        setWorkflows(workflowsData);
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching workflows:', err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [userId]);

  return { workflows, loading, error };
}
