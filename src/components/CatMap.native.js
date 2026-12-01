import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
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
  recenterTrigger = 0,
}) {
  const list = animals || cats;
  const mapRef = React.useRef(null);
  const { language } = useAppTheme();
  const isEn = language === 'en';

  // Varsayılan odak: İstanbul'daki hayvan ve kliniklerin orta noktası (Bayrampaşa - Fatih aksı)
  const initialRegion = location || {
    latitude: 41.040,
    longitude: 28.920,
    latitudeDelta: 0.09,
    longitudeDelta: 0.09,
  };

  const fitAllMarkers = React.useCallback(
    (delayMs = 600) => {
      const coords = [];
      list.forEach((a) => {
        if (a.location?.latitude && a.location?.longitude) {
          coords.push({ latitude: a.location.latitude, longitude: a.location.longitude });
        }
      });
      vets.forEach((v) => {
        if (v.latitude && v.longitude) {
          coords.push({ latitude: v.latitude, longitude: v.longitude });
        }
      });

      if (coords.length > 0 && mapRef.current?.fitToCoordinates) {
        const edgePadding = fullScreen
          ? { top: 135, right: 50, bottom: 100, left: 50 }
          : { top: 40, right: 40, bottom: 40, left: 40 };

        if (delayMs === 0) {
          mapRef.current?.fitToCoordinates(coords, { edgePadding, animated: true });
          return null;
        }

        return setTimeout(() => {
          mapRef.current?.fitToCoordinates(coords, { edgePadding, animated: true });
        }, delayMs);
      }
      return null;
    },
    [list, vets, fullScreen]
  );

  React.useEffect(() => {
    const timer = fitAllMarkers(600);
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [fitAllMarkers]);

  React.useEffect(() => {
    if (recenterTrigger > 0) {
      fitAllMarkers(0);
    }
  }, [recenterTrigger, fitAllMarkers]);

  const isPreviewExpandable = !fullScreen && typeof onExpand === 'function';

  return (
    <View style={fullScreen ? styles.fullScreenContainer : styles.compactContainer}>
      <MapView
        ref={mapRef}
        style={fullScreen ? styles.fullScreenMap : styles.map}
        initialRegion={initialRegion}
        showsUserLocation={true}
        showsCompass={fullScreen}
        showsMyLocationButton={false}
        scrollEnabled={!isPreviewExpandable}
        zoomEnabled={!isPreviewExpandable}
        rotateEnabled={!isPreviewExpandable}
        pitchEnabled={!isPreviewExpandable}
      >
        {list.map((animal) => {
          const lat = animal.location?.latitude || 40.988;
          const lng = animal.location?.longitude || 29.025;
          const isDog = animal.isDog || animal.id?.includes('dog-');
          const emoji = isDog ? '🐶' : '🐱';
          const borderColor = isDog ? '#D97706' : '#FF6B6B';

          return (
            <Marker
              key={animal.id}
              coordinate={{ latitude: lat, longitude: lng }}
              title={animal.name}
              description={animal.breed}
            >
              <View style={[styles.customMarker, { borderColor }]}>
                <Text style={styles.markerText}>{emoji}</Text>
              </View>
              <Callout onPress={() => onSelectCat && onSelectCat(animal)}>
                <View style={styles.callout}>
                  <Text style={styles.calloutTitle}>{animal.name}</Text>
                  <Text style={[styles.calloutSub, { color: borderColor }]}>
                    {isEn ? 'View Profile ➔' : 'Detaya Git ➔'}
                  </Text>
                </View>
              </Callout>
            </Marker>
          );
        })}

        {vets.map((vet) => {
          if (!vet.latitude || !vet.longitude) return null;
          return (
            <Marker
              key={vet.id}
              coordinate={{ latitude: vet.latitude, longitude: vet.longitude }}
              title={vet.clinicName}
              description={vet.name}
            >
              <View style={[styles.customMarker, { borderColor: '#10B981' }]}>
                <Text style={styles.markerText}>🩺</Text>
              </View>
              <Callout onPress={() => onSelectVet && onSelectVet(vet)}>
                <View style={styles.callout}>
                  <Text style={styles.calloutTitle}>{vet.clinicName}</Text>
                  <Text style={{ fontSize: 11, color: '#4B5563', marginTop: 1 }}>{vet.name}</Text>
                  <Text style={[styles.calloutSub, { color: '#10B981' }]}>
                    {isEn ? 'Clinic Details ➔' : 'Hekim Detayı ➔'}
                  </Text>
                </View>
              </Callout>
            </Marker>
          );
        })}
      </MapView>

      {/* Küçük harita önizlemesinde dokununca tam ekrana büyütme katmanı */}
      {isPreviewExpandable ? (
        <TouchableOpacity
          style={styles.expandOverlay}
          activeOpacity={0.85}
          onPress={onExpand}
          accessibilityRole="button"
          accessibilityLabel={isEn ? 'Open full screen map' : 'Haritayı tam ekran aç'}
        >
          <View style={styles.expandBadge}>
            <Ionicons name="expand-outline" size={14} color="#FFFFFF" />
            <Text style={styles.expandBadgeText}>
              {isEn ? 'Full Screen' : 'Tam Ekran'}
            </Text>
          </View>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  compactContainer: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  fullScreenContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  map: {
    width: '100%',
    height: 200,
    borderRadius: 16,
  },
  fullScreenMap: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  expandOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 10,
    zIndex: 10,
    elevation: 10,
  },
  expandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(15, 23, 42, 0.78)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
  },
  expandBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  customMarker: {
    backgroundColor: '#FFFFFF',
    padding: 6,
    borderRadius: 18,
    borderWidth: 2,
  },
  markerText: {
    fontSize: 16,
  },
  callout: {
    padding: 8,
    alignItems: 'center',
  },
  calloutTitle: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  calloutSub: {
    fontSize: 12,
    marginTop: 2,
    fontWeight: '600',
  },
});
