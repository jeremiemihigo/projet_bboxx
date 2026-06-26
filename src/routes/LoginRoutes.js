import { lazy } from 'react';

// project import
import Loadable from 'components/Loadable';
import MinimalLayout from 'layout/MinimalLayout';

// render - login
const AuthLogin = Loadable(lazy(() => import('pages/authentication/Login')));
const ConfirmationEmail = Loadable(
  lazy(() => import('pages/Confirmation_Email/Email'))
);
const ConfirmationCode = Loadable(
  lazy(() => import('pages/Confirmation_Email/Confirmation'))
);
const Forget = Loadable(
  lazy(() => import('pages/Confirmation_Email/Forget_password'))
);

// ==============================|| AUTH ROUTING ||============================== //

const LoginRoutes = {
  path: '/',
  element: <MinimalLayout />,
  children: [
    {
      path: 'login',
      element: <AuthLogin />,
    },
    {
      path: '/confirmation_email',
      element: <ConfirmationEmail />,
    },
    {
      path: '/confirmation_code',
      element: <ConfirmationCode />,
    },
    {
      path: '/forget_password',
      element: <Forget />,
    },
  ],
};

export default LoginRoutes;
