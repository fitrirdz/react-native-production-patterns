import { useNetworkStatus } from "@/hooks/use-network-status";
import { Text, View } from "react-native";
import Animated, { Easing, Keyframe } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";

export const OfflineBanner = () => {
  const { isConnected, setIsConnected } = useNetworkStatus();
  const insets = useSafeAreaInsets();
  if (isConnected) return null;

  const slideDownKeyframe = new Keyframe({
    0: {
      transform: [{ translateY: -100 }],
      opacity: 0,
    },
    100: {
      transform: [{ translateY: 0 }],
      opacity: 1,
      easing: Easing.out(Easing.exp),
    },
  });

  const slideUpKeyframe = new Keyframe({
    0: {
      transform: [{ translateY: 0 }],
      opacity: 1,
    },
    100: {
      transform: [{ translateY: -100 }],
      opacity: 0,
      easing: Easing.out(Easing.exp),
    },
  });

  return (
    <View
      style={{
        position: "absolute",
        top: insets.top,
        left: 30,
        right: 30,
        zIndex: 9999,
      }}
    >
      <Animated.View
        entering={slideDownKeyframe.duration(500).withCallback((finished) => {
          "worklet";
          if (finished) {
            scheduleOnRN(setIsConnected, true);
          }
        })}
        exiting={slideUpKeyframe.duration(500)}
        style={{
          backgroundColor: "red",
          padding: 10,
          borderRadius: 5,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          No Internet Connection
        </Text>
      </Animated.View>
    </View>
  );
};
