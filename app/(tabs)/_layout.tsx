import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#111827",
        },

        headerTintColor: "#fff",

        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20,
        },

        tabBarStyle: {
          backgroundColor: "#111827",
          borderTopWidth: 0,
          height: 70,
          paddingBottom: 10,
        },

        tabBarActiveTintColor: "#ff6b57",
        tabBarInactiveTintColor: "##888",
      }

      }
     >

      <Tabs.Screen
      name="index"
      options={{
        title: "Home",

        tabBarIcon: ({ color, size}) => (
          <Ionicons
          name="home"
          size={size}
          color={color}
        />
        ),
      }}
    />
          <Tabs.Screen
      name="about"
      options={{
        title: "About",

        tabBarIcon: ({ color, size}) => (
          <Ionicons
          name="information-circle"
          size={size}
          color={color}
        />
        ),
      }}
    />
  </Tabs>

  );
}