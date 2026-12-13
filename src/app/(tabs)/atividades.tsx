import { StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ActivityList from "../../components/activityList";
import HeaderActions from "../../components/headerActions";
import TabPageTitle from "../../components/tabPageTitle";
import { styles } from "../../styles/tabs/chatbot.styles";

export default function ActivitiesScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.pageHeader}>
        <TabPageTitle title="Atividades" />
        <HeaderActions />
      </View>

      <ActivityList />
    </SafeAreaView>
  );
}