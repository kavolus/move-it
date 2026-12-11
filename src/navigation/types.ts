import { NavigatorScreenParams } from "@react-navigation/native";

export type HomeStackParamList = {
  Home: undefined;
  StreetDetail: { segmentId: string };
  Report: { segmentId: string };
};

export type SavedStackParamList = {
  SavedStreets: undefined;
  StreetDetail: { segmentId: string };
  Report: { segmentId: string };
};

export type RootTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  SavedTab: NavigatorScreenParams<SavedStackParamList>;
};
