import messaging from "@react-native-firebase/messaging";
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function App() {
  const [locked, setLocked] = useState(false);
   const [fcmToken, setFcmToken] = useState("");


   useEffect(() => {
    // Request permission
    messaging()
      .requestPermission()
      .then(authStatus => console.log("Auth status:", authStatus));

    // Get FCM token
    messaging()
      .getToken()
      .then(token => {
        console.log("User FCM token:", token);
        setFcmToken(token);
      });
      
  useEffect(() => {
    messaging().onMessage(async (remoteMessage) => {
      const cmd = remoteMessage.data.command;

      if (cmd === "LOCK") setLocked(true);
      if (cmd === "UNLOCK") setLocked(false);
    });
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {locked ? <View style={styles.blackScreen} /> :
        <View style={styles.mainScreen}>
          <Text style={{ fontSize: 22 }}>User App Running</Text>
        </View>}
    </View>
  );
}

const styles = StyleSheet.create({
  blackScreen: {
    flex: 1,
    backgroundColor: "black",
  },
  mainScreen: { flex: 1, alignItems: "center", justifyContent: "center" }
});
