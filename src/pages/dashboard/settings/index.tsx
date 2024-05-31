import { useDebounceFn, useRequest } from "ahooks";
import { Button, Card, Switch, TimePicker, notification } from "antd";
import { useAtom } from "jotai";
import { FC, useEffect, useRef, useState } from "react";
import workers from "service/workers";
import { atomWorkersForm } from "../../../utils/store";
import ProForm, { ProFormInstance, ProFormItem } from "@ant-design/pro-form";
import { IoIosSave } from "react-icons/io";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

const SettingsPage: FC = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [create, setCreate] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");

  const list = useRequest(workers.getWorkers, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const run = () => {
    list.run({
      ...form,
      query: search,
    });
  };

  useEffect(() => {
    run();
  }, [form]);

  const searchRun = useDebounceFn(list.run, { wait: 1000 });

  const sevenDaysForm = [
    {
      name: "monday",
      label: "Даваа гараг",
      // rules: FORM_ITEM_RULE(),
    },
    {
      name: "tuesday",
      label: "Мягмар гараг",
      // rules: FORM_ITEM_RULE(),
    },
    {
      name: "wednesday",
      label: "Лхагва гараг",
      // rules: FORM_ITEM_RULE(),
    },
    {
      name: "thursday",
      label: "Пүрэв гараг",
      // rules: FORM_ITEM_RULE(),
    },
    {
      name: "friday",
      label: "Баасан гараг",
      // rules: FORM_ITEM_RULE(),
    },
    {
      name: "saturday",
      label: "Бямба гараг",
      // rules: FORM_ITEM_RULE(),
    },
    {
      name: "sunday",
      label: "Ням гараг",
      // rules: FORM_ITEM_RULE(),
    },
  ];

  const [restDayArray, setRestDayArray] = useState<string[]>([]);
  const [datesFormatted, setDatesFormatted] = useState<any>({});
  const formRef = useRef<ProFormInstance>(null);
  return (
    <div className="flex flex-col gap-4 mt-3">
      <Card className="" title={"Цагийн хуваарь"}>
        <ProForm
          formRef={formRef}
          className="grid grid-cols-2 gap-x-4 gap-y-0"
          onFinish={async (values) => {
            const formatted = Object.keys(datesFormatted).map((key) => {
              return {
                day: key,
                start: datesFormatted[key][0],
                end: datesFormatted[key][1],
              };
            });
            console.log(formatted);
          }}
          submitter={{
            render: ({ onSubmit }) => {
              return (
                <div className="w-full flex justify-end mt-3 gap-2 text-end float-right">
                  <div className="flex justify-end ">
                    <Button
                      type="primary"
                      onClick={() => {
                        if (onSubmit) {
                          onSubmit();
                        }
                      }}
                      className="flex justify-center items-center gap-2"
                    >
                      Үргэжлүүлэх
                      <FaArrowRight />
                    </Button>
                  </div>
                </div>
              );
            },
          }}
        >
          {sevenDaysForm.map((item, index) => (
            <div key={index}>
              <div className="flex items-center gap-2 mb-1">
                <p>Амарна</p>
                <ProFormItem
                  name={`is_rest_day_${item.name}`}
                  style={{ margin: 0 }}
                >
                  <Switch
                    onChange={(checked) => {
                      setRestDayArray((prev) =>
                        checked
                          ? [...prev, item.name]
                          : prev.filter((restDay) => restDay !== item.name)
                      );
                    }}
                    checked={formRef.current?.getFieldValue(
                      `is_rest_day_${item.name}`
                    )}
                  />
                </ProFormItem>
              </div>
              <ProFormItem name={item.name} label={item.label} key={index}>
                <TimePicker.RangePicker
                  placeholder={["Нээх цаг", "Хаах цаг"]}
                  format="HH:mm"
                  disabled={restDayArray.includes(item.name)}
                  onChange={(_, string) => {
                    setDatesFormatted((prev: any) => {
                      return {
                        ...prev,
                        [item.name]: string,
                      };
                    });
                  }}
                />
              </ProFormItem>
            </div>
          ))}
        </ProForm>
      </Card>
    </div>
  );
};

export default SettingsPage;
