import { Flex } from "antd";
import { CardSelect } from "components/card-select";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { reportDetailForm } from "../../store";
export const HeaderSelection = () => {
  const [form, setForm] = useAtom(reportDetailForm);
  return (
    <Flex align="center" wrap="wrap" gap={16}>
      <CardSelect
        label={"Он"}
        options={Array.from({ length: dayjs().year() - 1999 }, (_, i) => ({
          label: `${dayjs().year() - i}`,
          value: dayjs().year() - i,
        }))}
        value={form.year}
        onChange={(value) => setForm({ ...form, year: value })}
      />
      <CardSelect
        label={"Тайлант хугацаа"}
        options={[
          { label: "Хагас жил", value: 1 },
          { label: "Бүтэн жил", value: 2 },
        ]}
        onChange={(value) => setForm({ ...form, period: value })}
        value={form.period}
      />
    </Flex>
  );
};
