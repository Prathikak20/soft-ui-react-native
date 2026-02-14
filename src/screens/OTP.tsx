import React, { useState } from "react";
import { StyleSheet, ScrollView, Alert } from "react-native";
import { Block, Text, Input, Button } from "../components";
import { LinearGradient } from "expo-linear-gradient";

const OTP = ({ navigation }: any) => {
  const [otp, setOtp] = useState("");

  const DUMMY_OTP = "123456";

  const handleVerify = () => {
    if (otp === DUMMY_OTP) {
      navigation.navigate("SetMPIN");
    } else {
      Alert.alert("Invalid OTP");
    }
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
            style={{ marginBottom: 20,   marginTop: 20 }}
          >
            Enter the OTP sent to your mobile
          </Text>

          {/* Dummy OTP display (for now) */}
          <Text center color="primary" style={{ marginBottom: 10 }}>
            Demo OTP: 123456
          </Text>

          <Text bold style={styles.label}>
            Enter OTP
          </Text>

          <Input
            placeholder="Enter 6 digit OTP"
            keyboardType="numeric"
            maxLength={6}
            onChangeText={setOtp}
          />

          <Button
            color="lightblue"
            style={styles.button}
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
            onPress={() => Alert.alert("OTP Resent")}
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
    marginTop: 120, // Push card down from top
    marginBottom: 120, // Add bottom margin for better spacing on smaller screens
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
