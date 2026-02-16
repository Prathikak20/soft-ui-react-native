import React, { useEffect, useState } from "react";
import { StyleSheet, ScrollView, Alert } from "react-native";
import { Block, Text, Input, Button } from "../components";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";

const OTP = ({ navigation }: any) => {
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(20);
  const [expired, setExpired] = useState(false);

  // 🔹 Generate random 6 digit OTP
  const generateOtp = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setTimer(20);
    setExpired(false);
    setOtp("");
  };

  // 🔹 Generate OTP on load
  useEffect(() => {
    generateOtp();
  }, []);

  // 🔹 Countdown Logic
  useEffect(() => {
    if (expired) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [expired]);

  const handleVerify = () => {
    if (expired) {
      Alert.alert("OTP expired. Please resend.");
      return;
    }

    if (otp === generatedOtp) {
      navigation.navigate("SetMPIN");
    } else {
      Alert.alert("Invalid OTP");
    }
  };

  const handleResend = () => {
    generateOtp();
    Alert.alert("New OTP generated");
  };

  return (
    <LinearGradient
      colors={["#4e73df", "#7b2ff7"]}
      style={styles.gradient}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Block style={styles.card}>
          <Text bold size={24} center>
            OTP Verification
          </Text>

          <Text
            size={14}
            color="gray"
            center
            style={{ marginTop: 20, marginBottom: 20 }}
          >
            Enter the OTP sent to your mobile
          </Text>

          {/* OTP DISPLAY CARD */}
          <Block style={styles.otpCard}>
            <Text semibold size={16}>
              OTP: {generatedOtp}
            </Text>

            <Block row align="center" marginTop={8}>
              <MaterialIcons
                name="access-time"
                size={18}
                color={expired ? "#ff4d4f" : "#555"}
                style={{ marginRight: 5 }}
              />
              <Text size={13} color={expired ? "red" : "gray"}>
                {expired ? "OTP Expired" : `Expires in ${timer}s`}
              </Text>
            </Block>
          </Block>

          {/* OTP INPUT */}
          <Text bold style={styles.label}>
            Enter OTP
          </Text>

          <Input
            placeholder="Enter 6 digit OTP"
            keyboardType="numeric"
            maxLength={6}
            value={otp}
            onChangeText={(text: string) => {
              const cleaned = text.replace(/[^0-9]/g, "");
              setOtp(cleaned);
            }}
          />

          {/* VERIFY BUTTON */}
          <Button
            color={expired ? "gray" : "lightblue"}
            style={styles.button}
            disabled={expired}
            onPress={handleVerify}
          >
            <Text bold color="black">
              Verify OTP
            </Text>
          </Button>

          <Text
            center
            color="primary"
            style={{ marginTop: 15 }}
            onPress={handleResend}
          >
            Resend OTP
          </Text>

          <Text
            center
            color="primary"
            style={{ marginTop: 10 }}
            onPress={() => navigation.navigate("Login")}
          >
            Back to Login
          </Text>
        </Block>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 25,
    elevation: 8,
    marginTop: 180,
    marginBottom: 250,
  },
  otpCard: {
    backgroundColor: "#f5f7ff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: "center",
    elevation: 4,
  },
  label: {
    marginTop: 15,
    marginBottom: 5,
  },
  button: {
    marginTop: 25,
    borderRadius: 40,
  },
});

export default OTP;