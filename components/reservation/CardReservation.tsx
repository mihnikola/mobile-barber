import { ScrollView } from "react-native";
import CardReservationItem from "./CardReservationItem";
import CardReservationPending from "./CardReservationPending";
import CardReservationRejected from "./CardReservationRejected";

const reservationComponents = {
  0: CardReservationItem,
  1: CardReservationRejected,
  2: CardReservationPending,
  
};

/** `inRejectedList`: this is the Rejected tab — pending items here are expired requests (B28/B29). */
const CardReservation = ({ reservations = [], redirectScreen, inRejectedList = false }) => (
  <ScrollView>
    {reservations.map((item) => {
      const Component = reservationComponents[item.status];

      if (!Component) return null;

      return (
        <Component key={item._id} item={item} redirectScreen={redirectScreen} inRejectedList={inRejectedList} />
      );
    })}
  </ScrollView>
);

export default CardReservation;
