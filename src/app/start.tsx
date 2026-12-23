import { Image, ImageSource } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { LogoHero } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { colors, fonts } from '@/constants/theme';

// 피그마: 00 · 계정 시작
export default function AccountStartScreen() {
  return (
    <Screen decor footer={<Text style={styles.footer}>이미 일반 회원이면 쓰던 계정으로 대리인을 맡을 수 있어요.</Text>}>
      <View style={styles.hero}>
        <LogoHero>
          <Text style={{ color: colors.yellow }}>비상상황</Text>에도,{' '}
          <Text style={{ color: colors.deepGreen }}>내 일상</Text>은 계속될 수 있도록
        </LogoHero>
      </View>

      <Text style={styles.title}>회원가입</Text>
      <View style={styles.cards}>
        <RoleCard
          icon={require('@/assets/icons/role-member.png')}
          title="일반 회원으로 가입"
          description="내 비상 대리인과 맡길 업무를 미리 정해요"
          onPress={() => router.push('/signup')}
        />
        <RoleCard
          icon={require('@/assets/icons/role-proxy.png')}
          title="대리인 가입"
          description="연결된 사람의 비상 인계를 맡아요"
          onPress={() => router.push('/proxy-verify')}
        />
      </View>

      <Button title="로그인" variant="outline" style={styles.login} onPress={() => router.push('/login')} />
    </Screen>
  );
}

type RoleCardProps = {
  icon: ImageSource;
  title: string;
  description: string;
  onPress?: () => void;
};

function RoleCard({ icon, title, description, onPress }: RoleCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Image source={icon} style={styles.cardIcon} />
      <View style={styles.cardTexts}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
      <Image source={require('@/assets/icons/chevron-right.png')} style={styles.chevron} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginTop: 51,
  },
  title: {
    marginTop: 50,
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 29,
    color: colors.title,
  },
  cards: {
    marginTop: 10,
    gap: 16,
  },
  card: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingLeft: 19,
    paddingRight: 21,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
  },
  // 피그마 126:268: 누른 카드는 민트 배경 + 초록 테두리
  cardPressed: {
    borderColor: colors.deepGreen,
    backgroundColor: colors.mint,
  },
  cardIcon: {
    width: 40,
    height: 40,
  },
  cardTexts: {
    flex: 1,
    gap: 8,
  },
  cardTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.ink,
  },
  cardDescription: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.gray400,
  },
  chevron: {
    width: 26 / 3,
    height: 14,
  },
  login: {
    marginTop: 20,
  },
  footer: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.slate,
    textAlign: 'center',
  },
});
