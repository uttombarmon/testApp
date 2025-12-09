import React, { Component } from "react";
import { Image, Text, View } from "react-native";

export default class profile extends Component {
  render() {
    return (
      <View style={{ flex: 1, alignItems: "center" }}>
        <View
          style={{
            width: "100%",
            height: "20%",
            backgroundColor: "black",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Image
            source={require("../assets/images/favicon.png")}
            style={{ width: 100, height: 100 }}
          ></Image>
        </View>
        <Text>profile</Text>
      </View>
    );
  }
}
