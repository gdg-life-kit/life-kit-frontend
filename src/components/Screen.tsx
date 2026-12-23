import { ReactNode } from 'react';
import { ScrollView, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/theme';

type Props = {
  children: ReactNode;
  /** 화면 아래에 고정되는 영역 (완료 버튼, 안내 문구) */
  footer?: ReactNode;
  /** 탭 화면은 아래쪽 여백을 탭 바가 처리하므로 ['top']만 넘깁니다. */
  edges?: Edge[];
  /** 노란 원 장식: true = 오른쪽 위 + 왼쪽 아래, 'top' = 오른쪽 위만 */
  decor?: boolean | 'top';
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
};

export function Screen({ children, footer, edges = ['top', 'bottom'], decor, style, contentStyle }: Props) {
  return (
    <SafeAreaView style={[styles.safe, style]} edges={edges}>
      {decor && (
        <>
          <Circle style={styles.decorTop} />
          {decor !== 'top' && <Circle style={styles.decorBottom} />}
        </>
      )}
      <ScrollView
        contentContainerStyle={[styles.content, contentStyle]}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        {children}
      </ScrollView>
      {footer && <View style={styles.footer}>{footer}</View>}
    </SafeAreaView>
  );
}

function Circle({ style }: { style: ViewStyle }) {
  return (
    <View style={[styles.decorOuter, style]}>
      <View style={styles.decorInner} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: colors.cream,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  // 피그마 393×852 프레임 기준 위치
  decorOuter: {
    position: 'absolute',
    pointerEvents: 'none',
    width: 260,
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 130,
    backgroundColor: colors.decorOuter,
  },
  decorInner: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.decorInner,
  },
  decorTop: {
    top: -82,
    right: -100,
  },
  decorBottom: {
    bottom: -21,
    left: -99,
  },
});
