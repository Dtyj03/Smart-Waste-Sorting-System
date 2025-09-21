// app/(tabs)/profile.tsx
import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

type Activity = { id: string; icon: keyof typeof Ionicons.glyphMap; title: string; meta: string; points?: number };
type Badge = { id: string; label: string; icon: keyof typeof Ionicons.glyphMap; color: string };

function rand<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function ProfilePage() {
  // Fake/random data (stable per render)
  const data = useMemo(() => {
    const firstNames = ["Avery", "Jordan", "Taylor", "Morgan", "Riley", "Casey", "Quinn"];
    const lastNames = ["Chen", "Singh", "Martinez", "Okafor", "Nguyen", "Hernandez", "Ibrahim"];
    const first = rand(firstNames);
    const last = rand(lastNames);
    const displayName = `${first} ${last}`;
    const handle = `@${first.toLowerCase()}_${last.toLowerCase()}`;
    const initials = `${first[0]}${last[0]}`;

    const points = randInt(420, 2480);
    const level = Math.max(1, Math.floor(points / 1000) + 1);
    const percentile = randInt(60, 99); // brag rights

    const badges: Badge[] = [
      { id: "b1", label: "First Scan", icon: "scan" as keyof typeof Ionicons.glyphMap, color: "#00C851" },
      { id: "b2", label: "Point Collector", icon: "medal-outline" as keyof typeof Ionicons.glyphMap, color: "#1E88E5" },
      { id: "b3", label: "Plastic Pro", icon: "cube-outline" as keyof typeof Ionicons.glyphMap, color: "#8E44AD" },
      { id: "b4", label: "Paper Saver", icon: "document-text-outline" as keyof typeof Ionicons.glyphMap, color: "#F39C12" },
      { id: "b5", label: "Metal Master", icon: "construct-outline" as keyof typeof Ionicons.glyphMap, color: "#16A085" },
    ].slice(0, randInt(3, 5));

    const activities: Activity[] = [
      { id: "a1", icon: "cafe", title: "Redeemed $5 Coffee Voucher", meta: "Today · Reward Store", points: -500 },
      { id: "a2", icon: "camera", title: "Scanned: PET Bottle", meta: "Yesterday · 10 pts", points: +10 },
      { id: "a3", icon: "leaf-outline", title: "Eco Tip Read: Sorting 101", meta: "2 days ago" },
      { id: "a4", icon: "basket-outline", title: "Grocery Credit Unlocked", meta: "4 days ago · 1500 pts needed" },
      { id: "a5", icon: "trophy-outline", title: "Weekly Rank Up", meta: `This week · Top ${percentile}%` },
    ];

    const joinedYear = 2023 + Math.floor(Math.random() * 3);
    const joined = `Joined ${joinedYear}`;

    const ecoScore = randInt(62, 93); // fun number for a progress ring/bar

    return { displayName, handle, initials, points, level, percentile, badges, activities, joined, ecoScore };
  }, []);

  const progress = Math.min(1, data.points % 1000 / 1000); // progress to next level

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header / Identity */}
        <LinearGradient
          colors={["#00C851", "#007E33", "#1E88E5"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerCard}
        >
          <View style={styles.headerRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{data.initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{data.displayName}</Text>
              <Text style={styles.handle}>{data.handle} · {data.joined}</Text>
            </View>
            <TouchableOpacity style={styles.editBtn}>
              <Ionicons name="create-outline" size={16} color="#1E88E5" />
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>

          {/* Quick stats */}
          <View style={styles.quickStats}>
            <View style={styles.stat}>
              <Ionicons name="star" size={20} color="#FFD54F" />
              <Text style={styles.statNumber}>{data.points}</Text>
              <Text style={styles.statLabel}>Points</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="layers-outline" size={20} color="#fff" />
              <Text style={styles.statNumber}>L{data.level}</Text>
              <Text style={styles.statLabel}>Level</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="trophy-outline" size={20} color="#fff" />
              <Text style={styles.statNumber}>Top {data.percentile}%</Text>
              <Text style={styles.statLabel}>This Week</Text>
            </View>
          </View>

          {/* Progress to next level */}
          <View style={{ marginTop: 12 }}>
            <Text style={styles.progressLabel}>Progress to next level</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` }]} />
            </View>
            <Text style={styles.progressMeta}>
              {data.points % 1000}/1000
            </Text>
          </View>
        </LinearGradient>

        {/* Eco Score + Membership */}
        <View style={styles.rowCards}>
          <View style={[styles.card, styles.flex1]}>
            <View style={styles.cardHeader}>
              <Ionicons name="leaf" size={18} color="#00C851" />
              <Text style={styles.cardTitle}>Eco Score</Text>
            </View>
            <Text style={styles.ecoScore}>{data.ecoScore}</Text>
            <Text style={styles.ecoScoreSub}>out of 100</Text>
          </View>

          <View style={[styles.card, styles.flex1]}>
            <View style={styles.cardHeader}>
              <Ionicons name="id-card-outline" size={18} color="#1E88E5" />
              <Text style={styles.cardTitle}>Membership</Text>
            </View>
            <Text style={styles.memberTier}>Eco Champion</Text>
            <Text style={styles.memberMeta}>Perks: 5% bonus points</Text>
          </View>
        </View>

        {/* Badges */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="ribbon-outline" size={20} color="#333" />
              <Text style={styles.sectionTitle}>Badges</Text>
            </View>
            <Text style={styles.sectionLink}>View all</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {data.badges.map((b) => (
              <View key={b.id} style={[styles.badge, { borderColor: b.color }]}>
                <Ionicons name={b.icon} size={20} color={b.color} />
                <Text style={styles.badgeText}>{b.label}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="time-outline" size={20} color="#333" />
            <Text style={styles.sectionTitle}>Recent Activity</Text>
          </View>

          {data.activities.map((a) => (
            <View key={a.id} style={styles.activity}>
              <View style={styles.activityIconWrap}>
                <Ionicons name={a.icon} size={20} color="#1E88E5" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.activityTitle}>{a.title}</Text>
                <Text style={styles.activityMeta}>{a.meta}</Text>
              </View>
              {typeof a.points === "number" && (
                <Text style={[styles.activityPoints, a.points > 0 ? styles.ptsPlus : styles.ptsMinus]}>
                  {a.points > 0 ? `+${a.points}` : a.points}
                </Text>
              )}
            </View>
          ))}
        </View>

        {/* Account actions */}
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="settings-outline" size={20} color="#333" />
            <Text style={styles.sectionTitle}>Account</Text>
          </View>

          <TouchableOpacity style={styles.actionRow}>
            <Ionicons name="notifications-outline" size={20} color="#333" />
            <Text style={styles.actionText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={18} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionRow}>
            <Ionicons name="lock-closed-outline" size={20} color="#333" />
            <Text style={styles.actionText}>Privacy & Security</Text>
            <Ionicons name="chevron-forward" size={18} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionRow}>
            <Ionicons name="help-circle-outline" size={20} color="#333" />
            <Text style={styles.actionText}>Help & Support</Text>
            <Ionicons name="chevron-forward" size={18} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Danger zone example */}
        <View style={[styles.card, { borderColor: "#FF5252", borderWidth: 1 }]}>
          <View style={styles.cardHeader}>
            <Ionicons name="warning-outline" size={18} color="#FF5252" />
            <Text style={[styles.cardTitle, { color: "#FF5252" }]}>Danger Zone</Text>
          </View>
          <TouchableOpacity style={styles.signOutBtn}>
            <Ionicons name="log-out-outline" size={16} color="#fff" />
            <Text style={styles.signOutText}>Sign out</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 16 }} />
      </ScrollView>
    </View>
  );
}

/* ---- styles ---- */

const cardShadow =
  Platform.OS === "web"
    ? { boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }
    : {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 4,
      };

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", maxWidth: 480, marginHorizontal: "auto", width: "100%" },
  scrollView: { flex: 1 },

  headerCard: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    ...cardShadow,
  },
  headerRow: { flexDirection: "row", alignItems: "center" },
  avatar: {
    width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center", marginRight: 12, borderWidth: 2, borderColor: "rgba(255,255,255,0.6)",
  },
  avatarText: { color: "#fff", fontSize: 20, fontWeight: "700" },
  name: { color: "#fff", fontSize: 20, fontWeight: "700" },
  handle: { color: "rgba(255,255,255,0.85)", fontSize: 12, marginTop: 2 },

  editBtn: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, marginLeft: 10 },
  editText: { color: "#1E88E5", fontSize: 12, fontWeight: "600", marginLeft: 4 },

  quickStats: { flexDirection: "row", marginTop: 16, gap: 12 },
  stat: { flex: 1, alignItems: "center" },
  statNumber: { color: "#fff", fontSize: 16, fontWeight: "700", marginTop: 6 },
  statLabel: { color: "rgba(255,255,255,0.9)", fontSize: 12, marginTop: 2 },

  progressLabel: { color: "#fff", fontSize: 12, marginBottom: 6 },
  progressBar: { height: 8, backgroundColor: "rgba(255,255,255,0.25)", borderRadius: 4 },
  progressFill: { height: "100%", backgroundColor: "#fff", borderRadius: 4 },
  progressMeta: { color: "#fff", fontSize: 12, marginTop: 6, textAlign: "right" },

  rowCards: { flexDirection: "row", gap: 12, marginHorizontal: 16, marginTop: 8, marginBottom: 16 },
  flex1: { flex: 1 },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 16, ...cardShadow },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 8, gap: 6 },
  cardTitle: { fontSize: 14, fontWeight: "700", color: "#333" },

  ecoScore: { fontSize: 36, fontWeight: "800", color: "#00C851", textAlign: "center", marginTop: 8 },
  ecoScoreSub: { fontSize: 12, color: "#666", textAlign: "center", marginTop: 2 },

  memberTier: { fontSize: 16, fontWeight: "700", color: "#1E88E5", marginTop: 2 },
  memberMeta: { fontSize: 12, color: "#666", marginTop: 4 },

  section: { marginHorizontal: 16, marginBottom: 16 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  sectionTitleRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#333" },
  sectionLink: { fontSize: 12, color: "#1E88E5", fontWeight: "600" },

  badge: {
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    marginRight: 10,
    ...cardShadow,
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  badgeText: { fontSize: 12, color: "#333", fontWeight: "600" },

  activity: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    ...cardShadow,
  },
  activityIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E3F2FD",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  activityTitle: { fontSize: 14, fontWeight: "600", color: "#333" },
  activityMeta: { fontSize: 12, color: "#666", marginTop: 2 },
  activityPoints: { fontSize: 12, fontWeight: "700" },
  ptsPlus: { color: "#00C851" },
  ptsMinus: { color: "#FF5252" },

  actionRow: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
    ...cardShadow,
  },
  actionText: { fontSize: 14, color: "#333", flex: 1 },

  signOutBtn: {
    marginTop: 8,
    backgroundColor: "#FF5252",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  signOutText: { color: "#fff", fontWeight: "700", fontSize: 13 },
});
