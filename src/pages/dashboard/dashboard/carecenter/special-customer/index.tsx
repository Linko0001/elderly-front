import { EllipsisOutlined } from "@ant-design/icons";
import { CustomDashboardCard } from "components/card";
import { CareCenter } from "service/dashboard/types";
import { SpecialGender } from "./gender";
import { SpecialNeeds } from "./special";
import { SpecialNeedType } from "./type";
type Props = {
  data?: CareCenter;
  loading?: boolean;
};
export const SpecialCustomer = ({ data, loading }: Props) => {
  return (
    <CustomDashboardCard
      className="bg-white mt-6"
      loading={loading}
      title={"Тусгай хэрэгцээт үйлчлүүлэгчдийн мэдээлэл"}
      rightTop={<EllipsisOutlined rev={undefined} />}
    >
      <div className="mt-6 grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-10 2x:gap-24 h-full">
        {/* Тусгай хэрэгцээний төрөл */}
        <SpecialNeedType data={data?.disability?.types} />
        {/* ХЧА Нас болон хүйсээр */}
        <SpecialGender data={data?.disability?.age_and_gender} />
        {/* Тусгай хэрэгцээтэй */}
        <SpecialNeeds data={data?.disability} />
      </div>
    </CustomDashboardCard>
  );
};
