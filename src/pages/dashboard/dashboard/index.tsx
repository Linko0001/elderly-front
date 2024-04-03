import { useRequest } from "ahooks";
import { useEffect, useState } from "react";
import Dashboard from "service/dashboard";
import { DashboardFilter } from "service/dashboard/types";
import { CareCenterGraphic } from "./carecenter";

const GovDashboard = () => {
  const [filter, setFilter] = useState<DashboardFilter>({
    current: 0,
    pageSize: 10,
    year: 2023,
    care_center_id: 2,
  });

  const fetch = useRequest(Dashboard.getCareCenter, {
    manual: true,
  });

  useEffect(() => {
    fetch.run({
      ...filter,
      year: Number(filter.year),
    });
  }, [filter]);

  return (
    <div className="mt-4">
      <div className=" space-y-6">
        <CareCenterGraphic
          data={fetch.data}
          loading={fetch.loading}
          filter={filter}
          setFilter={(body) => setFilter(body)}
        />
      </div>
    </div>
  );
};

export default GovDashboard;
