import { CustomDashboardCard } from "components/card";
import { ProgressChart } from "components/progress-chart";
import { CareCenterDetail } from "service/dashboard/types";

type Props = {
  data?: CareCenterDetail;
  loading?: boolean;
};
export const Customer = ({ data, loading }: Props) => {
  return (
    <CustomDashboardCard
      title="Нийт үйлчлүүлэгч"
      rightTop={<>Сул орны тоо</>}
      className="bg-white flex flex-col justify-between"
      bodyClassName="flex  flex-col justify-end"
      loading={loading}
    >
      <ProgressChart
        items={[
          {
            label: ``,
            value: data?.care_center.eldely.current,
          },
          {
            label: ``,
            value:
              (data?.care_center.eldely?.total || 0) -
              (data?.care_center.eldely?.current || 0),
          },
        ]}
      />
    </CustomDashboardCard>
  );
};
