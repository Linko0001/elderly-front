import { MenuDataItem } from "@ant-design/pro-layout";
import Certifcate from "assets/icons/certificate-01.svg";
import Credentials from "assets/icons/credentials.svg";
import Currency from "assets/icons/currency-dollar.svg";
import File04 from "assets/icons/file-04.svg";
import File03 from "assets/icons/file-03.svg";
import DeveloperPlan from "assets/icons/file-06.svg";
import HomeIcon from "assets/icons/home-line.svg";
import List from "assets/icons/list.svg";
import Requested from "assets/icons/requests.svg";
import UserRight from "assets/icons/user-right-01.svg";
import Workers from "assets/icons/users-01.svg";
import Organization from "assets/icons/organization.svg";
export interface GroupedMenuProps {
  icon: any;
  path: string;
  name: string;
  children: MenuDataItem[];
}

export const GroupedMenu: GroupedMenuProps[] = [
  {
    icon: <img src={HomeIcon} />,
    name: "Нүүр хуудас",
    path: "/asramj/dashboard/dashboard",
    children: [],
  },
  // {
  //   icon: <img src={Bell} />,
  //   name: "Мэдэгдэл",
  //   path: "/asramj/dashboard/information",
  //   children: [],
  // },
  {
    name: "Асрамжийн газар",
    icon: null,
    path: "",
    children: [
      {
        icon: <img src={File04} />,
        name: "Байгууллагын мэдээлэл",
        path: "/asramj/dashboard/registration",
      },
      {
        icon: <img src={File03} />,
        name: "Тайлан мэдээ",
        path: "/asramj/dashboard/report",
      },
      {
        icon: <img src={Credentials} />,
        name: "Магадлан итгэмжлэл",
        path: "/asramj/dashboard/credentials",
      },
      // {
      //   icon: <img src={Currency} />,
      //   name: "Орлого",
      //   path: "/asramj/dashboard/income",
      // },
      // {
      //   icon: <img src={Currency} />,
      //   name: "Санхүүү",
      //   path: "/asramj/dashboard/donation",
      // },
      {
        icon: <img src={Currency} />,
        name: "Санхүү",
        path: "/asramj/dashboard/finance",
      },
    ],
  },
  {
    name: "Ажилчид",
    icon: null,
    path: "",
    children: [
      {
        icon: <img src={Workers} />,
        name: "Ажилчдын жагсаалт",
        path: "/asramj/dashboard/workers",
      },
      {
        icon: <img src={Certifcate} />,
        name: "Сургалт хөгжил",
        path: "/asramj/dashboard/training",
      },
      // {
      //   icon: <img src={Trophy} />,
      //   name: "Шагнал",
      //   path: "/asramj/dashboard/reward",
      // },
      // {
      //   icon: <img src={Currency} />,
      //   name: "Цалин хөлс",
      //   path: "/asramj/dashboard/salary",
      // },
    ],
  },
  {
    name: "Асруулагч",
    icon: null,
    path: "",
    children: [
      {
        icon: <img src={List} />,
        name: "Үйлчлүүлэгчдийн жагсаалт",
        path: "/asramj/dashboard/care-information",
      },
      {
        icon: <img src={UserRight} />,
        name: "Шилжилт хөдөлгөөн",
        path: "/asramj/dashboard/transictions",
      },
      {
        icon: <img src={Organization} />,
        name: "Буяны байгууллага",
        path: "/asramj/dashboard/charity-organization",
      },
      {
        icon: <img src={Requested} />,
        name: "Хүсэлт",
        path: "/asramj/dashboard/requested",
      },
    ],
  },
  {
    name: "Тохиргоо",
    icon: null,
    path: "",
    children: [
      // {
      //   icon: <img src={List} />,
      //   name: "Эрхийн тохиргоо",
      //   path: "/asramj/dashboard/settings",
      // },
      {
        icon: <img src={DeveloperPlan} />,
        name: "Хөгжлийн төлөвлөгөө",
        path: "/asramj/dashboard/developer-plan",
      },
    ],
  },
];
