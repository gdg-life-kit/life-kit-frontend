import { Image, ImageSource } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppHeader } from '@/components/Header';
import { MenuCard } from '@/components/MenuCard';
import { Screen } from '@/components/Screen';
import { Switch } from '@/components/Switch';
import { colors, fonts, textStyles } from '@/constants/theme';

// 피그마: 04. 마이 페이지
// 디자인이 아직 없는 메뉴는 onPress 없이 둡니다.
export default function MyPageScreen() {
  const [notification, setNotification] = useState(true);

  return (
    <Screen edges={['top']}>
      <AppHeader />
      <Text style={[textStyles.pageTitle, styles.title]}>마이페이지</Text>

      <SectionTitle icon={require('@/assets/icons/info.png')} title="생활 정보 관리" />
      <MenuCard
        items={[
          {
            icon: require('@/assets/icons/pet.png'),
            title: '반려동물 정보',
            description: '이름, 종류, 사료 위치, 질병 및 복용 약',
            onPress: () => router.push('/life-info'),
          },
          {
            icon: require('@/assets/icons/house.png'),
            title: '주거 관리 정보',
            description: '출입 방법, 쓰레기 배출, 공과금 확인',
          },
          {
            icon: require('@/assets/icons/payment.png'),
            title: '계약•납부 일정',
            description: '월세, 관리비, 공과금 납부일 관리',
          },
        ]}
      />

      <SectionTitle icon={require('@/assets/icons/account.png')} title="계정 및 연결 관리" />
      <MenuCard
        items={[
          {
            icon: require('@/assets/icons/user-profile.png'),
            title: '내 정보 관리',
            description: '이름, 휴대폰 번호, 비밀번호 변경',
          },
          {
            icon: require('@/assets/icons/siren.png'),
            title: '비상 대리인 관리',
            description: '대리인 확인 및 연결 상태 관리',
            onPress: () => router.push('/emergency-transfer'),
          },
          {
            icon: require('@/assets/icons/assignee.png'),
            title: '업무 및 담당자 관리',
            description: '등록된 업무와 담당자 정보 수정',
            onPress: () => router.push('/task-assignee'),
          },
        ]}
      />

      <SectionTitle icon={require('@/assets/icons/setting.png')} title="서비스 설정" />
      <MenuCard
        items={[
          {
            icon: require('@/assets/icons/schedule.png'),
            title: '정보 공유 기간 관리',
            // 피그마 문구 그대로 (반려동물 정보 설명이 복사된 것으로 보여 디자이너 확인 필요)
            description: '이름, 종류, 사료 위치, 질병 및 복용 약',
            onPress: () => router.push('/share-settings'),
          },
          {
            icon: require('@/assets/icons/alarm.png'),
            title: '알림 설정',
            description: '공유 기간 만료 및 인계 알림',
            right: <Switch value={notification} onValueChange={setNotification} accessibilityLabel="알림 설정" />,
          },
          {
            icon: require('@/assets/icons/security.png'),
            title: '개인 정보 및 보안',
            description: '정보 열람 기록 및 권한 관련 안내',
          },
        ]}
      />

      <SectionTitle icon={require('@/assets/icons/more.png')} title="기타" />
      <View style={styles.actions}>
        <ActionRow icon={require('@/assets/icons/terms.png')} title="이용약관 및 개인정보 처리방침" />
        <ActionRow icon={require('@/assets/icons/logout.png')} title="로그아웃" onPress={() => router.replace('/')} />
        <ActionRow icon={require('@/assets/icons/person-delete.png')} title="회원 탈퇴" danger />
      </View>
    </Screen>
  );
}

function SectionTitle({ icon, title }: { icon: ImageSource; title: string }) {
  return (
    <View style={styles.section}>
      <Image source={icon} style={styles.icon} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

type ActionRowProps = {
  icon: ImageSource;
  title: string;
  danger?: boolean;
  onPress?: () => void;
};

function ActionRow({ icon, title, danger, onPress }: ActionRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.actionRow, danger && styles.actionRowDanger]}
    >
      <Image source={icon} style={styles.icon} />
      <Text style={[styles.actionTitle, danger && styles.actionTitleDanger]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 20,
    marginBottom: 8,
  },
  section: {
    marginTop: 10,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.deepGreen,
  },
  icon: {
    width: 24,
    height: 24,
  },
  actions: {
    gap: 8,
  },
  actionRow: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: colors.sand,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  actionRowDanger: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerBg,
  },
  actionTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
  },
  actionTitleDanger: {
    color: colors.danger,
  },
});
