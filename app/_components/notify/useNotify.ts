'use client';

import React from 'react';
import { toast } from 'sonner';

type INotifyProperties = {
  status: 'success' | 'error' | 'warning' | 'information';
  message: string | React.ReactNode;
};

export const notification = ({ status, message }: INotifyProperties) => {
  switch (status) {
    case 'success':
      toast.success(message);
      break;

    case 'error':
      toast.error(message);
      break;

    case 'warning':
      toast.warning(message);
      break;

    case 'information':
      toast.info(message);
      break;

    default:
      toast(message);
  }
};
