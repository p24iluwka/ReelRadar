import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useStore } from "../store";

export default function FavoritesScreen() {
  // 1. Дістаємо isDarkMode зі стору
  const { favorites, toggleFavorite, isDarkMode } = useStore();
  const [searchQuery, setSearchQuery] = useState("");

  // 2. Створюємо палітру кольорів залежно від теми
  const theme = {
    bg: isDarkMode ? "#000000" : "#f3f4f6", // Фон екрана
    text: isDarkMode ? "#ffffff" : "#111827", // Основний текст
    cardBg: isDarkMode ? "#1c1c1e" : "#ffffff", // Фон карток і пошуку
    subText: isDarkMode ? "#8e8e93" : "#6b7280", // Додатковий текст (рік)
    placeholder: isDarkMode ? "#6b7280" : "#9ca3af", // Колір плейсхолдера
    icon: isDarkMode ? "#6b7280" : "#4b5563", // Іконка лупи
  };

  const filteredFavorites = favorites.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    // Застосовуємо колір фону
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Застосовуємо колір і шрифт */}
      <Text style={[styles.headerTitle, { color: theme.text }]}>Улюблене</Text>

      <View style={[styles.searchContainer, { backgroundColor: theme.cardBg }]}>
        <Ionicons name="search" size={20} color={theme.icon} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Пошук серед збережених..."
          placeholderTextColor={theme.placeholder}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: theme.subText }]}>
            У вас поки немає улюблених фільмів 💔
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredFavorites}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.card, { backgroundColor: theme.cardBg }]}
              onPress={() => router.push(`/movie/${item.id}` as any)}
            >
              {item.poster ? (
                <Image source={{ uri: item.poster }} style={styles.poster} />
              ) : (
                <View
                  style={[
                    styles.poster,
                    { backgroundColor: theme.placeholder },
                  ]}
                />
              )}

              <View style={styles.info}>
                <Text
                  style={[styles.title, { color: theme.text }]}
                  numberOfLines={1}
                >
                  {item.title}
                </Text>
                <Text style={[styles.year, { color: theme.subText }]}>
                  {item.year}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => toggleFavorite(item)}
              >
                <Ionicons name="trash-outline" size={24} color="#ef4444" />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    fontFamily: "e-Ukraine", // Додали шрифт
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: "e-Ukraine", // Додали шрифт
    marginLeft: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    fontFamily: "e-Ukraine", // Додали шрифт
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  poster: {
    width: 60,
    height: 90,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "e-Ukraine", // Додали шрифт
    marginBottom: 4,
  },
  year: {
    fontSize: 14,
    fontFamily: "e-Ukraine", // Додали шрифт
  },
  deleteButton: {
    padding: 8,
  },
});
