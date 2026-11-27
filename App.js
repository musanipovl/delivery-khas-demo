import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";

const categories = [
  { icon: "🍔", title: "Еда", subtitle: "Рестораны и кафе" },
  { icon: "🛒", title: "Продукты", subtitle: "Магазины у дома" },
  { icon: "💊", title: "Аптеки", subtitle: "Лекарства и товары" },
  { icon: "📦", title: "Другое", subtitle: "Всё, что нужно" }
];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>ВАШ ГОРОД · ВАША ДОСТАВКА</Text>
            <Text style={styles.logo}>DELIVERY <Text style={styles.logoAccent}>KHAS</Text></Text>
          </View>
          <View style={styles.cityPill}><Text style={styles.cityText}>📍 Хасавюрт</Text></View>
        </View>
        <View style={styles.hero}>
          <Text style={styles.heroTag}>БЫСТРО. УДОБНО. РЯДОМ.</Text>
          <Text style={styles.heroTitle}>Всё нужное —{"\n"}с доставкой по городу</Text>
          <Text style={styles.heroSubtitle}>Любимые места Хасавюрта в одном приложении.</Text>
          <View style={styles.heroMark}><Text style={styles.heroMarkText}>DK</Text></View>
        </View>
        <Text style={styles.sectionTitle}>Что доставить?</Text>
        <View style={styles.grid}>
          {categories.map((item) => (
            <View key={item.title} style={styles.card}>
              <Text style={styles.cardIcon}>{item.icon}</Text>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
          ))}
        </View>
        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Скоро запустимся</Text>
          <Text style={styles.noticeText}>Подключаем заведения Хасавюрта. Совсем скоро здесь можно будет оформить первый заказ.</Text>
        </View>
        <Text style={styles.footer}>DELIVERY KHAS · ХАСАВЮРТ</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7F2" },
  container: { padding: 20, paddingTop: 18, paddingBottom: 36 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 26 },
  eyebrow: { fontSize: 9, letterSpacing: 1.5, color: "#7A8177", fontWeight: "700", marginBottom: 5 },
  logo: { fontSize: 21, fontWeight: "900", color: "#18251E", letterSpacing: -0.8 },
  logoAccent: { color: "#4D8A62" },
  cityPill: { backgroundColor: "#E8EDE5", borderRadius: 20, paddingVertical: 9, paddingHorizontal: 12 },
  cityText: { color: "#314B39", fontWeight: "700", fontSize: 12 },
  hero: { backgroundColor: "#1C3327", borderRadius: 24, padding: 22, minHeight: 208, overflow: "hidden", marginBottom: 28 },
  heroTag: { color: "#A9C9AE", fontSize: 9, letterSpacing: 1.7, fontWeight: "800", marginBottom: 15 },
  heroTitle: { color: "#FFFFFF", fontSize: 28, lineHeight: 33, fontWeight: "800", letterSpacing: -0.8 },
  heroSubtitle: { color: "#D0DCD1", fontSize: 12, lineHeight: 18, marginTop: 12, maxWidth: 235 },
  heroMark: { position: "absolute", right: -17, bottom: -27, width: 126, height: 126, borderRadius: 63, borderWidth: 18, borderColor: "#2B4937", alignItems: "center", justifyContent: "center" },
  heroMarkText: { color: "#41694D", fontSize: 27, fontWeight: "900" },
  sectionTitle: { color: "#1C2A20", fontSize: 20, fontWeight: "800", marginBottom: 15 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: { width: "48%", backgroundColor: "#FFFFFF", borderRadius: 18, padding: 16, minHeight: 132, marginBottom: 12, borderWidth: 1, borderColor: "#ECEFE8" },
  cardIcon: { fontSize: 27, marginBottom: 12 },
  cardTitle: { color: "#203126", fontSize: 16, fontWeight: "800", marginBottom: 4 },
  cardSubtitle: { color: "#879087", fontSize: 10 },
  notice: { backgroundColor: "#E9EFE7", borderRadius: 18, padding: 18, marginTop: 8 },
  noticeTitle: { color: "#294B34", fontSize: 15, fontWeight: "800", marginBottom: 6 },
  noticeText: { color: "#536557", fontSize: 12, lineHeight: 18 },
  footer: { textAlign: "center", color: "#A0A79E", fontSize: 9, letterSpacing: 1.5, fontWeight: "700", marginTop: 25 }
});