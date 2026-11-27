import { createElement } from "react";
import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/home/Home/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/authPages/Login/Login";
import RegisterEmployee from "../pages/authPages/Register/RegisterEmployee";
import RegisterHR from "../pages/authPages/Register/RegisterHR";
import PrivateRoute from "./PrivateRoute";
import RoleRoute from "./RoleRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardHome from "../pages/dashboard/DashboardHome/DashboardHome";
import AddAsset from "../pages/dashboard/AddAsset/AddAsset";
import AssetList from "../pages/dashboard/AssetList/AssetList";
import UpgradePackage from "../pages/dashboard/UpgradePackage/UpgradePackage";
import AllRequests from "../pages/dashboard/AllRequests/AllRequests";
import AllEmployees from "../pages/dashboard/AllEmployees/AllEmployees";
import RequestAnAsset from "../pages/dashboard/RequestAnAsset/RequestAnAsset";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import MyProfile from "../pages/dashboard/MyProfile/MyProfile";
import PaymentSuccess from "../pages/dashboard/PaymentSuccess/PaymentSuccess";
import PaymentCancelled from "../pages/dashboard/PaymentCancelled/PaymentCancelled";
import MyAssets from "../pages/dashboard/MyAssets/MyAssets";
import MyTeam from "../pages/dashboard/MyTeam/MyTeam";
import AllAssets from "../pages/AllAssets/AllAssets";
import AssetDetails from "../pages/AssetDetails/AssetDetails";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import Help from "../pages/Help/Help";
import AdminDashboard from "../pages/dashboard/DashboardHome/AdminDashboard";
import AdminUsers from "../pages/dashboard/AdminUsers/AdminUsers";
import AdminOrganizations from "../pages/dashboard/AdminOrganizations/AdminOrganizations";
import AllAssetList from "../pages/dashboard/AllAssetList/AllAssetList";
import AddReview from "../pages/AddReview/AddReview";

const dashboardRoutes = [
  { path: "add-asset", component: AddAsset, role: "hr" },
  { path: "asset-list", component: AssetList, role: "hr" },
  { path: "all-requests", component: AllRequests, role: "hr" },
  { path: "my-employees", component: AllEmployees, role: "hr" },
  { path: "upgrade-package-hr", component: UpgradePackage, role: "hr" },
  { path: "my-assets", component: MyAssets, role: "employee" },
  { path: "request-asset", component: RequestAnAsset, role: "employee" },
  { path: "my-team", component: MyTeam, role: "employee" },
  { path: "admin", component: AdminDashboard, role: "admin" },
  { path: "admin/assets", component: AllAssetList, role: "admin" },
  { path: "admin/users", component: AdminUsers, role: "admin" },
  { path: "admin/organizations", component: AdminOrganizations, role: "admin" },
  { path: "payment-success", component: PaymentSuccess },
  { path: "payment-cancelled", component: PaymentCancelled },
  { path: "my-profile", component: MyProfile },
];

const createDashboardRoute = ({ path, component, role }) => ({
  path,
  element: role
    ? <RoleRoute allowedRole={role}>{createElement(component)}</RoleRoute>
    : createElement(component),
});

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "help", element: <Help /> },
      {
        path: "add-review",
        element: <PrivateRoute><AddReview /></PrivateRoute>,
      },
      {
        path: "assets",
        element: <PrivateRoute><AllAssets /></PrivateRoute>,
      },
      {
        path: "asset/:id",
        element: <PrivateRoute><AssetDetails /></PrivateRoute>,
      },
    ],
  },
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      { path: "login", element: <Login /> },
      { path: "register-employee", element: <RegisterEmployee /> },
      { path: "register-hr", element: <RegisterHR /> },
    ],
  },
  {
    path: "dashboard",
    element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
    children: [
      { index: true, element: <DashboardHome /> },
      ...dashboardRoutes.map(createDashboardRoute),
    ],
  },
]);
