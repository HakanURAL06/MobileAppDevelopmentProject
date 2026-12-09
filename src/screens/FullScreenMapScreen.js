import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import useCatStore from '../store/catStore';
import CatMap from '../components/CatMap';
import { Colors } from '../theme/colors';
import useAppTheme from '../theme/useAppTheme';

/**
 * Tam Ekran Harita Ekranı (FullScreenMapScreen)
 * Haritaya tıklandığında tüm ekranı kaplayacak şekilde açılır;
 * üstte geri çıkma / küçültme butonları ve hızlı tür filtreleri barındırır.
 */
export default function FullScreenMapScreen({ navigation, route }) {
  const cats = useCatStore((state) => state.cats || []);
  const dogs = useCatStore((state) => state.dogs || []);
  const vets = useCatStore((state) => state.vets || []);
  const { isDark, colors, t, language } = useAppTheme();
  const insets = useSafeAreaInsets();
  const isEn = language === 'en';
  const isWeb = Platform.OS === 'web';

  const initialFilter = route?.params?.initialFilter || 'all';
  const initialLocation = route?.params?.location || null;

  const [speciesFilter, setSpeciesFilter] = useState(initialFilter);
  const [recenterTrigger, setRecenterTrigger] = useState(0);

  const allAnimals = useMemo(() => {
    const catList = cats.map((c) => ({ ...c, isDog: false }));
    const dogList = dogs.map((d) => ({ ...d, isDog: true }));

    if (speciesFilter === 'cats') return catList;
    if (speciesFilter === 'dogs') return dogList;
    return [...catList, ...dogList];
  }, [cats, dogs, speciesFilter]);

  const handleGoBack = () => {
    if (navigation && navigation.canGoBack && navigation.canGoBack()) {
      navigation.goBack();
    } else if (navigation && navigation.navigate) {
      navigation.navigate('MainTabs', { screen: 'CatMap' });
    }
  };

  const handleSelectAnimal = (animal) => {
    if (animal.isDog || animal.id?.includes('dog-')) {
      navigation.navigate('DogDetail', {
        dogId: animal.id,
        dogName: animal.name,
      });
    } else {
      navigation.navigate('CatDetail', {
        catId: animal.id,
        catName: animal.name,
      });
    }
  };

  const handleSelectVet = (vet) => {
    navigation.navigate('VetDetail', {
      vetId: vet.id,
      vetName: vet.name,
    });
  };

  const surfaceBg = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.95)';
  const surfaceBorder = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.08)';
  const topOffset = Math.max(insets.top + 10, isWeb ? 14 : 44);
  const bottomOffset = Math.max(insets.bottom + 18, 26);

  const filterChips = (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.filterRow}
    >
      <TouchableOpacity
        style={[
          styles.filterChip,
          { backgroundColor: surfaceBg, borderColor: surfaceBorder },
          speciesFilter === 'all' && { backgroundColor: colors.text, borderColor: colors.text },
        ]}
        onPress={() => setSpeciesFilter('all')}
        activeOpacity={0.85}
      >
        <Text
          style={[
            styles.filterChipText,
            { color: colors.text },
            speciesFilter === 'all' && { color: isDark ? '#000000' : '#FFFFFF' },
          ]}
        >
          {t.filterAll} 🐾 ({cats.length + dogs.length})
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.filterChip,
          { backgroundColor: surfaceBg, borderColor: surfaceBorder },
          speciesFilter === 'cats' && styles.filterChipActiveCat,
        ]}
        onPress={() => setSpeciesFilter('cats')}
        activeOpacity={0.85}
      >
        <Text
          style={[
            styles.filterChipText,
            { color: colors.text },
            speciesFilter === 'cats' && styles.filterChipTextActive,
          ]}
        >
          {t.homeStatCats} 🐱 ({cats.length})
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.filterChip,
          { backgroundColor: surfaceBg, borderColor: surfaceBorder },
          speciesFilter === 'dogs' && styles.filterChipActiveDog,
        ]}
        onPress={() => setSpeciesFilter('dogs')}
        activeOpacity={0.85}
      >
        <Text
          style={[
            styles.filterChipText,
            { color: colors.text },
            speciesFilter === 'dogs' && styles.filterChipTextActive,
          ]}
        >
          {t.homeStatDogs} 🐶 ({dogs.length})
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );

  // Web ortamı için üst sabit geri dön + tam ekran harita düzeni
  if (isWeb) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View
          style={[
            styles.webTopBar,
            {
              backgroundColor: isDark ? colors.card : Colors.primary,
              paddingTop: topOffset,
            },
          ]}
        >
          <View style={styles.topActionRow}>
            <TouchableOpacity
              style={styles.webBackBtn}
              onPress={handleGoBack}
              activeOpacity={0.75}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
              <Text style={styles.webBackText}>{t.navBack}</Text>
            </TouchableOpacity>

            <Text style={styles.webHeaderTitle} numberOfLines={1}>
              {t.mapTitle}
            </Text>

            <TouchableOpacity
              style={styles.webShrinkBtn}
              onPress={handleGoBack}
              activeOpacity={0.75}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityLabel={isEn ? 'Exit full screen' : 'Tam ekrandan çık'}
            >
              <Ionicons name="contract-outline" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        <View
          style={[
            styles.webFilterBar,
            {
              backgroundColor: isDark ? colors.card : '#FFFFFF',
              borderBottomColor: colors.border,
            },
          ]}
        >
          {filterChips}
        </View>

        <View style={styles.webMapArea}>
          <CatMap
            animals={allAnimals}
            vets={vets}
            location={initialLocation}
            onSelectCat={handleSelectAnimal}
            onSelectVet={handleSelectVet}
            fullScreen={true}
            recenterTrigger={recenterTrigger}
          />

          <View style={[styles.floatingBottomWrap, { bottom: 32, zIndex: 1000 }]} pointerEvents="box-none">
            <View
              style={[
                styles.legendPill,
                { backgroundColor: surfaceBg, borderColor: surfaceBorder },
              ]}
            >
              <Text style={[styles.legendText, { color: colors.textSecondary }]}>
                🐱 {t.homeStatCats}  •  🐶 {t.homeStatDogs}  •  🩺 {isEn ? 'Clinics' : 'Klinik'}
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.recenterBtn,
                { backgroundColor: surfaceBg, borderColor: surfaceBorder },
              ]}
              onPress={() => setRecenterTrigger((prev) => prev + 1)}
              activeOpacity={0.8}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityRole="button"
              accessibilityLabel={isEn ? 'Fit all pins' : 'Tüm pinleri ortala'}
            >
              <Ionicons name="locate-outline" size={22} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  // Native (iOS / Android) tüm ekranı kaplayan canlı harita düzeni
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <CatMap
        animals={allAnimals}
        vets={vets}
        location={initialLocation}
        onSelectCat={handleSelectAnimal}
        onSelectVet={handleSelectVet}
        fullScreen={true}
        recenterTrigger={recenterTrigger}
      />

      {/* Üst Yüzen Geri Dön Butonu, Başlık, Küçültme ve Filtre Çubuğu */}
      <View style={[styles.floatingTopWrap, { top: topOffset }]} pointerEvents="box-none">
        <View style={styles.topActionRow} pointerEvents="box-none">
          <TouchableOpacity
            style={[
              styles.floatingBackBtn,
              { backgroundColor: surfaceBg, borderColor: surfaceBorder },
            ]}
            onPress={handleGoBack}
            activeOpacity={0.8}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityRole="button"
            accessibilityLabel={isEn ? 'Go back' : 'Geri dön'}
          >
            <Ionicons name="chevron-back" size={20} color={colors.text} />
            <Text style={[styles.floatingBackText, { color: colors.text }]}>{t.navBack}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.floatingCircleBtn,
              { backgroundColor: surfaceBg, borderColor: surfaceBorder },
            ]}
            onPress={handleGoBack}
            activeOpacity={0.8}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityRole="button"
            accessibilityLabel={isEn ? 'Exit full screen' : 'Tam ekrandan çık'}
          >
            <Ionicons name="contract-outline" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.floatingFilterWrap} pointerEvents="box-none">{filterChips}</View>
      </View>

      {/* Alt Yüzen Bilgi Etiketi ve Tüm Pinlere Odaklanma Butonu */}
      <View style={[styles.floatingBottomWrap, { bottom: bottomOffset }]} pointerEvents="box-none">
        <View
          style={[
            styles.legendPill,
            { backgroundColor: surfaceBg, borderColor: surfaceBorder },
          ]}
        >
          <Text style={[styles.legendText, { color: colors.textSecondary }]}>
            🐱 {t.homeStatCats}  •  🐶 {t.homeStatDogs}  •  🩺 {isEn ? 'Clinics' : 'Klinik'}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.recenterBtn,
            { backgroundColor: surfaceBg, borderColor: surfaceBorder },
          ]}
          onPress={() => setRecenterTrigger((prev) => prev + 1)}
          activeOpacity={0.8}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityRole="button"
          accessibilityLabel={isEn ? 'Fit all pins' : 'Tüm pinleri ortala'}
        >
          <Ionicons name="locate-outline" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  floatingTopWrap: {
    position: 'absolute',
    left: 14,
    right: 14,
    zIndex: 20,
    elevation: 12,
  },
  topActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  floatingBackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 6,
  },
  floatingBackText: {
    fontSize: 14,
    fontWeight: '800',
  },
  floatingCircleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 6,
  },
  floatingFilterWrap: {
    marginTop: 10,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    paddingRight: 8,
  },
  filterChip: {
    paddingVertical: 8,
    paddingHorizontal: 13,
    minHeight: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  filterChipActiveCat: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterChipActiveDog: {
    backgroundColor: '#D97706',
    borderColor: '#D97706',
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  floatingBottomWrap: {
    position: 'absolute',
    left: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 20,
    elevation: 12,
  },
  legendPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 5,
  },
  legendText: {
    fontSize: 11,
    fontWeight: '700',
  },
  recenterBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },
  webTopBar: {
    paddingHorizontal: 14,
    paddingBottom: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 6,
    zIndex: 10,
  },
  webBackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  webBackText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  webHeaderTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  webShrinkBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  webFilterBar: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  webMapArea: {
    flex: 1,
    minHeight: 0,
    position: 'relative',
  },
});
