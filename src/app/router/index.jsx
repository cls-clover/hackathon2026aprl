import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Applications } from '@/pages/Applications';
import { AddClient } from '@/pages/AddClient';
import { ClientDetails } from '@/pages/ClientDetails';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Applications />,
      },
      {
        path: 'add',
        element: <AddClient />,
      },
      {
        path: 'client/:id',
        element: <ClientDetails />,
      },
    ],
  },
]);
