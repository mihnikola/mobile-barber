import { View } from "react-native";
import { isExpiredPending } from "@/lib/date";
import React, { useEffect } from "react";
import CardNoReservation from "@/components/reservation/CardNoReservation";
import CardReservation from "./CardReservation";
import { useLocalization } from "@/context/LocalizationContext";
import { useAppointment } from "@/context/AppointmentContext";
import { coverImageAppointments } from "@/constants";
import HeaderCoverImageContainer from "@/components/layout/HeaderCoverImageContainer";
import { makeStyles } from "@/theme";
import { router } from "expo-router";
import { routes } from "@/lib/navigation/routes";
import type { ApiRecord } from "@/context/types";
import { Loader } from "@/components/ui";

const AppointmentsComponent = () => {
  const styles = useStyles();
  const {
    isLoading,
    getReservationsData,
    reservations,
    active,
  } = useAppointment();
  const { localization } = useLocalization();

  /** Open appointment details (moved out of AppointmentContext, Phase 4b). */
  const detailsReservation = (item: ApiRecord) => {
    router.push({
      pathname: routes.appointments.details,
      params: {
        itemId: item._id,
        past: item?.past,
        rating: item?.rating,
        status: item.status,
        // same rule as the card badge (B29): details show "expired" only when the list did
        expired: isExpiredPending(item, { inRejectedList: active === "rejected" }) ? "1" : undefined,
      },
    });
  };

  useEffect(() => {
    if (active) {
      getReservationsData(active);
    }
  }, [active]);

  return (
    <View style={styles.container}>
      <HeaderCoverImageContainer
        title={localization.APPOINTMENTS.title}
        image={coverImageAppointments}
        hidden
        status
      />

      {isLoading && <Loader />}

      {!isLoading && reservations?.length ? (
        <CardReservation
          reservations={reservations}
          redirectScreen={detailsReservation}
          inRejectedList={active === "rejected"}
        />
      ) : (
        !isLoading && <CardNoReservation />
      )}
    </View>
  );
};

export default AppointmentsComponent;

const useStyles = makeStyles((colors) => ({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
}));
