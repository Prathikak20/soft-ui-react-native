import React, { useState } from "react";
import { StyleSheet, ScrollView, Alert } from "react-native";
import { Block, Text, Input, Button } from "../components";
import { LinearGradient } from "expo-linear-gradient";

const ForgotMPIN = ({ navigation }: any) => {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSendOtp = () => {
    setError("");

    // ✅ Validate 10 digits
    if (phone.length !== 10) {
      setError("Mobile number must be exactly 10 digits");
      return;
    }

    // Navigate if valid
    navigation.navigate("OTP");
  };

  return (
    <LinearGradient
      colors={["#4e73df", "#7b2ff7"]}
      style={styles.gradient}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Block style={styles.card}>
          <Text bold size={24} center>
            Forgot MPIN
          </Text>

          <Text
            size={14}
            color="gray"
            center
            style={{ marginBottom: 20 }}
          >
            Enter your registered mobile number to receive OTP
          </Text>

          <Text bold style={styles.label}>
            Registered Mobile Number
          </Text>

          <Input
            placeholder="Enter mobile number"
            keyboardType="numeric"
            maxLength={10}
            value={phone}
            onChangeText={(text: string) => {
              const cleaned = text.replace(/[^0-9]/g, "");
              setPhone(cleaned);
            }}
          />

          {error !== "" && (
            <Text size={12} color="red" style={{ marginTop: 5 }}>
              {error}
            </Text>
          )}

          <Button
            color="lightblue"
            style={styles.button}
            onPress={handleSendOtp}
          >
            <Text bold color="black">
              Send OTP
            </Text>
          </Button>

          <Text
            color="primary"
            center
            style={{ marginTop: 20 }}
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
    marginTop: 120,
    marginBottom: 120,
  },
  label: {
    marginTop: 15,
    marginBottom: 5,
  },
  button: {
    borderRadius: 35,
    marginTop: 20,
  },
});

export default ForgotMPIN;