import ProLayout from "@ant-design/pro-layout";
import { PageHeader } from "components/page_header";
import { AuthContext, useAuthContext } from "context/auth";
import { FC, useContext } from "react";
import { Link, Navigate, Outlet, useNavigate } from "react-router-dom";
import Header from "./header";
import { GroupedMenu } from "./menu";
import file from "service/file";

type Props = {
  children?: any;
  props?: any;
};
const DashboardLayout: FC<Props> = ({}) => {
  const [state, setState] = useContext(AuthContext);
  const [{ authorized, user }] = useAuthContext();
  const navigate = useNavigate();
  if (!authorized) return <Navigate to={"/auth/login"} />;

  const Logo = ({ user }: { user: any }) => {
    const imgSrc = user?.care_center
      ? file.fileToUrl(user?.care_center?.logo?.physical_path)
      : "/images/logo.jpg";
    return (
      <div className="w-full">
        <div className="flex justify-center ml-2">
          <img
            src={imgSrc}
            alt="logo"
            className="hidden md:flex rounded-lg shrink-0 w-8 h-8 min-[1000px]:w-10 min-[1000px]:h-10"
            onClick={() => navigate("/dashboard/dashboard")}
          />
          <div
            className={`hidden lg:block text-sm text-[#FFF] font-medium ml-2 `}
          >
            {user?.care_center?.organization_name || ""}
          </div>
        </div>
      </div>
    );
  };

  const ModifiedMenu = GroupedMenu.map((item) => {
    return {
      ...item,
      disabled: user?.care_center?.status !== 3,
    };
  });

  return (
    <div id="pro-layout">
      <ProLayout
        siderWidth={280}
        collapsedButtonRender={false}
        menuDataRender={() => ModifiedMenu}
        menuItemRender={(item: any) => {
          const itemDisabled =
            item.name === "Байгууллагын мэдээлэл" ? false : item.disabled;
          return (
            <Link
              to={item.path || "/dashboard/registration"}
              // to={item.path || "/dashboard/dashboard"}
              style={{
                pointerEvents: itemDisabled ? "none" : "auto",
                opacity: itemDisabled ? 0.5 : 1,
              }}
            >
              <div
                className={`text-white flex font-semibold items-center gap-4 rounded-lg px-1 `}
              >
                <div className="flex items-center">{item.icon}</div>
                <div>{item.name}</div>
              </div>
            </Link>
          );
        }}
        disableMobile={false}
        onMenuHeaderClick={() =>
          user?.care_center?.status !== 3
            ? navigate("/dashboard/registration")
            : navigate("/dashboard/dashboard")
        }
        menuProps={{}}
        menu={{
          defaultOpenAll: true,
          autoClose: false,
        }}
        subMenuItemRender={(item) => {
          return (
            <div className="text-[#A0B6BA] flex font-semibold  items-center gap-4  rounded-lg px-1 text-xs mt-6 pb-2 pt-2">
              <div>{item.name}</div>
            </div>
          );
        }}
        rightContentRender={() => <Header />}
        contentStyle={{
          margin: 0,
          overflowY: "auto",
          height: "calc(100vh - 1px)",
          fontFamily: "'Inter', sans-serif",
          background: "#E7EDEE",
        }}
        layout="side"
        colorWeak={false}
        logo={<Logo user={user || state?.user} />}
        logoStyle={{
          marginTop: "3vh",
          display: "flex",
          justifyContent: "center",
        }}
        title={false}
        fixedHeader={true}
        fixSiderbar={true}
        contentWidth={"Fluid"}
      >
        <PageHeader />
        <Outlet />
      </ProLayout>
    </div>
  );
};

export default DashboardLayout;
