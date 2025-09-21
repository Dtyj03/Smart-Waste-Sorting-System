// app/(tabs)/leaderboard.tsx
import React from "react";
import { View, Text, StyleSheet, ScrollView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LeaderboardPage() {
  const others = [
    { rank: 4, name: "Sarah L.", points: "850 pts", avatar: "SL", co2: "12.5kg" },
    { rank: 5, name: "John D.", points: "750 pts", avatar: "JD", co2: "10.2kg", isYou: true },
    { rank: 6, name: "Emma W.", points: "720 pts", avatar: "EW", co2: "9.8kg" },
    { rank: 7, name: "Mike R.", points: "680 pts", avatar: "MR", co2: "9.1kg" },
    { rank: 8, name: "Lisa T.", points: "620 pts", avatar: "LT", co2: "8.5kg" },
    { rank: 9, name: "Tom B.", points: "580 pts", avatar: "TB", co2: "7.9kg" },
    { rank: 10, name: "Ana M.", points: "540 pts", avatar: "AM", co2: "7.2kg" },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.leaderboardHeader}>
          <Text style={styles.leaderboardTitle}>Leaderboard</Text>
          <Text style={styles.leaderboardSubtitle}>Weekly Champions</Text>
        </View>

        {/* Top 3 */}
        <View style={styles.podiumContainer}>
          {/* 2nd */}
          <View style={styles.podiumItem}>
            <View style={styles.avatarContainer}>
              <View style={[styles.avatar, styles.secondPlace]}>
                <Text style={styles.avatarText}>AS</Text>
              </View>
              <View style={[styles.rankBadge, styles.secondBadge]}>
                <Text style={styles.rankText}>2</Text>
              </View>
            </View>
            <Text style={styles.podiumName}>Alex S.</Text>
            <Text style={styles.podiumPoints}>1,250 pts</Text>
          </View>

          {/* 1st */}
          <View style={[styles.podiumItem, styles.firstPlace]}>
            <View style={styles.avatarContainer}>
              <View style={[styles.avatar, styles.winner]}>
                <Text style={styles.avatarText}>MJ</Text>
              </View>
              <View style={[styles.rankBadge, styles.firstBadge]}>
                <Ionicons name="trophy" size={14} color="#FFD700" />
              </View>
            </View>
            <Text style={styles.podiumName}>Maria J.</Text>
            <Text style={styles.podiumPoints}>1,840 pts</Text>
          </View>

          {/* 3rd */}
          <View style={styles.podiumItem}>
            <View style={styles.avatarContainer}>
              <View style={[styles.avatar, styles.thirdPlace]}>
                <Text style={styles.avatarText}>DK</Text>
              </View>
              <View style={[styles.rankBadge, styles.thirdBadge]}>
                <Text style={styles.rankText}>3</Text>
              </View>
            </View>
            <Text style={styles.podiumName}>David K.</Text>
            <Text style={styles.podiumPoints}>980 pts</Text>
          </View>
        </View>

        {/* Rest */}
        <View style={styles.leaderboardList}>
          {others.map((u, i) => (
            <View key={i} style={[styles.leaderboardItem, u.isYou && styles.currentUserItem]}>
              <View style={styles.rankContainer}>
                <Text style={[styles.rankNumber, u.isYou && styles.currentUserText]}>{u.rank}</Text>
              </View>
              <View style={[styles.userAvatar, u.isYou && styles.currentUserAvatar]}>
                <Text style={[styles.userAvatarText, u.isYou && { color: "#fff" }]}>{u.avatar}</Text>
              </View>
              <View style={styles.userInfo}>
                <Text style={[styles.userName, u.isYou && styles.currentUserText]}>
                  {u.name} {u.isYou && "(You)"}
                </Text>
                <Text style={styles.userCO2}>CO₂ saved: {u.co2}</Text>
              </View>
              <Text style={[styles.userPoints, u.isYou && styles.currentUserText]}>{u.points}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const cardShadow =
  Platform.OS === "web"
    ? { boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }
    : {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 3,
      };

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", maxWidth: 480, marginHorizontal: "auto", width: "100%" },
  scrollView: { flex: 1 },

  leaderboardHeader: { padding: 20, paddingBottom: 10 },
  leaderboardTitle: { fontSize: 24, fontWeight: "bold", color: "#333", marginBottom: 4 },
  leaderboardSubtitle: { fontSize: 16, color: "#666" },

  podiumContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 20,
    paddingVertical: 30,
    backgroundColor: "white",
    marginHorizontal: 16,
    borderRadius: 16,
    marginBottom: 20,
    ...cardShadow,
  },
  podiumItem: { alignItems: "center", flex: 1 },
  firstPlace: { transform: [{ translateY: -10 }] },
  avatarContainer: { position: "relative", marginBottom: 8 },
  avatar: { width: 50, height: 50, borderRadius: 25, alignItems: "center", justifyContent: "center", borderWidth: 3 },
  winner: { borderColor: "#FFD700", backgroundColor: "#FFF8DC" },
  secondPlace: { borderColor: "#C0C0C0", backgroundColor: "#F5F5F5" },
  thirdPlace: { borderColor: "#CD7F32", backgroundColor: "#FDF5E6" },
  avatarText: { fontSize: 16, fontWeight: "bold", color: "#333" },
  rankBadge: { position: "absolute", bottom: -2, right: -2, width: 20, height: 20, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  firstBadge: { backgroundColor: "#FFD700" },
  secondBadge: { backgroundColor: "#C0C0C0" },
  thirdBadge: { backgroundColor: "#CD7F32" },
  rankText: { fontSize: 10, fontWeight: "bold", color: "white" },
  podiumName: { fontSize: 14, fontWeight: "600", color: "#333", marginBottom: 2 },
  podiumPoints: { fontSize: 12, color: "#666" },

  leaderboardList: { paddingHorizontal: 16 },
  leaderboardItem: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    ...cardShadow,
  },
  currentUserItem: { backgroundColor: "#e3f2fd", borderWidth: 1, borderColor: "#1E88E5" },
  rankContainer: { width: 30, alignItems: "center" },
  rankNumber: { fontSize: 16, fontWeight: "bold", color: "#666" },
  currentUserText: { color: "#1E88E5" },
  userAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#f5f5f5", alignItems: "center", justifyContent: "center", marginHorizontal: 12 },
  currentUserAvatar: { backgroundColor: "#1E88E5" },
  userAvatarText: { fontSize: 12, fontWeight: "bold", color: "#333" },
  userInfo: { flex: 1 },
  userName: { fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 2 },
  userCO2: { fontSize: 12, color: "#666" },
  userPoints: { fontSize: 14, fontWeight: "600", color: "#666" },
});
