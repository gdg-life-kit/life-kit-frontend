import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { CheckBox } from '@/components/CheckBox';
import { AppHeader } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const progress = { done: 1, total: 2 };

// 피그마: 03. 일반사용자 홈화면
export default function HomeScreen() {
  return (
    <Screen edges={['top']}>
      <AppHeader />

      <Text style={[textStyles.pageTitle, styles.greeting]}>안녕하세요!</Text>
      <Text style={styles.greetingSub}>오늘도 일상을 안전하게 지켜드릴게요.</Text>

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

        <View style={styles.checklist}>
          <View style={styles.checkRow}>
            <CheckBox checked />
            <Text style={[styles.checkTitle, styles.grow]}>생활 정보 등록</Text>
            <Text style={styles.checkDone}>완료</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.checkRow}>
            <CheckBox checked={false} />
            <View style={styles.grow}>
              <Text style={styles.checkTitle}>담당자 지정</Text>
              <Text style={styles.checkDescription}>비상 시 연락할 사람을 정해요</Text>
            </View>
            <Button title="지정하기" size="sm" onPress={() => router.push('/task-assignee')} />
          </View>
        </View>
      </View>

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>집을 비우시나요?</Text>
        <Text style={styles.heroSub}>담당자에게 돌봄과 관리를 안전하게 넘겨요.</Text>
        <Button
          title="인계 시작하기"
          variant="accent"
          size="md"
          style={styles.heroButton}
          onPress={() => router.push('/emergency-transfer')}
        />
      </View>

      <View style={styles.ongoing}>
        <TextField label="진행 중인 인계" placeholder="진행 중인 인계가 없습니다." editable={false} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  greeting: {
    marginTop: 16,
  },
  greetingSub: {
    marginTop: 8,
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.gray400,
  },
  readyCard: {
    marginTop: 20,
    paddingHorizontal: 19,
    paddingTop: 20,
    paddingBottom: 15,
    borderWidth: 1,
    borderColor: colors.gray200,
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
    backgroundColor: colors.beige,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 28,
    backgroundColor: colors.deepGreen,
  },
  checklist: {
    marginTop: 16,
  },
  checkRow: {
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
    marginVertical: 12,
    backgroundColor: colors.beige,
  },
  hero: {
    marginTop: 25,
    paddingHorizontal: 13,
    paddingTop: 20,
    paddingBottom: 18,
    borderRadius: 16,
    backgroundColor: colors.deepGreen,
  },
  heroTitle: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: colors.cream,
  },
  heroSub: {
    marginTop: 4,
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.heroSub,
  },
  heroButton: {
    marginTop: 20,
  },
  ongoing: {
    marginTop: 24,
  },
});
