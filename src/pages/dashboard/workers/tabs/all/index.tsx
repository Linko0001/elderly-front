import moment from "moment";
import { CardData } from "service/workers";
import List from "../../components/list";
type AllType = {
  data: CardData[];
};

const All: React.FC<AllType> = ({ data }) => {
  return (
    <div>
      {data?.map((card, key) => (
        <List
          key={key}
          image={card?.image}
          phone={card?.phone}
          name={card?.name}
          email={card?.email}
          surname={card?.surname}
          registrationNumber={card?.registrationNumber}
          state={card?.state}
          date={moment(card?.date).format("l")}
          id={card.id}
        />
      ))}
    </div>
  );
};

export default All;
