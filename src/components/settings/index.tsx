import { Button, Drawer, Tooltip } from "antd";
import { useState } from "react";
import { MdEditDocument } from "react-icons/md";
import { useLocation } from "react-router-dom";

export const Settings = () => {
  const data = [
    {
      path: "/dashboard/dashboard",
      url: "/asramj/settings/dashboard.pdf",
    },
    {
      path: "/registration",
      url: "/asramj/settings/registration.pdf",
    },
    {
      path: "/report",
      url: "/asramj/settings/report.pdf",
    },
    {
      path: "/credentials",
      url: "/asramj/settings/credentials.pdf",
    },
    {
      path: "/finance",
      url: "/asramj/settings/finance.pdf",
    },
    {
      path: "/workers",
      url: "/asramj/settings/workers.pdf",
    },
    {
      path: "/training",
      url: "/asramj/settings/training.pdf",
    },
    {
      path: "/requested",
      url: "/asramj/settings/requested.pdf",
    },
    {
      path: "/care-information",
      url: "/asramj/settings/care-information.pdf",
    },
    {
      path: "/transictions",
      url: "/asramj/settings/transictions.pdf",
    },
    {
      path: "/developer-plan",
      url: "/asramj/settings/developer-plan.pdf",
    },
    {
      path: "/charity-organization",
      url: "/asramj/settings/charity-organization.pdf",
    },
  ];

  const location = useLocation();
  const [open, setOpen] = useState(false);

  const found = data.find((el) => location.pathname.includes(el.path));

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <div className="absolute top-0 bottom-0 right-0 content-center">
        <Tooltip
          title={<p className="text-xs">Гарын авлага</p>}
          placement="leftBottom"
        >
          <Button
            icon={<MdEditDocument size={25} color="#fff" />}
            color="#144E5A"
            className="bg-[#144E5A] rounded-none rounded-l-lg"
            size="large"
            onClick={showDrawer}
          />
        </Tooltip>
      </div>
      <Drawer title="Гарын авлага" onClose={onClose} open={open} width={850}>
        <iframe src={found?.url} className="w-full h-full"></iframe>
      </Drawer>
    </>
  );
};
