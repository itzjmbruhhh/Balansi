import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ModalSheetProps = {
  children?: React.ReactNode;
  onClose: () => void;
  title: string;
  visible: boolean;
};

export default function ModalSheet({
  children,
  onClose,
  title,
  visible,
}: ModalSheetProps) {
  const reduceMotion = useReducedMotion();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const bottomOverflow = Math.max(insets.bottom, 24);
  const [backdropOpacity] = useState(() => new Animated.Value(0));
  const [sheetOffset] = useState(() => new Animated.Value(height));
  const isClosing = useRef(false);

  useEffect(() => {
    if (!visible) return;

    isClosing.current = false;
    backdropOpacity.stopAnimation();
    sheetOffset.stopAnimation();

    if (reduceMotion) {
      backdropOpacity.setValue(1);
      sheetOffset.setValue(0);
      return;
    }

    const openingAnimation = Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 180,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(sheetOffset, {
        toValue: 0,
        duration: 260,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    openingAnimation.start();
    return () => openingAnimation.stop();
  }, [backdropOpacity, height, reduceMotion, sheetOffset, visible]);

  const closeWithAnimation = () => {
    if (isClosing.current) return;
    isClosing.current = true;
    backdropOpacity.stopAnimation();
    sheetOffset.stopAnimation();

    if (reduceMotion) {
      onClose();
      return;
    }

    Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 160,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(sheetOffset, {
        toValue: height,
        duration: 220,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) onClose();
      else isClosing.current = false;
    });
  };

  return (
    <Modal
      animationType="none"
      navigationBarTranslucent
      onRequestClose={closeWithAnimation}
      presentationStyle="overFullScreen"
      statusBarTranslucent
      transparent
      visible={visible}
    >
      <View className="component-modal-backdrop">
        <Animated.View
          className="component-modal-scrim"
          style={{ opacity: backdropOpacity }}
        >
          <Pressable
            accessibilityLabel={`Dismiss ${title}`}
            accessibilityRole="button"
            className="component-modal-scrim-dismiss"
            onPress={closeWithAnimation}
          />
        </Animated.View>
        <Animated.View
          style={{
            marginBottom: -bottomOverflow,
            transform: [{ translateY: sheetOffset }],
          }}
        >
          <View
            accessibilityViewIsModal
            className="component-modal-sheet"
          >
            <View className="component-modal-header">
              <Text
                accessibilityRole="header"
                className="component-modal-title"
              >
                {title}
              </Text>
              <Pressable
                accessibilityLabel={`Close ${title}`}
                accessibilityRole="button"
                className="component-modal-close"
                onPress={closeWithAnimation}
              >
                <Text className="component-modal-close-label">×</Text>
              </Pressable>
            </View>
            <View className="component-modal-content">{children}</View>
            <View
              className="component-modal-bottom-inset"
              style={{ height: bottomOverflow }}
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
