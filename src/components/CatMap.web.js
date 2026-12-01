import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { getImageSource } from '../utils/imageHelper';
import useAppTheme from '../theme/useAppTheme';

export default function CatMap({
  cats = [],
  animals = null,
  vets = [],
  location,
  onSelectCat,
  onSelectVet,
  fullScreen = false,
  onExpand = null,
}) {
  const list = animals || cats;
  const { isDark, colors, t, language } = useAppTheme();
  const isEn = language === 'en';
  const isPreviewExpandable = !fullScreen && typeof onExpand === 'function';

  const pinCardsContent = (
    <View style={styles.pinGrid}>
      {list.length === 0 ? (
        <View style={styles.emptyMapNotice}>
          <Text style={{ fontSize: 28, marginBottom: 4 }}>📍</Text>
          <Text style={[styles.emptyMapNoticeText, { color: colors.textMuted }]}>{t.mapNoLocation}</Text>
        </View>
      ) : (
        list.map((animal) => {
          const isDog = animal.isDog || animal.id?.includes('dog-');
          const speciesEmoji = isDog ? '🐶' : '🐱';
          const accentColor = isDog ? '#D97706' : colors.primary;

          return (
            <TouchableOpacity
              key={animal.id}
              style={[
                styles.pinCard,
                fullScreen && styles.pinCardFullScreen,
                { backgroundColor: isDark ? '#1E293B' : '#FFFFFF', borderColor: colors.border },
                isDog && (isDark ? { borderColor: '#4A331A' } : styles.pinCardDog),
              ]}
              activeOpacity={0.8}
              onPress={() => onSelectCat && onSelectCat(animal)}
            >
              <Image
                source={getImageSource(animal.photoUri || (animal.photos && animal.photos[0]))}
                style={[styles.catPinAvatar, fullScreen && styles.catPinAvatarFullScreen]}
              />
              <View style={styles.pinInfo}>
                <View style={styles.pinTitleRow}>
                  <Text style={[styles.catPinName, fullScreen && styles.catPinNameFullScreen, { color: colors.text }]}>
                    {animal.name}
                  </Text>
                  <Text style={styles.pinEmoji}>{speciesEmoji}</Text>
                </View>
                <Text style={[styles.catPinLocation, { color: colors.textSecondary }]}>
                  {typeof animal.location === 'object' ? animal.location?.regionName : animal.location}
                </Text>
                <Text style={[styles.catPinCoords, { color: colors.textMuted }]}>
                  {animal.location?.latitude
                    ? `${animal.location.latitude.toFixed(4)}, ${animal.location.longitude.toFixed(4)}`
                    : (isEn ? 'Location Saved' : 'Konum Kayıtlı')}
                </Text>
              </View>
              <View
                style={[
                  styles.actionArrowCircle,
                  { backgroundColor: isDog ? (isDark ? '#2D2310' : '#FEF3C7') : (isDark ? '#2D201A' : '#FFF0EA') },
                ]}
              >
                <Ionicons name="chevron-forward" size={14} color={accentColor} />
              </View>
            </TouchableOpacity>
          );
        })
      )}

      {vets.map((vet) => (
        <TouchableOpacity
          key={vet.id}
          style={[
            styles.pinCard,
            fullScreen && styles.pinCardFullScreen,
            { backgroundColor: isDark ? '#064E3B20' : '#ECFDF5', borderColor: isDark ? '#047857' : '#A7F3D0' },
          ]}
          activeOpacity={0.8}
          onPress={() => onSelectVet && onSelectVet(vet)}
        >
          <View
            style={[
              styles.catPinAvatar,
              fullScreen && styles.catPinAvatarFullScreen,
              { backgroundColor: '#10B981', alignItems: 'center', justifyContent: 'center' },
            ]}
          >
            <Text style={{ fontSize: fullScreen ? 24 : 22 }}>🩺</Text>
          </View>
          <View style={styles.pinInfo}>
            <View style={styles.pinTitleRow}>
              <Text style={[styles.catPinName, fullScreen && styles.catPinNameFullScreen, { color: colors.text }]}>
                {vet.clinicName}
              </Text>
              <Text style={styles.pinEmoji}>🩺</Text>
            </View>
            <Text style={[styles.catPinLocation, { color: '#059669' }]}>
              {vet.name} • {vet.regionName}
            </Text>
            <Text style={[styles.catPinCoords, { color: colors.textMuted }]}>
              {vet.latitude
                ? `${vet.latitude.toFixed(4)}, ${vet.longitude.toFixed(4)}`
                : (isEn ? 'Simulation Location' : 'Simülasyon Konumu')}
            </Text>
          </View>
          <View style={[styles.actionArrowCircle, { backgroundColor: isDark ? '#064E3B' : '#D1FAE5' }]}>
            <Ionicons name="chevron-forward" size={14} color="#10B981" />
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  if (fullScreen) {
    return (
      <ScrollView
        style={[styles.fullScreenScroll, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.fullScreenContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.fullScreenBannerRow}>
          <View style={[styles.liveIndicator, { backgroundColor: isDark ? '#143022' : Colors.greenLight }]}>
            <View style={styles.liveDot} />
            <Text style={[styles.liveText, { color: colors.green }]}>
              GPS {isEn ? 'Active' : 'Aktif'} • {list.length + vets.length} {isEn ? 'Pins' : 'Pin'}
            </Text>
          </View>
        </View>

        <Text style={[styles.webMapSubtitle, { color: colors.textSecondary, marginBottom: 14 }]}>
          {isEn
            ? 'Live location pins of our street furry friends and clinics. Tap any card to view profile:'
            : 'Patili dostlarımızın ve bölge kliniklerinin güncel konum pinleri aşağıdadır. Profiline gitmek istediğiniz karta tıklayın:'}
        </Text>

        {pinCardsContent}
      </ScrollView>
    );
  }

  return (
    <View style={[styles.webMapContainer, { backgroundColor: isDark ? colors.card : '#FFFBF9', borderColor: colors.border }]}>
      <TouchableOpacity
        activeOpacity={isPreviewExpandable ? 0.75 : 1}
        disabled={!isPreviewExpandable}
        onPress={onExpand}
      >
        <View style={styles.headerRow}>
          <View style={styles.titleWithIcon}>
            <Ionicons name="map-outline" size={18} color={colors.primary} />
            <Text style={[styles.webMapTitle, { color: colors.text }]}>{t.mapTitle}</Text>
          </View>

          <View style={styles.headerRightGroup}>
            <View style={[styles.liveIndicator, { backgroundColor: isDark ? '#143022' : Colors.greenLight }]}>
              <View style={styles.liveDot} />
              <Text style={[styles.liveText, { color: colors.green }]}>GPS {isEn ? 'Active' : 'Aktif'}</Text>
            </View>

            {isPreviewExpandable ? (
              <TouchableOpacity
                style={[
                  styles.webExpandBtn,
                  { backgroundColor: isDark ? '#2D201A' : '#FFF2EC', borderColor: isDark ? '#5C3D2E' : '#FFD9CB' },
                ]}
                onPress={onExpand}
                activeOpacity={0.8}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="expand-outline" size={13} color={colors.primary} />
                <Text style={[styles.webExpandBtnText, { color: colors.primary }]}>
                  {isEn ? 'Full Screen' : 'Tam Ekran'}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        <Text style={[styles.webMapSubtitle, { color: colors.textSecondary }]}>
          {isEn
            ? 'Live location pins of our street furry friends. Tap Full Screen to expand or tap an animal to view profile:'
            : 'Patili dostlarımızın (kedi & köpek) güncel konum pinleri aşağıda listelenmiştir. Büyütmek için Tam Ekran\'a dokunun:'}
        </Text>
      </TouchableOpacity>

      {/* İnteraktif Pinler Izgarası */}
      {pinCardsContent}
    </View>
  );
}

const styles = StyleSheet.create({
  webMapContainer: {
    backgroundColor: '#FFFBF9',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F8EDE7',
  },
  fullScreenScroll: {
    flex: 1,
    width: '100%',
  },
  fullScreenContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 90,
  },
  fullScreenBannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 6,
  },
  headerRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  webMapTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.text,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.greenLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 5,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.green,
  },
  liveText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#059669',
  },
  webExpandBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
  },
  webExpandBtnText: {
    fontSize: 11,
    fontWeight: '700',
  },
  webMapSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 12,
    lineHeight: 16,
  },
  pinGrid: {
    gap: 8,
  },
  emptyMapNotice: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyMapNoticeText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  pinCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#F3E8E2',
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  pinCardFullScreen: {
    padding: 14,
    borderRadius: 18,
  },
  pinCardDog: {
    borderColor: '#FDE68A',
  },
  catPinAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.primaryLight,
    marginRight: 10,
  },
  catPinAvatarFullScreen: {
    width: 54,
    height: 54,
    borderRadius: 16,
    marginRight: 12,
  },
  pinInfo: {
    flex: 1,
  },
  pinTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  catPinName: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.text,
  },
  catPinNameFullScreen: {
    fontSize: 16,
  },
  pinEmoji: {
    fontSize: 13,
  },
  catPinLocation: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  catPinCoords: {
    fontSize: 10,
    color: Colors.textMuted,
    marginTop: 1,
  },
  actionArrowCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 6,
  },
});
