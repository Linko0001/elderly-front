import { ProFormRadio } from "@ant-design/pro-form";
import { FilterForm } from "components/filter";
import { IfCondition } from "components/index";
import { useState } from "react";
import {
  FilterTransictionsButton,
  FilterTransictionsline,
} from "service/transictions/types";
import { calculateDeadlineDate } from "utils/index";
import All from "./all";
import Force from "./force";
import Moving from "./moving";
import OwnRequest from "./own-request";
import { useAtom } from "jotai";
import { atomWorkersForm } from "utils/store";
import Died from "./died";

const TransictionsPage = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });

  const [tab, setTab] = useState<any>(FilterTransictionsline.All);

  const Incomebuttons: FilterTransictionsButton[] = [
    {
      value: FilterTransictionsline.All,
      label: "Бүгд",
    },
    {
      value: FilterTransictionsline.Moving,
      label: "Шилжсэн",
    },
    {
      value: FilterTransictionsline.Force,
      label: "Албадан гаргасан",
    },
    {
      value: FilterTransictionsline.OwnRequest,
      label: "Өөрийн хүсэлтээр гарсан",
    },
    {
      value: FilterTransictionsline.Died,
      label: "Нас барсан",
    },
  ];

  return (
    <div className="space-y-3">
      <FilterForm
        initialValues={{
          ...filter,
        }}
        setselecteddate={setForm}
        customHeadFilters={
          <ProFormRadio.Group
            name={"incomeline"}
            radioType="button"
            fieldProps={{
              size: "large",
              value: tab,
              onChange: (e) => {
                setTab(e.target.value);
              },
            }}
            options={Incomebuttons?.map((el) => ({
              ...el,
              onChange: (e) => {
                setTab(e);
              },
            }))}
            initialValue={FilterTransictionsline.OwnRequest}
          />
        }
      />
      <IfCondition
        condition={tab === FilterTransictionsline.All}
        whenTrue={<All form={form} setForm={setForm} />}
      />
      <IfCondition
        condition={tab === FilterTransictionsline.Moving}
        whenTrue={<Moving form={form} setForm={setForm} />}
      />
      <IfCondition
        condition={tab === FilterTransictionsline.Force}
        whenTrue={<Force form={form} setForm={setForm} />}
      />
      <IfCondition
        condition={tab === FilterTransictionsline.OwnRequest}
        whenTrue={<OwnRequest form={form} setForm={setForm} />}
      />

      <IfCondition
        condition={tab === FilterTransictionsline.Died}
        whenTrue={<Died form={form} setForm={setForm} />}
      />
    </div>
  );
};

export default TransictionsPage;
