import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Switch,
  ScrollView,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useStore } from "../store";

export default function SettingsScreen() {
  // Дістаємо глобальну тему та функцію її зміни зі стору!
  const { favorites, clearFavorites, isDarkMode, toggleTheme } = useStore();

  const [modalConfig, setModalConfig] = useState({
    visible: false,
    type: "cache",
  });

  const closeModal = () => setModalConfig({ ...modalConfig, visible: false });
  const openModal = (type: string) => setModalConfig({ visible: true, type });

  const handleClearFavoritesClick = () => {
    if (favorites.length === 0) {
      openModal("empty");
    } else {
      openModal("clearFavorites");
    }
  };

  // Палітра кольорів залежно від теми
  const theme = {
    bg: isDarkMode ? "#000000" : "#f3f4f6",
    text: isDarkMode ? "#ffffff" : "#111827",
    cardBg: isDarkMode ? "#1c1c1e" : "#ffffff",
    subText: isDarkMode ? "#8e8e93" : "#6b7280",
    divider: isDarkMode ? "#2c2c2e" : "#e5e7eb",
    icon: isDarkMode ? "#d1d5db" : "#4b5563",
    modalBg: isDarkMode ? "#1c1c1e" : "#ffffff",
    cancelBtnBg: isDarkMode ? "#2c2c2e" : "#e5e7eb",
    cancelBtnText: isDarkMode ? "#ffffff" : "#111827",
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={[styles.headerTitle, { color: theme.text }]}>
        Налаштування
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.profileCard, { backgroundColor: theme.cardBg }]}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=11" }}
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <Text style={[styles.userName, { color: theme.text }]}>
              Ілллюшка
            </Text>
            <Text style={[styles.userEmail, { color: theme.subText }]}>
              p24user9@bcpep.org.ua
            </Text>
            <Text style={styles.userStats}>
              Збережено фільмів: {favorites.length}
            </Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Ionicons name="pencil" size={20} color="#ef4444" />
          </TouchableOpacity>
        </View>

        <Text style={[styles.sectionLabel, { color: theme.subText }]}>
          ВИГЛЯД
        </Text>
        <View style={[styles.settingsBlock, { backgroundColor: theme.cardBg }]}>
          <View style={styles.settingItem}>
            <View style={styles.settingItemLeft}>
              <Ionicons
                name={isDarkMode ? "moon" : "sunny"}
                size={24}
                color={theme.icon}
                style={styles.settingIcon}
              />
              <Text style={[styles.settingText, { color: theme.text }]}>
                {isDarkMode ? "Темна тема" : "Світла тема"}
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme} // Викликаємо глобальну зміну теми
              trackColor={{ false: "#d1d5db", true: "#ef4444" }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        <Text style={[styles.sectionLabel, { color: theme.subText }]}>
          ДАНІ
        </Text>
        <View style={[styles.settingsBlock, { backgroundColor: theme.cardBg }]}>
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => openModal("cache")}
          >
            <View style={styles.settingItemLeft}>
              <Ionicons
                name="layers"
                size={24}
                color={theme.icon}
                style={styles.settingIcon}
              />
              <Text style={[styles.settingText, { color: theme.text }]}>
                Очистити кеш
              </Text>
            </View>
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: theme.divider }]} />

          <TouchableOpacity
            style={styles.settingItem}
            onPress={handleClearFavoritesClick}
          >
            <View style={styles.settingItemLeft}>
              <Ionicons
                name="trash-outline"
                size={24}
                color="#ef4444"
                style={styles.settingIcon}
              />
              <Text style={[styles.settingText, { color: "#ef4444" }]}>
                Видалити всі улюблені
              </Text>
            </View>
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: theme.divider }]} />

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => openModal("logout")}
          >
            <View style={styles.settingItemLeft}>
              <Ionicons
                name="log-out-outline"
                size={24}
                color="#ef4444"
                style={styles.settingIcon}
              />
              <Text style={[styles.settingText, { color: "#ef4444" }]}>
                Вийти з акаунта
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: theme.subText }]}>
          Версія додатка 1.0.0
        </Text>
        <Text style={[styles.footerText, { color: theme.subText }]}>
          Розробник: robbezdsgn
        </Text>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalConfig.visible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: theme.modalBg, borderColor: theme.divider },
            ]}
          >
            {modalConfig.type === "cache" && (
              <>
                <Ionicons
                  name="checkmark-circle"
                  size={50}
                  color="#10b981"
                  style={{ marginBottom: 12 }}
                />
                <Text style={[styles.modalTitle, { color: theme.text }]}>
                  Кеш очищено
                </Text>
                <Text style={[styles.modalMessage, { color: theme.subText }]}>
                  Звільнено 142 МБ пам'яті вашого пристрою.
                </Text>
                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#10b981" }]}
                  onPress={closeModal}
                >
                  <Text style={styles.modalButtonText}>Чудово</Text>
                </TouchableOpacity>
              </>
            )}

            {modalConfig.type === "empty" && (
              <>
                <Ionicons
                  name="information-circle"
                  size={50}
                  color="#3b82f6"
                  style={{ marginBottom: 12 }}
                />
                <Text style={[styles.modalTitle, { color: theme.text }]}>
                  Пусто
                </Text>
                <Text style={[styles.modalMessage, { color: theme.subText }]}>
                  Ваш список улюблених і так порожній.
                </Text>
                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#3b82f6" }]}
                  onPress={closeModal}
                >
                  <Text style={styles.modalButtonText}>Зрозуміло</Text>
                </TouchableOpacity>
              </>
            )}

            {modalConfig.type === "clearFavorites" && (
              <>
                <Ionicons
                  name="trash"
                  size={50}
                  color="#ef4444"
                  style={{ marginBottom: 12 }}
                />
                <Text style={[styles.modalTitle, { color: theme.text }]}>
                  Видалити всі улюблені?
                </Text>
                <Text style={[styles.modalMessage, { color: theme.subText }]}>
                  Цю дію неможливо скасувати. Всі збережені фільми зникнуть.
                </Text>
                <View style={styles.modalRow}>
                  <TouchableOpacity
                    style={[
                      styles.modalCancelButton,
                      { backgroundColor: theme.cancelBtnBg },
                    ]}
                    onPress={closeModal}
                  >
                    <Text
                      style={[
                        styles.modalCancelText,
                        { color: theme.cancelBtnText },
                      ]}
                    >
                      Скасувати
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, { flex: 1 }]}
                    onPress={() => {
                      clearFavorites();
                      closeModal();
                    }}
                  >
                    <Text style={styles.modalButtonText}>Видалити</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            {modalConfig.type === "logout" && (
              <>
                <Ionicons
                  name="log-out"
                  size={50}
                  color="#ef4444"
                  style={{ marginBottom: 12 }}
                />
                <Text style={[styles.modalTitle, { color: theme.text }]}>
                  Вийти з акаунта?
                </Text>
                <Text style={[styles.modalMessage, { color: theme.subText }]}>
                  Вам доведеться знову вводити email та пароль для входу.
                </Text>
                <View style={styles.modalRow}>
                  <TouchableOpacity
                    style={[
                      styles.modalCancelButton,
                      { backgroundColor: theme.cancelBtnBg },
                    ]}
                    onPress={closeModal}
                  >
                    <Text
                      style={[
                        styles.modalCancelText,
                        { color: theme.cancelBtnText },
                      ]}
                    >
                      Залишитись
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, { flex: 1 }]}
                    onPress={() => {
                      closeModal();

                      setTimeout(() => {
                        // 1. Якщо є куди скидати історію — скидаємо (щоб кнопка "Назад" не повернула в додаток)
                        if (router.canDismiss()) {
                          router.dismissAll();
                        }
                        // 2. Жорсткий перехід по абсолютному шляху
                        router.replace({ pathname: "/" });
                      }, 150);
                    }}
                  >
                    <Text style={styles.modalButtonText}>Вийти</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 50 },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    fontFamily: "e-Ukraine",
    marginBottom: 24,
  },
  scrollContent: { paddingBottom: 20 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
  },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 16 },
  profileInfo: { flex: 1 },
  userName: {
    fontSize: 18,
    fontWeight: "600",
    fontFamily: "e-Ukraine",
    marginBottom: 2,
  },
  userEmail: { fontSize: 12, fontFamily: "e-Ukraine", marginBottom: 6 },
  userStats: {
    color: "#ef4444",
    fontSize: 12,
    fontWeight: "500",
    fontFamily: "e-Ukraine",
  },
  editBtn: { padding: 8 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    fontFamily: "e-Ukraine",
    marginBottom: 8,
    marginLeft: 4,
  },
  settingsBlock: { borderRadius: 12, marginBottom: 24, overflow: "hidden" },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  settingItemLeft: { flexDirection: "row", alignItems: "center" },
  settingIcon: { marginRight: 12 },
  settingText: { fontSize: 16, fontWeight: "500", fontFamily: "e-Ukraine" },
  divider: { height: 1, marginLeft: 52 },
  footer: { alignItems: "center", paddingVertical: 24 },
  footerText: { fontSize: 14, lineHeight: 20, fontFamily: "e-Ukraine" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  modalContent: {
    width: "100%",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    fontFamily: "e-Ukraine",
    marginBottom: 8,
    textAlign: "center",
  },
  modalMessage: {
    fontSize: 14,
    fontFamily: "e-Ukraine",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  modalButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
    backgroundColor: "#ef4444",
  },
  modalButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "e-Ukraine",
  },
  modalRow: { flexDirection: "row", width: "100%", gap: 12 },
  modalCancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  modalCancelText: {
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "e-Ukraine",
  },
});
