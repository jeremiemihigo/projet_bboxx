import { lazy } from "react";
// project import
import Loadable from "components/Loadable";
import MainLayout from "layout/MainLayout";
//const Appel = Loadable(lazy(() => import('pages/Issue/Appel/Dashboard/SuperUser')));
const Portofolio = Loadable(lazy(() => import("pages/Portofolio/Feedback")));
const Parametre = Loadable(lazy(() => import("pages/Portofolio/Parametre")));
const Rapport = Loadable(lazy(() => import("pages/Rapport/Portofolio")));
const AcceuilCall = Loadable(
  lazy(() => import("pages/Portofolio/Feedback/Acceuil")),
);

const MainRoutes = {
  path: "/",
  element: <MainLayout />,
  children: [
    {
      path: "/portfolio",
      element: <Portofolio />,
    },
    {
      path: "/p_parametre",
      element: <Parametre />,
    },
    {
      path: "/r_portofolio",
      element: <Rapport />,
    },
    {
      path: "/portofolio/make_a_call",
      element: <AcceuilCall />,
    },
  ],
};

export default MainRoutes;
