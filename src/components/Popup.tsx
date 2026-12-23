import { ReactNode } from 'react';
import { Modal, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { colors } from '@/constants/theme';

type Props = {
  visible: boolean;
  onClose: () => void;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

// 화면 가운데 흰 팝업 (요청 전송 후 / 거절 완료)
export function Popup({ visible, onClose, style, children }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.card, style]}>{children}</View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  card: {
    width: '100%',
    maxWidth: 353,
    borderRadius: 20,
    backgroundColor: colors.white,
  },
});
