import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { LayoutAnimation, Pressable, StyleSheet, View } from 'react-native';

import { IconSymbol } from '@/components/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const COMPACT_ASPECT_RATIO = 1.45;
const EXPANDED_ASPECT_RATIO = 0.85;

export function CameraPreviewBox() {
  const theme = useTheme();
  const [permission, requestPermission] = useCameraPermissions({ request: true });
  const [expanded, setExpanded] = useState(false);

  function handlePress() {
    if (!permission?.granted) {
      requestPermission();
      return;
    }
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded((current) => !current);
  }

  return (
    <View
      style={[
        styles.cameraBox,
        { aspectRatio: expanded ? EXPANDED_ASPECT_RATIO : COMPACT_ASPECT_RATIO },
      ]}>
      {permission?.granted ? (
        <CameraView style={StyleSheet.absoluteFill} facing="back" />
      ) : (
        <View style={styles.permissionFallback}>
          <IconSymbol name="camera" size={28} color="rgba(255,255,255,0.5)" />
          <ThemedText style={styles.permissionText}>Camera access needed</ThemedText>
        </View>
      )}

      <View style={[styles.corner, styles.cornerTopLeft, { borderColor: theme.accent }]} />
      <View style={[styles.corner, styles.cornerTopRight, { borderColor: theme.accent }]} />
      <View style={[styles.corner, styles.cornerBottomLeft, { borderColor: theme.accent }]} />
      <View style={[styles.corner, styles.cornerBottomRight, { borderColor: theme.accent }]} />

      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          expanded ? styles.tapOverlayBottom : styles.tapOverlayCenter,
          pressed && styles.pressed,
        ]}>
        <View style={styles.cameraIconCircle}>
          <IconSymbol name="camera" size={26} color="#FFFFFF" />
        </View>
        <ThemedText style={styles.tapToScan}>
          {expanded ? 'Tap to shrink' : 'Tap to scan'}
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  cameraBox: {
    borderRadius: Spacing.four,
    backgroundColor: '#141414',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  permissionFallback: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  permissionText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
  },
  tapOverlayCenter: {
    alignItems: 'center',
    gap: Spacing.two,
  },
  tapOverlayBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: Spacing.four,
    alignItems: 'center',
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.75,
  },
  cameraIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
    backgroundColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tapToScan: {
    color: '#FFFFFF',
    fontSize: 13,
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderWidth: 2.5,
  },
  cornerTopLeft: {
    top: Spacing.three,
    left: Spacing.three,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: Spacing.two,
  },
  cornerTopRight: {
    top: Spacing.three,
    right: Spacing.three,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: Spacing.two,
  },
  cornerBottomLeft: {
    bottom: Spacing.three,
    left: Spacing.three,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: Spacing.two,
  },
  cornerBottomRight: {
    bottom: Spacing.three,
    right: Spacing.three,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: Spacing.two,
  },
});
