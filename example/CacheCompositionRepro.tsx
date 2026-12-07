import LottieView from "lottie-react-native";
import React, { useState } from "react";
import { Button, SafeAreaView, StyleSheet, Text, View } from "react-native";

// One embedded 2000x1500 PNG, about 12 MB once decoded to an ARGB_8888 bitmap.
const largeImageAnimation = require("./animations/LargeImage.json");

const CacheCompositionRepro: React.FC = () => {
  const [mounted, setMounted] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <Text testID="state">{mounted ? "mounted" : "unmounted"}</Text>
      <View style={styles.buttons}>
        <Button
          testID="toggle"
          title={mounted ? "Unmount" : "Mount"}
          onPress={() => setMounted((value) => !value)}
        />
      </View>
      {mounted && (
        <LottieView
          source={largeImageAnimation}
          cacheComposition={false}
          autoPlay
          loop
          style={styles.lottie}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  buttons: { marginVertical: 16 },
  lottie: { width: 320, height: 240 },
});

export default CacheCompositionRepro;
