'use client';

import { useEffect } from 'react';
import { toast } from 'sonner';

interface Props {
  type: 'success' | 'error';
  message: string;
}

export function ToastMessage({ type, message }: Props) {
  useEffect(() => {
    toast[type](message);
  }, [type, message]);

  return null;
}