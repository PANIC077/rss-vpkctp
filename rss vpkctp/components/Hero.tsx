import React from "react";
import { StyleSheet, View, Text, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import Button from "./Button";
import { useAppTheme } from "@/hooks/useAppTheme";

interface HeroProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  buttonText: string;
  onButtonPress: () => void;
}

const { width } = Dimensions.get("window");

export default function Hero({
  title,
  subtitle,
  imageUrl,
  buttonText,
  onButtonPress,
}: HeroProps) {
  const { colors } = useAppTheme();
  
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        contentFit="cover"
      />
      <LinearGradient
        colors={["rgba(0,0,0,0.1)", "rgba(0,0,0,0.7)"]}
        style={styles.gradient}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <Button
          title={buttonText}
          onPress={onButtonPress}
          variant="primary"
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 400,
    width: width,
    position: "relative",
  },
  image: {
    ...StyleSheet.absoluteFillObject,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#ffffff",
    marginBottom: 24,
    opacity: 0.9,
  },
  button: {
    alignSelf: "flex-start",
  },
});