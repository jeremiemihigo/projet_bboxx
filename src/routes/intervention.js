import { lazy } from "react";
// project import
import Loadable from "components/Loadable";
import MainLayout from "layout/MainLayout";
//const Appel = Loadable(lazy(() => import('pages/Issue/Appel/Dashboard/SuperUser')));

const ConfigIntervention = Loadable(
  lazy(() => import("pages/Access/Intervention/Config_intervention")),
);
const ConfigForm = Loadable(
  lazy(() => import("pages/Access/Intervention/Config_form")),
);
const Soumissions = Loadable(
  lazy(() => import("pages/intervention/Soumissions")),
);
const OneIntervention = Loadable(
  lazy(() => import("pages/intervention/Soumissions/OneIntervention")),
);
const ReportConfig = Loadable(
  lazy(() => import("pages/Access/Intervention/Report_Configuration")),
);
const ReportIntervention = Loadable(
  lazy(() => import("pages/Rapport/Intervention")),
);

// const Actions = Loadable(lazy(() => import('pages/Actions')));

// ==============================|| MAIN ROUTING ||============================== //

const intervention = {
  path: "/",
  element: <MainLayout />,
  children: [
    {
      path: "/Config_intervention",
      element: <ConfigIntervention />,
    },
    {
      path: "/access/form",
      element: <ConfigForm />,
    },
    {
      path: "/soumissions_intervention",
      element: <Soumissions />,
    },
    {
      path: "/soumissions_intervention/read_one_intervention/:id",
      element: <OneIntervention />,
    },
    {
      path: "/report_intervention",
      element: <ReportIntervention />,
    },
    {
      path: "/access/report",
      element: <ReportConfig />,
    },
  ],
};

export default intervention;
