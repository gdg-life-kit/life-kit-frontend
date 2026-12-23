import { Image, ImageSource } from 'expo-image';
import { Tabs } from 'expo-router/js-tabs';
import { ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts } from '@/constants/theme';

// 피그마 Component 프레임의 Navigation_Bar (홈 / 현황 / 인계 / 마이페이지)
function tabIcon(source: ImageSource) {
  return function TabIcon({ color }: { color: ColorValue }) {
    return <Image source={source} style={{ width: 24, height: 24 }} tintColor={color as string} />;
  };
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.deepGreen,
        tabBarInactiveTintColor: colors.ink,
        // 기본 높이(49)는 12pt 라벨이 잘려서 피그마처럼 내용 영역을 60으로 둡니다.
        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingTop: 6,
          backgroundColor: colors.white,
          borderTopColor: colors.gray200,
        },
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 16, marginTop: 3 },
      }}
    >
      <Tabs.Screen name="home" options={{ title: '홈', tabBarIcon: tabIcon(require('@/assets/icons/tab-home.png')) }} />
      <Tabs.Screen name="status" options={{ title: '현황', tabBarIcon: tabIcon(require('@/assets/icons/tab-status.png')) }} />
      <Tabs.Screen
        name="transfer"
        options={{ title: '인계', tabBarIcon: tabIcon(require('@/assets/icons/tab-transfer.png')) }}
      />
      <Tabs.Screen
        name="mypage"
        options={{ title: '마이페이지', tabBarIcon: tabIcon(require('@/assets/icons/tab-mypage.png')) }}
      />
      {/* 알림은 탭 바를 보여주되 탭 버튼은 두지 않습니다 (홈 종 아이콘으로 진입) */}
      <Tabs.Screen name="notifications" options={{ href: null }} />
    </Tabs>
  );
}
