import { useCallback, useMemo, useState } from 'react';
import { LayoutChangeEvent, Platform, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { StormRecord } from '@/src/types';

const MAP_BASE_URL = 'https://stormchaser.local/';

interface StormMapViewProps {
  records: StormRecord[];
  center: { latitude: number; longitude: number };
  zoom: number;
}

function buildMapHtml(
  center: { latitude: number; longitude: number },
  zoom: number,
  records: StormRecord[],
  heightPx: number
): string {
  const markers = records.map((r) => ({
    lat: r.location.latitude,
    lng: r.location.longitude,
    title: r.stormType,
    desc: new Date(r.capturedAt).toLocaleString(),
  }));

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; width: 100%; height: ${heightPx}px; overflow: hidden; background: #e8eef7; }
    #map { width: 100%; height: ${heightPx}px; }
    .leaflet-control-attribution { font-size: 9px !important; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    (function() {
      var center = [${center.latitude}, ${center.longitude}];
      var zoom = ${zoom};
      var markers = ${JSON.stringify(markers)};

      function boot() {
        if (typeof L === 'undefined') {
          setTimeout(boot, 50);
          return;
        }
        var map = L.map('map', {
          zoomControl: true,
          attributionControl: true,
          preferCanvas: true
        }).setView(center, zoom);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        if (markers.length > 0) {
          var group = L.featureGroup();
          markers.forEach(function(m) {
            L.marker([m.lat, m.lng])
              .bindPopup('<strong>' + m.title + '</strong><br/>' + m.desc)
              .addTo(group);
          });
          group.addTo(map);
          if (markers.length > 1) {
            map.fitBounds(group.getBounds().pad(0.15));
          }
        }

        setTimeout(function() { map.invalidateSize(); }, 250);
        setTimeout(function() { map.invalidateSize(); }, 800);
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
      } else {
        boot();
      }
    })();
  </script>
</body>
</html>`;
}

const ALLOWED_HOSTS = ['stormchaser.local', 'tile.openstreetmap.org', 'cdn.jsdelivr.net'];

function isAllowedUrl(url: string): boolean {
  if (!url || url === 'about:blank' || url.startsWith('data:')) return true;
  if (url.startsWith(MAP_BASE_URL)) return true;
  try {
    const { hostname } = new URL(url);
    return ALLOWED_HOSTS.some((h) => hostname === h || hostname.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

export function StormMapView({ records, center, zoom }: StormMapViewProps) {
  const [height, setHeight] = useState(360);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const h = Math.floor(e.nativeEvent.layout.height);
    if (h > 100) setHeight(h);
  }, []);

  const html = useMemo(
    () => buildMapHtml(center, zoom, records, height),
    [center.latitude, center.longitude, zoom, records, height]
  );

  return (
    <View style={styles.wrap} onLayout={onLayout}>
      <WebView
        key={`map-${height}-${records.length}`}
        originWhitelist={['https://*', 'http://*']}
        source={{ html, baseUrl: MAP_BASE_URL }}
        style={styles.webview}
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        setSupportMultipleWindows={false}
        mixedContentMode="always"
        allowsFullscreenVideo={false}
        onShouldStartLoadWithRequest={(req) => isAllowedUrl(req.url)}
        onOpenWindow={() => false}
        {...(Platform.OS === 'android' ? { androidLayerType: 'software' as const } : {})}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, minHeight: 360, backgroundColor: '#dbeafe' },
  webview: { flex: 1, opacity: 0.99 },
});
