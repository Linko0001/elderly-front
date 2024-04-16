import { useRequest } from "ahooks";
import { Badge, Popover, Skeleton, notification } from "antd";
import CheckIcon from "assets/government/icons/check-square-broken.svg";
import BellIcon from "assets/icons/Bell.svg";
import { IfCondition } from "components/condition";
import { useEffect, useState } from "react";
import notificationService from "service/notification";
import { INotificationList } from "./list";
import { INotificationTitle } from "./title";

const INotification = () => {
  const [open, setOpen] = useState(false);
  const list = useRequest(notificationService.list, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  useEffect(() => {
    list.run();
  }, []);

  return (
    <Popover
      open={open}
      onOpenChange={(open) => setOpen(open)}
      overlayInnerStyle={{
        padding: 0,
      }}
      title={<INotificationTitle setOpen={setOpen} />}
      content={
        <div className="max-w-[540px] min-w-[540px] ">
          <div className="flex items-center justify-between p-4 ">
            <div>select</div>
            <div className="flex items-center  gap-2  ">
              <img src={CheckIcon} />
              <div className=" font-semibold  text-sm text-primary-500">
                Бүгдийг уншсан болгох
              </div>
            </div>
          </div>
          <IfCondition
            condition={list.loading}
            whenTrue={new Array(2).fill(0).map((_, index) => (
              <div
                key={index}
                className="space-y-2 p-4 border-t  border-solid border-b-0 border-r-0 border-l-0 border-gray-200"
              >
                <div className="flex items-center justify-between">
                  <Skeleton.Input active className="h-[14px]" />
                  <Skeleton.Input active className="h-[14px]" />
                </div>
                <div>
                  <Skeleton.Input active className="h-[14px] w-full" />
                  <Skeleton.Input active className="h-[14px] w-full" />
                  <Skeleton.Input active className="h-[14px] w-full" />
                  <Skeleton.Input active className="h-[14px] w-full" />
                  <Skeleton.Button active className="h-[14px]" />
                </div>
              </div>
            ))}
            whenFalse={<INotificationList data={list.data?.items || []} />}
          />
        </div>
      }
    >
      <Badge
        count={
          <div className="bg-red-500 text-white p-2 rounded-full h-[14px] w-[14px] flex items-center justify-center">
            <div className="text-[10px] ">34</div>
          </div>
        }
        overflowCount={99}
        className=" cursor-pointer"
        size="small"
      >
        <img src={BellIcon} alt="bell" width={24} height={24} />
      </Badge>
    </Popover>
  );
};

export default INotification;
