import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useBuildings } from '../../contexts/BuildingContext';
import AppHeader from '../../components/AppHeader';
import { useTabBarSpace } from '../../components/TabBar';
import SummaryModal from '../../components/SummaryModal';
import CampusMap from '../../components/CampusMap';
import RoutePickerModal from '../../components/RoutePickerModal';
import { Button, Icon, Text } from '../../components/ui';
import { getAllRoutes } from '../../services/routeService';
import { palette } from '../../constants/theme';

const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

export default function HomeScreen() {
  const router = useRouter();
  const tabBarSpace = useTabBarSpace();
  const { unlockedScannableCount, totalScannableCount, activeRouteId, setActiveRouteId } = useBuildings();
  const [showSummaryPopup, setShowSummaryPopup] = React.useState(false);
  const [buildingId, setBuildingId] = React.useState('');
  const [showRoutePicker, setShowRoutePicker] = React.useState(false);

  const progress = (
    <View
      accessible
      accessibilityLabel={`${unlockedScannableCount} of ${totalScannableCount} buildings found`}
      className="flex-row items-center gap-2 px-5"
    >
      <Icon name="unlock" size={16} color={palette.white} />
      <Text variant="label" color="white">{unlockedScannableCount} / {totalScannableCount}</Text>
    </View>
  );

  return (
    <View className="flex-1 bg-white">
      <AppHeader title="CMU Explorer" action={progress} />

      <View className="flex-row gap-3 border-b border-steel p-4">
        <Button
          label="Routes"
          variant="outline"
          icon="signpost-split"
          className="flex-[2]"
          onPress={() => { tap(); setShowRoutePicker(true); }}
        />
        <Button
          label="Ask a Question"
          icon="chat-dots"
          className="flex-[3]"
          onPress={() => { tap(); router.navigate('/chat'); }}
        />
      </View>

      {/* Fills the rest of the screen, running under the tab bar */}
      <CampusMap
        activeRouteId={activeRouteId}
        bottomInset={tabBarSpace}
        onBuildingPress={(id) => {
          tap();
          setBuildingId(id);
          setShowSummaryPopup(true);
        }}
      />

      <SummaryModal
        visible={showSummaryPopup}
        onClose={() => setShowSummaryPopup(false)}
        building_id={buildingId}
        isNewUnlock={false}
      />

      <RoutePickerModal
        visible={showRoutePicker}
        onClose={() => setShowRoutePicker(false)}
        routes={getAllRoutes()}
        activeRouteId={activeRouteId}
        onSelect={setActiveRouteId}
      />
    </View>
  );
}
