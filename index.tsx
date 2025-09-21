import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function HomePage() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <LinearGradient
          colors={["#00C851", "#007E33", "#1E88E5"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerCard}
        >
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.totalPointsLabel}>Total Points</Text>
              <Text style={styles.totalPoints}>750</Text>
            </View>
            <View style={styles.levelContainer}>
              <Text style={styles.levelText}>Level 1</Text>
              <View style={styles.levelBadge}>
                <Text style={styles.levelBadgeText}>Eco Champion</Text>
              </View>
            </View>
          </View>

          <View style={styles.progressSection}>
            <Text style={styles.progressLabel}>Progress to Level 2</Text>
            <Text style={styles.progressNumbers}>750/1000</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "75%" }]} />
            </View>
          </View>
        </LinearGradient>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="refresh-circle" size={32} color="#00C851" />
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Items Scanned</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trending-up" size={32} color="#1E88E5" />
            <Text style={styles.statNumber}>1.5</Text>
            <Text style={styles.statLabel}>CO₂ Saved (kg)</Text>
          </View>
        </View>

        {/* Rewards Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Ionicons name="gift" size={24} color="#333" />
              <Text style={styles.sectionTitle}>Rewards Available</Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton} onPress={() => router.push("/(tabs)/rewards")}>
              <Text style={styles.viewAllText}>View All</Text>
              <Ionicons name="chevron-forward" size={16} color="#1E88E5" />
            </TouchableOpacity>
          </View>

          <View style={styles.rewardCard}>
            <View style={styles.rewardInfo}>
              <Text style={styles.rewardTitle}>$5 Coffee Voucher</Text>
              <Text style={styles.rewardPoints}>500 points</Text>
            </View>
            <TouchableOpacity style={styles.redeemButton}>
              <Text style={styles.redeemButtonText}>Redeem</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.rewardCard}>
            <View style={styles.rewardInfo}>
              <Text style={styles.rewardTitle}>$10 Store Credit</Text>
              <Text style={styles.rewardPoints}>1000 points</Text>
            </View>
            <TouchableOpacity style={styles.needMoreButton}>
              <Text style={styles.needMoreButtonText}>Need more</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Achievements Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Ionicons name="trophy" size={24} color="#333" />
              <Text style={styles.sectionTitle}>Achievements</Text>
            </View>
          </View>

          <View style={styles.achievementCard}>
            <Ionicons name="lock-open" size={24} color="#00C851" />
            <View style={styles.achievementInfo}>
              <Text style={styles.achievementTitle}>First Scan</Text>
              <Text style={styles.achievementSubtitle}>Unlocked! Complete your first scan</Text>
            </View>
          </View>

          <View style={styles.achievementCard}>
            <Ionicons name="lock-open" size={24} color="#00C851" />
            <View style={styles.achievementInfo}>
              <Text style={styles.achievementTitle}>Point Collector</Text>
              <Text style={styles.achievementSubtitle}>Unlocked! Earn 500 points</Text>
            </View>
          </View>

          <View style={styles.achievementCard}>
            <Ionicons name="lock-closed" size={24} color="#999" />
            <View style={styles.achievementInfo}>
              <Text style={[styles.achievementTitle, styles.lockedAchievement]}>Eco Warrior</Text>
              <Text style={[styles.achievementSubtitle, styles.lockedAchievement]}>Complete 10 scans</Text>
            </View>
          </View>
        </View>

        {/* Recent Scans */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Scans</Text>
          <View style={styles.recentScanCard}>
            <View style={styles.scanIconContainer}>
              <Ionicons name="camera" size={24} color="#00C851" />
            </View>
            <View style={styles.scanInfo}>
              <Text style={styles.scanTitle}>Plastic Bottle (PET)</Text>
              <Text style={styles.scanPoints}>10 points</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", maxWidth: 480, marginHorizontal: "auto", width: "100%" },
  scrollView: { flex: 1 },
  headerCard: {
    margin: 16, padding: 20, borderRadius: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 8,
  },
  headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 },
  totalPointsLabel: { color: "white", fontSize: 16, opacity: 0.9 },
  totalPoints: { color: "white", fontSize: 48, fontWeight: "bold" },
  levelContainer: { alignItems: "flex-end" },
  levelText: { color: "white", fontSize: 16, marginBottom: 4 },
  levelBadge: { backgroundColor: "rgba(255,255,255,0.2)", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  levelBadgeText: { color: "white", fontSize: 12, fontWeight: "600" },
  progressSection: { marginTop: 10 },
  progressLabel: { color: "white", fontSize: 16, marginBottom: 8 },
  progressNumbers: { color: "white", fontSize: 14, textAlign: "right", marginBottom: 8 },
  progressBar: { height: 8, backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 4 },
  progressFill: { height: "100%", backgroundColor: "white", borderRadius: 4 },

  statsContainer: { flexDirection: "row", marginHorizontal: 16, marginBottom: 20, gap: 12 },
  statCard: {
    flex: 1, backgroundColor: "white", padding: 20, borderRadius: 12, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3,
  },
  statNumber: { fontSize: 32, fontWeight: "bold", color: "#333", marginTop: 8 },
  statLabel: { fontSize: 14, color: "#666", textAlign: "center", marginTop: 4 },

  section: { marginHorizontal: 16, marginBottom: 24 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  sectionTitleContainer: { flexDirection: "row", alignItems: "center", gap: 8 },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#333" },
  viewAllButton: { flexDirection: "row", alignItems: "center", gap: 4 },
  viewAllText: { color: "#1E88E5", fontSize: 14, fontWeight: "500" },

  rewardCard: {
    backgroundColor: "white", padding: 16, borderRadius: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3,
  },
  rewardInfo: { flex: 1 },
  rewardTitle: { fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 4 },
  rewardPoints: { fontSize: 14, color: "#666" },
  redeemButton: { backgroundColor: "#333", paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
  redeemButtonText: { color: "white", fontSize: 14, fontWeight: "600" },
  needMoreButton: { backgroundColor: "#999", paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
  needMoreButtonText: { color: "white", fontSize: 14, fontWeight: "600" },

  achievementCard: {
    backgroundColor: "white", padding: 16, borderRadius: 12, flexDirection: "row", alignItems: "center", marginBottom: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3,
  },
  achievementInfo: { flex: 1, marginLeft: 12 },
  achievementTitle: { fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 4 },
  achievementSubtitle: { fontSize: 14, color: "#00C851", fontWeight: "500" },
  lockedAchievement: { color: "#999" },

  recentScanCard: {
    backgroundColor: "white", padding: 16, borderRadius: 12, flexDirection: "row", alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3,
  },
  scanIconContainer: { width: 48, height: 48, backgroundColor: "#f0f9f4", borderRadius: 24, alignItems: "center", justifyContent: "center" },
  scanInfo: { flex: 1, marginLeft: 12 },
  scanTitle: { fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 4 },
  scanPoints: { fontSize: 14, color: "#666" },
});
