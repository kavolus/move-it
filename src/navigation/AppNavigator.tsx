import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import { HomeScreen } from "../screens/HomeScreen";
import { StreetDetailScreen } from "../screens/StreetDetailScreen";
import { ReportScreen } from "../screens/ReportScreen";
import { SavedStreetsScreen } from "../screens/SavedStreetsScreen";
import { Colors, Typography } from "../utils/theme";
import {
  HomeStackParamList,
  SavedStackParamList,
  RootTabParamList,
} from "./types";

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const SavedStack = createNativeStackNavigator<SavedStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

const stackScreenOptions = {
  headerStyle: { backgroundColor: Colors.bg },
  headerTintColor: Colors.textPrimary,
  headerTitleStyle: { fontSize: Typography.base, fontWeight: "600" as const },
  headerBackTitle: "Back",
  contentStyle: { backgroundColor: Colors.bg },
};

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={stackScreenOptions}>
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen
        name="StreetDetail"
        component={StreetDetailScreen}
        options={{ title: "Street Detail" }}
      />
      <HomeStack.Screen
        name="Report"
        component={ReportScreen}
        options={{ title: "Report" }}
      />
    </HomeStack.Navigator>
  );
}

function SavedStackNavigator() {
  return (
    <SavedStack.Navigator screenOptions={stackScreenOptions}>
      <SavedStack.Screen
        name="SavedStreets"
        component={SavedStreetsScreen}
        options={{ headerShown: false }}
      />
      <SavedStack.Screen
        name="StreetDetail"
        component={StreetDetailScreen}
        options={{ title: "Street Detail" }}
      />
      <SavedStack.Screen
        name="Report"
        component={ReportScreen}
        options={{ title: "Report" }}
      />
    </SavedStack.Navigator>
  );
}

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: Colors.tabBar,
            borderTopColor: Colors.tabBarBorder,
            borderTopWidth: 1,
          },
          tabBarActiveTintColor: Colors.textPrimary,
          tabBarInactiveTintColor: Colors.textMuted,
          tabBarLabelStyle: {
            fontSize: Typography.xs,
            fontWeight: "600",
          },
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStackNavigator}
          options={{
            tabBarLabel: "Streets",
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 18, color }}>⌂</Text>
            ),
          }}
        />
        <Tab.Screen
          name="SavedTab"
          component={SavedStackNavigator}
          options={{
            tabBarLabel: "Saved",
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 18, color }}>♡</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
