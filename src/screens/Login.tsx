import React, { useState } from "react";
import { StyleSheet, ScrollView, Alert } from "react-native";
import { Block, Text, Input, Button } from "../components";
import { LinearGradient } from "expo-linear-gradient";

const Login = ({ navigation }: any) => {
  const [phone, setPhone] = useState("");
  const [mpin, setMpin] = useState("");

  const [phoneError, setPhoneError] = useState("");
  const [mpinError, setMpinError] = useState("");

  const handleLogin = () => {
    let valid = true;

    setPhoneError("");
    setMpinError("");

    // ✅ Mobile validation
    if (phone.length !== 10) {
      setPhoneError("Mobile number must be exactly 10 digits");
      valid = false;
    }

    // ✅ MPIN validation
    if (mpin.length !== 4 && mpin.length !== 6) {
      setMpinError("MPIN must be exactly 4 or 6 digits");
      valid = false;
    }

    if (!valid) return;

    // Dummy credentials
    if (phone === "9876543210" && mpin === "1234") {
      navigation.replace("AdminPanel");
    } else {
      Alert.alert("Invalid mobile number or MPIN");
    }
  };

  return (
    <LinearGradient
      colors={["#4e73df", "#7b2ff7"]}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
        }}
      >
        <Block style={styles.card}>
          {/* TITLE */}
          <Text bold size={24} center>
            Welcome Back
          </Text>

          <Text
            size={14}
            color="gray"
            center
            style={{ marginBottom: 20 }}
          >
            Login to your account
          </Text>

          {/* MOBILE */}
          <Text bold style={styles.label}>
            Mobile Number
          </Text>

          <Input
            placeholder="Enter your mobile number"
            keyboardType="numeric"
            maxLength={10}
            value={phone}
            onChangeText={(text: string) => {
              const cleaned = text.replace(/[^0-9]/g, "");
              setPhone(cleaned);
            }}
          />

          {phoneError !== "" && (
            <Text size={12} color="red" style={styles.errorText}>
              {phoneError}
            </Text>
          )}

          {/* MPIN */}
          <Text bold style={styles.label}>
            MPIN
          </Text>

          <Input
            placeholder="Enter MPIN"
            secureTextEntry
            keyboardType="numeric"
            maxLength={4}
            value={mpin}
            onChangeText={(text: string) => {
              const cleaned = text.replace(/[^0-9]/g, "");
              setMpin(cleaned);
            }}
          />

          {mpinError !== "" && (
            <Text size={12} color="red" style={styles.errorText}>
              {mpinError}
            </Text>
          )}

          {/* FORGOT MPIN */}
          <Text
            size={14}
            color="primary"
            style={{ marginTop: 10, textAlign: "right" }}
            onPress={() => navigation.navigate("ForgotMPIN")}
          >
            Forgot MPIN?
          </Text>

          {/* LOGIN BUTTON */}
          <Button
            color="lightblue"
            style={styles.button}
            onPress={handleLogin}
          >
            <Text bold color="black">
              LOGIN
            </Text>
          </Button>
        </Block>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 25,
    padding: 25,
    elevation: 6,
    marginTop: 180,
    marginBottom: 250,
  },
  label: {
    marginBottom: 5,
    marginTop: 15,
  },
  button: {
    borderRadius: 35,
    marginTop: 25,
  },
  errorText: {
    marginTop: 5,
  },
});

export default Login;