import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { CheckBox } from '@/components/CheckBox';
import { AppHeader } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { colors, fonts } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const userName = '민지';
const progress = { done: 1, total: 2 };

// 피그마: 03. 일반사용자 홈화면 (286:1960, 새 버전)
export default function HomeScreen() {
  return (
    <Screen edges={['top']} style={styles.screen}>
      <AppHeader />

      <Text style={styles.greeting}>
        {userName}님,{'\n'}안녕하세요!
      </Text>
      <Text style={styles.greetingSub}>오늘도 일상을 안전하게 지켜드릴게요.</Text>

      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.heroTitle}>집을 비우시나요?</Text>
            <Text style={styles.heroSub}>담당자에게 돌봄과 관리를 안전하게 넘겨요.</Text>
          </View>
          <Image source={require('@/assets/images/home-hero.png')} style={styles.heroImage} />
        </View>
        <Button
          title="인계 시작하기"
          size="md"
          style={styles.heroButton}
          onPress={() => router.push('/emergency-transfer')}
        />
      </View>

      <View style={styles.readyCard}>
        <View style={styles.readyHeader}>
          <Text style={styles.readyTitle}>준비 상태</Text>
          <Text style={styles.readyCount}>
            {progress.done} / {progress.total} 완료
          </Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${(progress.done / progress.total) * 100}%` }]} />
        </View>

        <View style={styles.checkRow}>
          <CheckBox checked />
          <Text style={[styles.checkTitle, styles.grow]}>생활 정보 등록</Text>
          <Text style={styles.checkDone}>완료</Text>
        </View>
        <View style={styles.divider} />
        <View style={[styles.checkRow, styles.afterDivider]}>
          <CheckBox checked={false} />
          <View style={styles.grow}>
            <Text style={styles.checkTitle}>담당자 지정</Text>
            <Text style={styles.checkDescription}>비상 시 연락할 사람을 정해요</Text>
          </View>
          <Button
            title="지정하기"
            size="sm"
            style={styles.assignButton}
            onPress={() => router.push('/task-assignee')}
          />
        </View>
      </View>

      <View style={styles.ongoing}>
        <TextField
          label="진행 중인 인계"
          placeholder="진행 중인 인계가 없습니다."
          placeholderTextColor={colors.gray600}
          style={styles.ongoingInput}
          editable={false}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.homeBg,
  },
  greeting: {
    marginTop: 16,
    fontFamily: fonts.bold,
    fontSize: 32,
    lineHeight: 38,
    color: colors.ink,
  },
  greetingSub: {
    marginTop: 8,
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.gray400,
  },
  hero: {
    marginTop: 34,
    // 피그마 값 그대로 (버튼이 오른쪽으로 11px 덜 깁니다)
    paddingLeft: 11,
    paddingRight: 22,
    paddingTop: 14,
    paddingBottom: 17,
    borderRadius: 12,
    backgroundColor: colors.cream,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroTitle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 23,
    color: colors.gray600,
  },
  heroSub: {
    marginTop: 4,
    fontFamily: fonts.semiBold,
    fontSize: 12,
    lineHeight: 14,
    color: colors.gray500,
  },
  // 내보낸 PNG가 3배율이라 픽셀 크기 / 3 = 화면 크기입니다.
  heroImage: {
    width: 218 / 3,
    height: 179 / 3,
  },
  heroButton: {
    marginTop: 19,
    backgroundColor: colors.leaf,
  },
  readyCard: {
    marginTop: 24,
    paddingLeft: 18,
    paddingRight: 15,
    paddingTop: 19,
    paddingBottom: 20,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  readyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  readyTitle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    color: colors.ink,
  },
  readyCount: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.deepGreen,
  },
  track: {
    height: 8,
    marginTop: 8,
    borderRadius: 28,
    backgroundColor: colors.leafTrack,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 28,
    backgroundColor: colors.leaf,
  },
  checkRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  grow: {
    flex: 1,
  },
  checkTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.ink,
  },
  checkDone: {
    marginRight: 15,
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.gray400,
  },
  checkDescription: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.gray400,
  },
  divider: {
    height: 1,
    marginTop: 12,
    backgroundColor: colors.beige,
  },
  afterDivider: {
    marginTop: 8,
  },
  assignButton: {
    width: 80,
  },
  ongoing: {
    marginTop: 24,
  },
  ongoingInput: {
    paddingHorizontal: 12,
    borderWidth: 0,
  },
});
