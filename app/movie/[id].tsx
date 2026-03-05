import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  Linking,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useStore } from "../store";
import { getMovieDetails } from "../api";

export default function MovieDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { favorites, toggleFavorite, isDarkMode } = useStore();

  const [movieData, setMovieData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const theme = {
    bg: isDarkMode ? "#000000" : "#f3f4f6",
    text: isDarkMode ? "#ffffff" : "#111827",
    subText: isDarkMode ? "#d1d5db" : "#4b5563",
    metaText: isDarkMode ? "#8e8e93" : "#6b7280",
    gradient: isDarkMode
      ? ["transparent", "rgba(0,0,0,0.8)", "#000000"]
      : ["transparent", "rgba(243, 244, 246, 0.9)", "#f3f4f6"],
    ratingBg: isDarkMode ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.1)",
    favActiveBg: isDarkMode ? "#2c2c2e" : "#d1d5db",
    actorBg: isDarkMode ? "#1c1c1e" : "#e5e7eb",
    iconColor: isDarkMode ? "#6b7280" : "#9ca3af",
  };

  useEffect(() => {
    const fetchDetails = async () => {
      const data = await getMovieDetails(id as string);
      setMovieData(data);
      setLoading(false);
    };
    fetchDetails();
  }, [id]);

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

  if (!movieData) {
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
        <Text
          style={{ color: theme.text, fontSize: 18, fontFamily: "e-Ukraine" }}
        >
          Фільм не знайдено 😔
        </Text>
        <TouchableOpacity
          style={{ marginTop: 20 }}
          onPress={() => router.back()}
        >
          <Text
            style={{
              color: "#ef4444",
              fontSize: 16,
              fontFamily: "e-Ukraine",
              fontWeight: "bold",
            }}
          >
            Повернутися назад
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const formattedMovie = {
    id: movieData.id.toString(),
    title: movieData.title,
    year: movieData.release_date
      ? movieData.release_date.substring(0, 4)
      : "Н/Д",
    rating: movieData.vote_average ? movieData.vote_average.toFixed(1) : "0.0",
    description: movieData.overview || "Опис відсутній.",
    poster: `https://image.tmdb.org/t/p/w500${movieData.poster_path}`,
    backdrop: `https://image.tmdb.org/t/p/w1280${movieData.backdrop_path || movieData.poster_path}`,
    genres: movieData.genres
      ? movieData.genres.map((g: any) => g.name).join(", ")
      : "Кіно",
  };

  const isFavorite = favorites.some((m) => m.id === formattedMovie.id);
  const actors = movieData.credits?.cast?.slice(0, 10) || [];

  const trailer =
    movieData.videos?.results?.find(
      (v: any) => v.site === "YouTube" && v.type === "Trailer",
    ) || movieData.videos?.results?.find((v: any) => v.site === "YouTube");

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={{ uri: formattedMovie.backdrop }}
          style={styles.poster}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={32} color="#ffffff" />
          </TouchableOpacity>

          <LinearGradient
            colors={theme.gradient as any}
            style={styles.gradient}
          >
            <Text style={[styles.title, { color: theme.text }]}>
              {formattedMovie.title}
            </Text>
            <View style={styles.metaRow}>
              <Text
                style={[styles.year, { color: theme.metaText }]}
                numberOfLines={1}
              >
                {formattedMovie.year} • {formattedMovie.genres}
              </Text>
              <View
                style={[
                  styles.ratingBadge,
                  { backgroundColor: theme.ratingBg },
                ]}
              >
                <Ionicons name="star" size={16} color="#fbbf24" />
                <Text style={[styles.ratingText, { color: theme.text }]}>
                  {formattedMovie.rating}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>

        <View style={styles.content}>
          <TouchableOpacity
            style={[
              styles.favoriteButton,
              isFavorite && { backgroundColor: theme.favActiveBg },
            ]}
            onPress={() => toggleFavorite(formattedMovie)}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={24}
              color={isFavorite ? theme.text : "#ffffff"}
            />
            <Text
              style={[
                styles.favoriteButtonText,
                isFavorite && { color: theme.text },
              ]}
            >
              {isFavorite ? "Видалити з улюблених" : "Додати в обране"}
            </Text>
          </TouchableOpacity>

          <Text style={[styles.sectionTitle, { color: theme.text }]}>Опис</Text>
          <Text style={[styles.description, { color: theme.subText }]}>
            {formattedMovie.description}
          </Text>

          {actors.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Актори
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.actorsContainer}
              >
                {actors.map((actor: any) => (
                  <View key={actor.id} style={styles.actorCard}>
                    {actor.profile_path ? (
                      <Image
                        source={{
                          uri: `https://image.tmdb.org/t/p/w185${actor.profile_path}`,
                        }}
                        style={[
                          styles.actorImage,
                          { backgroundColor: theme.actorBg },
                        ]}
                      />
                    ) : (
                      <View
                        style={[
                          styles.actorImage,
                          styles.noImage,
                          { backgroundColor: theme.actorBg },
                        ]}
                      >
                        <Ionicons
                          name="person"
                          size={30}
                          color={theme.iconColor}
                        />
                      </View>
                    )}
                    <Text
                      style={[styles.actorName, { color: theme.text }]}
                      numberOfLines={2}
                    >
                      {actor.name}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </>
          )}

          {trailer && (
            <View style={styles.trailerSection}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Трейлер
              </Text>
              <TouchableOpacity
                style={styles.trailerContainer}
                onPress={() =>
                  Linking.openURL(
                    `https://www.youtube.com/watch?v=${trailer.key}`,
                  )
                }
                activeOpacity={0.8}
              >
                <ImageBackground
                  source={{
                    uri: `https://img.youtube.com/vi/${trailer.key}/hqdefault.jpg`,
                  }}
                  style={styles.trailerThumbnail}
                  imageStyle={{ borderRadius: 12 }}
                >
                  <View style={styles.playButtonOverlay}>
                    <Ionicons
                      name="play"
                      size={40}
                      color="#ffffff"
                      style={{ marginLeft: 4 }}
                    />
                  </View>
                </ImageBackground>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  poster: { width: "100%", height: 550, justifyContent: "flex-end" },
  backButton: {
    position: "absolute",
    top: 50,
    left: 16,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    padding: 4,
  },
  gradient: {
    height: 250,
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    fontFamily: "e-Ukraine",
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  year: { fontSize: 14, fontFamily: "e-Ukraine", flex: 1, marginRight: 10 },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  ratingText: { fontSize: 16, fontWeight: "bold", fontFamily: "e-Ukraine" },
  content: { padding: 16 },
  favoriteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ef4444",
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 24,
    gap: 8,
  },
  favoriteButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "e-Ukraine",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    fontFamily: "e-Ukraine",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    fontFamily: "e-Ukraine",
    lineHeight: 24,
    marginBottom: 30,
  },
  actorsContainer: { marginBottom: 30 },
  actorCard: { width: 80, marginRight: 16, alignItems: "center" },
  actorImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 8,
  },
  noImage: {
    justifyContent: "center",
    alignItems: "center",
  },
  actorName: {
    fontSize: 12,
    fontFamily: "e-Ukraine",
    textAlign: "center",
    fontWeight: "500",
  },
  trailerSection: {
    marginBottom: 40,
  },
  trailerContainer: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    overflow: "hidden",
  },
  trailerThumbnail: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  playButtonOverlay: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(239, 68, 68, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
});
