import { BsArrowDown, BsArrowUp } from "react-icons/bs";

interface MovementProps {
  data: MovementItemProps[];
}

export interface MovementItemProps {
  title: string;
  value: number;
  change: number;
  color: string;
  key: string;
}

const calculateWidth = (value: number, total: number) => {
  return (value / total) * 100;
};

const Movement = ({ data }: MovementProps) => {
  const total = data.reduce((acc, item) => acc + item.value, 0);
  return (
    <div className=" space-y-4">
      <div className="grid grid-cols-4 gap-4">
        {data.map((item) => (
          <div key={item.key} className="flex flex-col justify-start">
            <h3 className="text-sm font-medium text-gray-500">{item.title}</h3>
            <div className="flex items-end gap-1">
              <div
                className="h-6 mb-2"
                style={{
                  borderRight: `4px solid ${item.color}`,
                }}
              />
              <p className="text-3xl font-bold text-[#144E5A] p-0 m-0">
                {item.value}
              </p>

              <span
                className={`text-sm font-medium mb-1 flex items-center ${
                  item.change >= 0 ? `text-green-500` : `text-red-500`
                }`}
              >
                {item.change >= 0 ? <BsArrowUp /> : <BsArrowDown />}

                {item.change >= 0 ? `${item.change}%` : `${item.change}%`}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="w-full flex rounded-md overflow-hidden">
        {data.map((item, index) => {
          const length = calculateWidth(item.value, total);
          return (
            <div
              key={`mov-${index}`}
              style={{
                width: `${length}%`,
                height: "8px",
                backgroundColor: item.color,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Movement;
