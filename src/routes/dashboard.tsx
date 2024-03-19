import { lazy } from "react";
import { IRoute } from "./types";
const MerchantServicePage = lazy(
  () => import("pages/dashboard/merchant/service")
);
const MerchantServicePermissionPage = lazy(
  () => import("pages/dashboard/merchant/permission")
);

const MerchantPage = lazy(() => import("pages/dashboard/merchant/user"));
const SettingsPage = lazy(() => import("pages/dashboard/settings/index"));
const NotificationPage = lazy(
  () => import("pages/dashboard/notifications/index")
);
const CompanyPage = lazy(() => import("pages/dashboard/company"));
const StatementPage = lazy(() => import("pages/dashboard/statement"));
const TrainingPage = lazy(() => import("pages/dashboard/training"));
const RewardPage = lazy(() => import("pages/dashboard/award"));
const SalaryPage = lazy(() => import("pages/dashboard/salary"));
const IncomePage = lazy(() => import("pages/dashboard/income"));
const DonationPage = lazy(() => import("pages/dashboard/donation"));
const WorkersPage = lazy(() => import("pages/dashboard/workers"));
const TransictionsPage = lazy(() => import("pages/dashboard/transictions"));
const RequestedPage = lazy(() => import("pages/dashboard/requested"));
const CredentialsPage = lazy(() => import("pages/dashboard/credentials"));
const CredentialsCreate = lazy(
  () => import("pages/dashboard/credentials/create")
);
const CredentialsUpdate = lazy(
  () => import("pages/dashboard/credentials/update")
);
const RegistrationFormPage = lazy(
  () => import("pages/dashboard/registration-form")
);
const CustomerListPage = lazy(() => import("pages/dashboard/customers"));
const CustomerDetailPage = lazy(
  () => import("pages/dashboard/customers/detail")
);
const OrdersPage = lazy(() => import("pages/dashboard/orders/index"));
const ProductsPage = lazy(() => import("pages/dashboard/products/index"));
const DashboardPage = lazy(() => import("pages/dashboard/dashboard/index"));
const DashboardReportPage = lazy(() => import("pages/dashboard/report/index"));
const CareInformation = lazy(
  () => import("pages/dashboard/care-information/index")
);
const DeveloperPlanPage = lazy(() => import("pages/dashboard/developer-plan"));

const dashboardRoutes: IRoute[] = [
  {
    key: "dashboard",
    path: "dashboard",
    component: <DashboardPage />,
  },
  {
    key: "care-information",
    path: "care-information",
    component: <CareInformation />,
  },
  {
    key: "report",
    path: "report",
    component: <DashboardReportPage />,
  },
  {
    key: "credentials",
    path: "credentials",
    component: <CredentialsPage />,
  },
  {
    key: "credentials-create",
    path: "credentials/create",
    component: <CredentialsCreate />,
  },
  {
    key: "credentials/:id",
    path: "credentials/:id",
    component: <CredentialsUpdate />,
  },
  {
    key: "training",
    path: "training",
    component: <TrainingPage />,
  },
  {
    key: "reward",
    path: "reward",
    component: <RewardPage />,
  },
  {
    key: "salary",
    path: "salary",
    component: <SalaryPage />,
  },
  {
    key: "income",
    path: "income",
    component: <IncomePage />,
  },
  {
    key: "donation",
    path: "donation",
    component: <DonationPage />,
  },
  {
    key: "workers",
    path: "workers",
    component: <WorkersPage />,
  },
  {
    key: "transictions",
    path: "transictions",
    component: <TransictionsPage />,
  },
  {
    key: "requested",
    path: "requested",
    component: <RequestedPage />,
  },
  {
    key: "registration",
    path: "registration",
    component: <RegistrationFormPage />,
  },
  {
    key: "merchant/service/all",
    path: "merchant/service/all",
    component: <MerchantServicePage />,
  },
  {
    key: "merchant/user",
    path: "merchant/user",
    component: <MerchantPage />,
  },
  {
    key: "merchant/service/permission",
    path: "merchant/service/permission",
    component: <MerchantServicePermissionPage />,
  },
  {
    key: "settings",
    path: "settings",
    component: <SettingsPage />,
  },
  {
    key: "notifications",
    path: "notifications",
    component: <NotificationPage />,
  },
  {
    key: "company/:id",
    path: "company/:id",
    component: <CompanyPage />,
  },
  {
    key: "statement",
    path: "statement",
    component: <StatementPage />,
  },
  {
    key: "customers",
    path: "customers",
    component: <CustomerListPage />,
  },
  {
    key: "customers/detail/:id",
    path: "customers/detail/:id",
    component: <CustomerDetailPage />,
  },
  {
    key: "orders",
    path: "orders",
    component: <OrdersPage />,
  },
  {
    key: "products",
    path: "products",
    component: <ProductsPage />,
  },
  {
    key: "sponsored",
    path: "sponsored",
    component: <DashboardReportPage />,
  },
  {
    key: "developer-plan",
    path: "developer-plan",
    component: <DeveloperPlanPage />,
  },
];

export default [...dashboardRoutes];
