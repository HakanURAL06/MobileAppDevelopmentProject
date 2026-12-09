import React, { useEffect, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Colors } from '../theme/colors';
import useAppTheme from '../theme/useAppTheme';

const OSM_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_ATTRIBUTION = '&copy; OpenStreetMap contributors';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function ensureCustomLeafletStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('sat-leaflet-custom-css')) return;

  const style = document.createElement('style');
  style.id = 'sat-leaflet-custom-css';
  style.textContent = `
    .sat-custom-div-icon {
      background: transparent !important;
      border: none !important;
    }
    .sat-marker-pin {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: #ffffff;
      border: 2.5px solid #ff6b6b;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25);
      transition: transform 0.15s ease;
      cursor: pointer;
    }
    .sat-marker-pin:hover {
      transform: scale(1.12);
    }
    .leaflet-popup-content-wrapper {
      border-radius: 14px !important;
      padding: 2px !important;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18) !important;
    }
    .leaflet-popup-content {
      margin: 10px 12px !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .sat-popup-box {
      text-align: center;
      min-width: 140px;
    }
    .sat-popup-title {
      font-weight: 800;
      font-size: 14px;
      color: #111827;
      margin-bottom: 2px;
    }
    .sat-popup-sub {
      font-size: 11px;
      color: #6b7280;
      margin-bottom: 8px;
    }
    .sat-popup-btn {
      display: inline-block;
      width: 100%;
      box-sizing: border-box;
      border: none;
      border-radius: 9px;
      padding: 6px 10px;
      font-size: 12px;
      font-weight: 700;
      color: #ffffff;
      cursor: pointer;
    }
    .sat-popup-btn:hover {
      opacity: 0.9;
    }
    .sat-map-dark .leaflet-tile-pane {
      filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%);
    }
    .sat-map-dark .leaflet-control-attribution {
      background: rgba(15, 23, 42, 0.78) !important;
      color: #cbd5e1 !important;
    }
    .sat-map-dark .leaflet-control-attribution a {
      color: #93c5fd !important;
    }
  `;
  document.head.appendChild(style);
}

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
  const { isDark, language } = useAppTheme();
  const isEn = language === 'en';
  const isPreviewExpandable = !fullScreen && typeof onExpand === 'function';

  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersLayerRef = useRef(null);
  const onSelectCatRef = useRef(onSelectCat);
  const onSelectVetRef = useRef(onSelectVet);
  const hasFittedInitiallyRef = useRef(false);

  onSelectCatRef.current = onSelectCat;
  onSelectVetRef.current = onSelectVet;

  const fitBoundsToMarkers = useCallback(
    (animate = true) => {
      const map = mapRef.current;
      if (!map) return;

      const coords = [];
      list.forEach((a) => {
        if (a?.location?.latitude && a?.location?.longitude) {
          coords.push([a.location.latitude, a.location.longitude]);
        }
      });
      vets.forEach((v) => {
        if (v?.latitude && v?.longitude) {
          coords.push([v.latitude, v.longitude]);
        }
      });

      if (coords.length > 0) {
        const bounds = L.latLngBounds(coords);
        map.fitBounds(bounds, {
          padding: fullScreen ? [60, 60] : [32, 32],
          maxZoom: 16,
          animate,
        });
      }
    },
    [list, vets, fullScreen]
  );

  // 1. Haritayı başlat ve boyut değişimlerinde invalidateSize() çalıştır
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    ensureCustomLeafletStyles();

    const startLat = location?.latitude || 41.032;
    const startLng = location?.longitude || 28.928;

    const map = L.map(el, {
      center: [startLat, startLng],
      zoom: 12,
      zoomControl: true,
      attributionControl: true,
      scrollWheelZoom: fullScreen,
    });

    const tileLayer = L.tileLayer(OSM_TILE_URL, {
      attribution: TILE_ATTRIBUTION,
      maxZoom: 19,
    }).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);

    mapRef.current = map;
    tileLayerRef.current = tileLayer;
    markersLayerRef.current = markersLayer;

    if (isDark) {
      el.classList.add('sat-map-dark');
    } else {
      el.classList.remove('sat-map-dark');
    }

    // Tab geçişleri ve tam ekran dönüşümleri için boyut yenileme
    const timers = [
      setTimeout(() => map.invalidateSize(), 80),
      setTimeout(() => map.invalidateSize(), 350),
    ];

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (mapRef.current) {
          mapRef.current.invalidateSize();
        }
      });
      resizeObserver.observe(el);
    }

    return () => {
      timers.forEach(clearTimeout);
      if (resizeObserver) resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
      hasFittedInitiallyRef.current = false;
    };
  }, [fullScreen]);

  // 2. Tema değiştiğinde harita görünümünü (Açık / Koyu) CSS filtresiyle güncelle
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (isDark) {
      el.classList.add('sat-map-dark');
    } else {
      el.classList.remove('sat-map-dark');
    }
  }, [isDark]);

  // 3. Hayvan ve veteriner pinlerini çiz
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    // Aynı koordinattaki kardeş hayvanların (örn. Habeş & Tipsiz) üst üste binmesini önle
    const coordUsage = {};
    const getOffsetCoord = (lat, lng) => {
      const key = `${Number(lat).toFixed(5)},${Number(lng).toFixed(5)}`;
      const count = coordUsage[key] || 0;
      coordUsage[key] = count + 1;
      if (count === 0) return [lat, lng];
      const angle = (count * 137.5 * Math.PI) / 180;
      const offset = 0.00022 * count;
      return [lat + Math.cos(angle) * offset, lng + Math.sin(angle) * offset];
    };

    list.forEach((animal) => {
      const rawLat = animal?.location?.latitude;
      const rawLng = animal?.location?.longitude;
      if (!rawLat || !rawLng) return;

      const [lat, lng] = getOffsetCoord(rawLat, rawLng);
      const isDog = animal.isDog || animal.id?.includes('dog-');
      const emoji = isDog ? '🐶' : '🐱';
      const accentColor = isDog ? '#D97706' : '#FF6B6B';
      const regionName =
        typeof animal.location === 'object' ? animal.location?.regionName : animal.location;

      const icon = L.divIcon({
        className: 'sat-custom-div-icon',
        html: `<div class="sat-marker-pin" style="border-color: ${accentColor};">${emoji}</div>`,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
        popupAnchor: [0, -20],
      });

      const marker = L.marker([lat, lng], { icon }).addTo(layer);

      const popupEl = document.createElement('div');
      popupEl.className = 'sat-popup-box';
      popupEl.innerHTML = `
        <div class="sat-popup-title">${escapeHtml(animal.name)} ${emoji}</div>
        <div class="sat-popup-sub">${escapeHtml(animal.breed || '')}${regionName ? ' • ' + escapeHtml(regionName) : ''}</div>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sat-popup-btn';
      btn.style.backgroundColor = accentColor;
      btn.textContent = isEn ? 'View Profile ➔' : 'Detaya Git ➔';
      btn.onclick = (e) => {
        e.stopPropagation();
        if (onSelectCatRef.current) onSelectCatRef.current(animal);
      };
      popupEl.appendChild(btn);

      marker.bindPopup(popupEl);
    });

    vets.forEach((vet) => {
      if (!vet?.latitude || !vet?.longitude) return;

      const [lat, lng] = getOffsetCoord(vet.latitude, vet.longitude);
      const icon = L.divIcon({
        className: 'sat-custom-div-icon',
        html: `<div class="sat-marker-pin" style="border-color: #10B981;">🩺</div>`,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
        popupAnchor: [0, -20],
      });

      const marker = L.marker([lat, lng], { icon }).addTo(layer);

      const popupEl = document.createElement('div');
      popupEl.className = 'sat-popup-box';
      popupEl.innerHTML = `
        <div class="sat-popup-title">${escapeHtml(vet.clinicName)}</div>
        <div class="sat-popup-sub">${escapeHtml(vet.name)} • ${escapeHtml(vet.regionName || '')}</div>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sat-popup-btn';
      btn.style.backgroundColor = '#10B981';
      btn.textContent = isEn ? 'Clinic Details ➔' : 'Hekim Detayı ➔';
      btn.onclick = (e) => {
        e.stopPropagation();
        if (onSelectVetRef.current) onSelectVetRef.current(vet);
      };
      popupEl.appendChild(btn);

      marker.bindPopup(popupEl);
    });

    // İlk yüklemede ve filtre değişiminde pinleri ekrana sığdır
    const fitTimer = setTimeout(() => {
      map.invalidateSize();
      fitBoundsToMarkers(hasFittedInitiallyRef.current);
      hasFittedInitiallyRef.current = true;
    }, 150);

    return () => clearTimeout(fitTimer);
  }, [list, vets, isEn, fitBoundsToMarkers]);

  // 4. Yeniden Ortala (recenter) tetiklendiğinde pinlere odaklan
  useEffect(() => {
    if (recenterTrigger > 0) {
      mapRef.current?.invalidateSize();
      fitBoundsToMarkers(true);
    }
  }, [recenterTrigger, fitBoundsToMarkers]);

  return (
    <View style={fullScreen ? styles.fullScreenContainer : styles.compactContainer}>
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100%',
          minHeight: fullScreen ? '100%' : 240,
          borderRadius: fullScreen ? 0 : 16,
          overflow: 'hidden',
          zIndex: 1,
        }}
      />

      {/* Sağ üstte yüksek kontrastlı, haritayı kaydırmayı engellemeyen Tam Ekran butonu */}
      {isPreviewExpandable ? (
        <TouchableOpacity
          style={styles.expandCornerBtn}
          activeOpacity={0.85}
          onPress={onExpand}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityRole="button"
          accessibilityLabel={isEn ? 'Open full screen map' : 'Haritayı tam ekran aç'}
        >
          <Ionicons name="expand" size={15} color={Colors.primary} />
          <Text style={styles.expandCornerText}>
            {isEn ? 'Full Screen' : 'Tam Ekran'}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  compactContainer: {
    width: '100%',
    height: 240,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  fullScreenContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    minHeight: 0,
    position: 'relative',
  },
  expandCornerBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#FFD9CB',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 10,
    zIndex: 1000,
  },
  expandCornerText: {
    color: '#1F2937',
    fontSize: 12,
    fontWeight: '800',
  },
});
