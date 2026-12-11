import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { ReportButtonGroup } from "../components/ReportButtonGroup";
import { useAppContext } from "../context/AppContext";
import { streetSegments } from "../data/mockData";
import { ReportType } from "../types";
import { Colors, Typography, Spacing, Radius } from "../utils/theme";
import { HomeStackParamList } from "../navigation/types";

type Props = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "Report">;
  route: RouteProp<HomeStackParamList, "Report">;
};

export function ReportScreen({ navigation, route }: Props) {
  const { segmentId } = route.params;
  const { addReport } = useAppContext();
  const [selected, setSelected] = useState<ReportType | null>(null);
  const [note, setNote] = useState("");

  const segment = streetSegments.find((s) => s.id === segmentId);

  function handleSubmit() {
    if (!selected) return;
    addReport({
      id: `rep_${Date.now()}`,
      streetSegmentId: segmentId,
      reportType: selected,
      reportedAt: new Date().toISOString(),
      note: note.trim() || undefined,
    });
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Block name */}
          <View style={styles.blockInfo}>
            <Text style={styles.prompt}>What are you seeing?</Text>
            {segment && (
              <Text style={styles.blockName} numberOfLines={2}>
                {segment.displayName}
              </Text>
            )}
          </View>

          {/* Report type picker */}
          <ReportButtonGroup selected={selected} onSelect={setSelected} />

          {/* Optional note */}
          <View style={styles.noteSection}>
            <Text style={styles.noteLabel}>Add a note (optional)</Text>
            <TextInput
              style={styles.noteInput}
              value={note}
              onChangeText={setNote}
              placeholder="e.g. Meter maid just turned the corner..."
              placeholderTextColor={Colors.textMuted}
              multiline
              maxLength={140}
              returnKeyType="done"
            />
          </View>

          {/* Submit */}
          <TouchableOpacity
            style={[styles.submitBtn, !selected && styles.submitBtnDisabled]}
            onPress={handleSubmit}
            disabled={!selected}
            activeOpacity={0.8}
          >
            <Text style={[styles.submitText, !selected && styles.submitTextDisabled]}>
              Submit report
            </Text>
          </TouchableOpacity>

          <Text style={styles.disclaimer}>
            Reports are anonymous and help other drivers in the area.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl * 2,
    gap: Spacing.lg,
  },
  blockInfo: {
    gap: 6,
    paddingTop: Spacing.sm,
  },
  prompt: {
    fontSize: Typography.xl,
    fontWeight: "700",
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  blockName: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  noteSection: {
    gap: Spacing.sm,
  },
  noteLabel: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  noteInput: {
    backgroundColor: Colors.inputBg,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    padding: Spacing.md,
    fontSize: Typography.base,
    color: Colors.textPrimary,
    minHeight: 80,
    textAlignVertical: "top",
  },
  submitBtn: {
    backgroundColor: Colors.textPrimary,
    borderRadius: Radius.md,
    paddingVertical: 16,
    alignItems: "center",
  },
  submitBtnDisabled: {
    backgroundColor: Colors.cardBorder,
  },
  submitText: {
    fontSize: Typography.md,
    fontWeight: "700",
    color: Colors.bg,
  },
  submitTextDisabled: {
    color: Colors.textMuted,
  },
  disclaimer: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    textAlign: "center",
    lineHeight: 16,
  },
});
