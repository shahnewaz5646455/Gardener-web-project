import { createBrowserRouter } from "react-router";


import ExploreGardeners from "../pages/ExploreGardeners";
import BrowseTips from "../pages/BrowseTips";
import MyTips from "../pages/MyTips";
import ShareTip from "../pages/ShareTip";
import TipDetails from "../pages/TipDetails";
import UpdateTip from "../pages/UpdateTip";
import Login from "../pages/Login";
import Register from "../pages/Register";
import App from "../App";
import Home from "../pages/Home";
import Mainlayout from "../layouts/Mainlayouts";
import Privaterouter from "../contexts/Privateprovider";
import ShareTipForm from "../pages/ShareTip";
import UpdateTipPage from "../pages/UpdateTip";
import Authprovider from "../contexts/Authprovider";
import Error from "../pages/Error";

export const Router = createBrowserRouter([
  {
    path: "/",
    Component: Mainlayout,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path: "/explore_gardener",
        Component: ExploreGardeners,
      },
      {
        path: "/BrowseTips",
        Component: BrowseTips,
        loader: () => fetch("https://server-eta-three-60.vercel.app/mytips"),
      },
      {
        path: "/myTips",
        element: (
          <Privaterouter>
            <MyTips></MyTips>
          </Privaterouter>
        ),
        loader: () => fetch("https://server-eta-three-60.vercel.app/mytips"),
      },
      {
        path: "/shareTips",
        element: (
          <Privaterouter>
            <ShareTipForm></ShareTipForm>
          </Privaterouter>
        ),
      },
      {
        path: "/Tipsdetails/:id",

        element: (
          <Privaterouter>
            <TipDetails></TipDetails>
          </Privaterouter>
        ),
      },

      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
      
      {
        path: "/update/:id",
        element: (
          <Privaterouter>
            <UpdateTip></UpdateTip>
          </Privaterouter>
        ),
        loader: () => fetch("https://server-eta-three-60.vercel.app/mytips"),
      },
    ],
  },
  {
    path: "/*",
    Component: Error,
  },
]);
