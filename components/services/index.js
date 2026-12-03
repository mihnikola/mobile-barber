
import { ScrollView, View } from "react-native";
import { useReservation } from "@/context/ReservationContext";
import useFetchServices from "./hooks/useFetchServices";
import { router, useLocalSearchParams } from "expo-router";
import { useLocalization } from "@/context/LocalizationContext";
import SharedItemServiceCard from "@/components/booking/SharedItemServiceCard";
import { coverImageAppointments } from "@/constants";
import HeaderCoverImageContainer from "@/components/layout/HeaderCoverImageContainer";
import { makeStyles } from "@/theme";
import { EmptyState, Loader } from "@/components/ui";
import { routes } from "@/lib/navigation/routes";

const MenuServices = () => {
  const styles = useStyles();
  const { reservation, flowReservation } =
    useReservation();
  const { serviceData, isLoading } = useFetchServices(reservation);
  const { backButton } = useLocalSearchParams();

  const funcDateTimeReservation = async (serviceData) => {
    const service = {
      serviceId: serviceData.id,
      serviceDuration: serviceData.duration,
      servicePrice: serviceData.price,
      name: serviceData.name,
      image: serviceData.image,
    };
    const result = await flowReservation(service, serviceData?.category);

    // No result (no extra services / unexpected response) → go straight to choosing a barber.
    if (result) {
      router.push({
        pathname: result.pathName,
        params: { categoryId: result.categoryId },
      });
    } else {
      router.push({ pathname: routes.booking.employees });
    }
  };

  const { localization } = useLocalization();

  return (
    <ScrollView style={styles.container}>
      <HeaderCoverImageContainer
        title={localization.SERVICES.title}
        step={1}
        image={coverImageAppointments}
        hidden={!backButton}
      />

      {serviceData.length === 0 && isLoading && <Loader />}
      {serviceData.length === 0 && !isLoading && (
        <EmptyState icon="scissors" title={localization.SERVICES.notAvailable} />
      )}

      {serviceData.length > 0 && !isLoading && (
        <View style={styles.contentContainer}>
          {serviceData?.map((item) => (
            <SharedItemServiceCard
              key={item.id}
              data={item}
              redirectHandler={funcDateTimeReservation}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
};

export default MenuServices;

const useStyles = makeStyles((colors) => ({
  container: { flex: 1, backgroundColor: colors.bg },
  contentContainer: { paddingTop: 4, paddingBottom: 16 },
}));


