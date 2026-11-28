import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import type { DailyLog } from "../lib/dailyLogs";
import { getMood } from "../lib/moods";
import { formatLogDate } from "../lib/date";
import {
  STRESS_LABELS,
  getHelpLabel,
  getSelfTimeLabel,
  getSleepLabel,
  getTiredLabel,
} from "../lib/logLabels";

type HistoryItemProps = {
  log: DailyLog;
  onEdit?: () => void;
};

export default function HistoryItem({ log, onEdit }: HistoryItemProps) {
  // Mostrar ou esconder os detalhes do registo
  const [expanded, setExpanded] = useState(false);

  const mood = getMood(log.mood);
  const sleepLabel = getSleepLabel(log.sleptWell);

  // Se só o humor foi registado (na página inicial), não há stress
  const summary = [
    log.stress === null ? "Só humor registado" : `Stress ${log.stress}/5`,
    sleepLabel,
  ]
    .filter(Boolean)
    .join(" · ");

  // Detalhes mostrados ao tocar em "Ver"
  const details = [
    { label: "Humor", value: mood.label },
    {
      label: "Stress",
      value:
        log.stress === null
          ? null
          : `${log.stress} - ${STRESS_LABELS[log.stress - 1]}`,
    },
    { label: "Sono", value: sleepLabel },
    { label: "Cansaço", value: getTiredLabel(log.feltTired) },
    { label: "Tempo para ti", value: getSelfTimeLabel(log.selfTime) },
    { label: "Ajuda", value: getHelpLabel(log.hadHelp) },
  ].filter((detail) => detail.value !== null);

  return (
    <View style={styles.card}>
      {/* RESUMO */}
      <View style={styles.row}>
        <View style={styles.iconCircle}>
          <MaterialDesignIcons name={mood.icon} size={30} color={mood.color} />
        </View>

        <View style={styles.texts}>
          <Text style={styles.date}>{formatLogDate(log.date)}</Text>
          <Text style={styles.summary}>{summary}</Text>
        </View>

        <TouchableOpacity
          style={styles.viewButton}
          onPress={() => setExpanded(!expanded)}
          activeOpacity={0.7}
        >
          <Text style={styles.viewButtonText}>
            {expanded ? "Fechar" : "Ver"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* DETALHES */}
      {expanded && (
        <View style={styles.details}>
          {details.map((detail) => (
            <View key={detail.label} style={styles.detailRow}>
              <Text style={styles.detailLabel}>{detail.label}</Text>
              <Text style={styles.detailValue}>{detail.value}</Text>
            </View>
          ))}

          {log.note ? (
            <View style={styles.noteBox}>
              <Text style={styles.noteLabel}>Nota</Text>
              <Text style={styles.noteText}>{log.note}</Text>
            </View>
          ) : null}

          {/* Só o registo de hoje pode ser alterado */}
          {onEdit && (
            <TouchableOpacity
              style={styles.editButton}
              onPress={onEdit}
              activeOpacity={0.7}
            >
              <Ionicons name="create-outline" size={18} color="#5886D2" />
              <Text style={styles.editButtonText}>Editar registo</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  iconCircle: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },

  texts: {
    flex: 1,
  },

  date: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 3,
  },

  summary: {
    fontSize: 12,
    color: "#777777",
  },

  viewButton: {
    borderWidth: 1.5,
    borderColor: "#5886D2",
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 14,
  },

  viewButtonText: {
    fontSize: 13,
    color: "#5886D2",
    fontWeight: "bold",
  },

  details: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#ECECEC",
    gap: 8,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },

  detailLabel: {
    fontSize: 13,
    color: "#777777",
  },

  detailValue: {
    flexShrink: 1,
    fontSize: 13,
    color: "#000000",
    textAlign: "right",
  },

  noteBox: {
    backgroundColor: "#F5F7FB",
    borderRadius: 10,
    padding: 10,
    marginTop: 4,
  },

  noteLabel: {
    fontSize: 12,
    color: "#777777",
    marginBottom: 3,
  },

  noteText: {
    fontSize: 14,
    color: "#000000",
    lineHeight: 20,
  },

  editButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 6,
    paddingVertical: 8,
  },

  editButtonText: {
    fontSize: 14,
    color: "#5886D2",
    fontWeight: "bold",
  },
});
