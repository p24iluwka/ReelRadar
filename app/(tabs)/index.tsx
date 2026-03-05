import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  getTrendingMovies,
  getPopularMovies,
  searchMovies,
  GENRES_MAP,
} from "../api";
import { useStore } from "../store";

export default function HomeScreen() {
  const [trending, setTrending] = useState<any[]>([]);
  const [popular, setPopular] = useState<any[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);

  const { isDarkMode } = useStore();

  const theme = {
    bg: isDarkMode ? "#000000" : "#f3f4f6",
    text: isDarkMode ? "#ffffff" : "#111827",
    cardBg: isDarkMode ? "#1c1c1e" : "#ffffff",
    subText: isDarkMode ? "#8e8e93" : "#6b7280",
    placeholder: isDarkMode ? "#2c2c2e" : "#e5e7eb",
    searchBg: isDarkMode ? "#1c1c1e" : "#ffffff",
    icon: isDarkMode ? "#6b7280" : "#9ca3af",
  };

  useEffect(() => {
    const fetchMovies = async () => {
      const trendingData = await getTrendingMovies();
      const popularData = await getPopularMovies();
      setTrending(trendingData);
      setPopular(popularData);
      setLoading(false);
    };
    fetchMovies();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.length >= 2) {
        setIsSearching(true);
        const results = await searchMovies(searchQuery);
        setSearchResults(results);
        setIsSearching(false);
      } else {
        setSearchResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const getImageUrl = (path: string) =>
    `https://image.tmdb.org/t/p/w500${path}`;

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.bg,
            justifyContent: "center",
            alignItems: "center",
          },
        ]}
      >
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  const renderMovieCard = (item: any) => {
    const genresText = item.genre_ids
      ?.map((id: number) => GENRES_MAP[id])
      .filter(Boolean)
      .slice(0, 2)
      .join(", ");

    return (
      <TouchableOpacity
        key={item.id}
        style={[styles.popularCard, { backgroundColor: theme.cardBg }]}
        onPress={() => router.push(`/movie/${item.id}` as any)}
      >
        {item.poster_path ? (
          <Image
            source={{ uri: getImageUrl(item.poster_path) }}
            style={[
              styles.popularPoster,
              { backgroundColor: theme.placeholder },
            ]}
          />
        ) : (
          <View
            style={[
              styles.popularPoster,
              { backgroundColor: theme.placeholder },
            ]}
          />
        )}

        <View style={styles.popularInfo}>
          <Text
            style={[styles.popularTitle, { color: theme.text }]}
            numberOfLines={2}
          >
            {item.title}
          </Text>

          <Text style={[styles.popularYear, { color: theme.subText }]}>
            {item.release_date ? item.release_date.substring(0, 4) : "Н/Д"}{" "}
            {genresText ? `• ${genresText}` : ""}
          </Text>

          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="#fbbf24" />
            <Text style={[styles.ratingText, { color: theme.text }]}>
              {item.vote_average ? item.vote_average.toFixed(1) : "0.0"}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.logo, { color: theme.text }]}>
          <Text style={styles.logoRed}>Reel</Text>Radar
        </Text>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=11" }}
          style={styles.avatar}
        />
      </View>

      <View
        style={[styles.searchContainer, { backgroundColor: theme.searchBg }]}
      >
        <Ionicons name="search" size={20} color={theme.icon} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Пошук фільмів..."
          placeholderTextColor={theme.icon}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Ionicons name="close-circle" size={20} color={theme.icon} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {searchQuery.length >= 2 ? (
          <View style={styles.popularContainer}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Результати пошуку
            </Text>
            {isSearching ? (
              <ActivityIndicator
                size="large"
                color="#ef4444"
                style={{ marginTop: 20 }}
              />
            ) : searchResults.length > 0 ? (
              searchResults.map(renderMovieCard)
            ) : (
              <Text style={[styles.noResults, { color: theme.subText }]}>
                Нічого не знайдено 😔
              </Text>
            )}
          </View>
        ) : (
          <>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Зараз у тренді
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.trendingContainer}
            >
              {trending.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.trendingCard}
                  onPress={() => router.push(`/movie/${item.id}` as any)}
                >
                  {item.poster_path ? (
                    <Image
                      source={{ uri: getImageUrl(item.poster_path) }}
                      style={[
                        styles.trendingPoster,
                        { backgroundColor: theme.placeholder },
                      ]}
                    />
                  ) : (
                    <View
                      style={[
                        styles.trendingPoster,
                        { backgroundColor: theme.placeholder },
                      ]}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Популярне
            </Text>
            <View style={styles.popularContainer}>
              {popular.map(renderMovieCard)}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  logo: { fontSize: 28, fontWeight: "bold", fontFamily: "e-Ukraine" },
  logoRed: { color: "#ef4444" },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 20,
    paddingHorizontal: 16,
    height: 48,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: "e-Ukraine",
    marginLeft: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    fontFamily: "e-Ukraine",
    marginLeft: 16,
    marginBottom: 16,
  },
  trendingContainer: { paddingLeft: 16, marginBottom: 30 },
  trendingCard: { marginRight: 16 },
  trendingPoster: {
    width: 150,
    height: 225,
    borderRadius: 12,
  },
  popularContainer: { paddingHorizontal: 16, paddingBottom: 20 },
  popularCard: {
    flexDirection: "row",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  popularPoster: {
    width: 70,
    height: 105,
    borderRadius: 8,
  },
  popularInfo: { flex: 1, marginLeft: 16, justifyContent: "center" },
  popularTitle: {
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "e-Ukraine",
    marginBottom: 4,
  },
  popularYear: { fontSize: 13, fontFamily: "e-Ukraine", marginBottom: 8 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: { fontSize: 14, fontWeight: "bold", fontFamily: "e-Ukraine" },
  noResults: {
    fontSize: 16,
    fontFamily: "e-Ukraine",
    textAlign: "center",
    marginTop: 20,
  },
});
