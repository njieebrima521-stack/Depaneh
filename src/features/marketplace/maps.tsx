import { useEffect, useRef, useState } from "react";
import {
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import {
  Crosshair,
  ExternalLink,
  MapPin,
  Navigation,
  Radio,
  Square,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { GeoPoint } from "./data";

const MAPS_API_KEY = (import.meta.env["VITE_GOOGLE_MAPS_API_KEY"] as string | undefined) ?? "";
const ATTRIBUTION_IDS = ["gmp_mcp_codeassist_v1_aistudio"];
// Default map viewport centered on Greater Banjul / Serrekunda, The Gambia.
const DEFAULT_CENTER = { lat: 13.4383, lng: -16.6781 };

type RouteStepInfo = {
  instruction: string;
  distanceMeters: number;
};

type RouteSummary = {
  distanceMeters: number;
  durationMillis: number;
  steps: RouteStepInfo[];
};

export function formatCoords(point: GeoPoint): string {
  const latLabel = `${Math.abs(point.lat).toFixed(5)}° ${point.lat >= 0 ? "N" : "S"}`;
  const lngLabel = `${Math.abs(point.lng).toFixed(5)}° ${point.lng >= 0 ? "E" : "W"}`;
  return `${latLabel}, ${lngLabel}`;
}

function formatDistance(meters: number): string {
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
  return `${Math.round(meters)} m`;
}

function formatDuration(millis: number): string {
  const mins = Math.max(1, Math.round(millis / 60000));
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem ? `${hrs} hr ${rem} min` : `${hrs} hr`;
  }
  return `${mins} min`;
}

function useIsClient(): boolean {
  const [client, setClient] = useState(false);
  useEffect(() => {
    setClient(true);
  }, []);
  return client;
}

function buildDirectionsUrl(
  origin: GeoPoint | null,
  destination: GeoPoint | string,
  waypoint?: string,
): string {
  const params = new URLSearchParams({ api: "1", travelmode: "driving" });
  if (origin) params.set("origin", `${origin.lat},${origin.lng}`);
  if (typeof destination === "string") {
    params.set("destination", destination);
  } else {
    params.set("destination", `${destination.lat},${destination.lng}`);
  }
  if (waypoint?.trim()) params.set("waypoints", waypoint.trim());
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function PanToPoint({ point }: { point: GeoPoint | null }) {
  const map = useMap();
  const lat = point?.lat ?? null;
  const lng = point?.lng ?? null;
  useEffect(() => {
    if (!map || lat === null || lng === null) return;
    map.panTo({ lat, lng });
  }, [map, lat, lng]);
  return null;
}

function MissingMapsKeyNotice({ height }: { height: number }) {
  return (
    <div
      className="map-fallback"
      style={{ height: `${height}px` }}
      role="status"
      aria-live="polite"
    >
      <MapPin size={24} aria-hidden="true" />
      <p>
        Interactive map is currently unavailable. You can still enter your address and directions
        below.
      </p>
    </div>
  );
}

export function LocationPickerMap({
  value,
  onChange,
}: {
  value: GeoPoint | undefined;
  onChange: (point: GeoPoint | undefined) => void;
}) {
  const isClient = useIsClient();
  const [locating, setLocating] = useState(false);
  const [watching, setWatching] = useState(false);
  const [geoError, setGeoError] = useState("");
  const watchIdRef = useRef<number | null>(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    return () => {
      if (
        watchIdRef.current !== null &&
        typeof navigator !== "undefined" &&
        navigator.geolocation
      ) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
    };
  }, []);

  function stopWatching() {
    if (watchIdRef.current !== null && typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setWatching(false);
  }

  function handlePinOnce() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoError(
        "Location services are not supported in this browser. Tap the map to place your pin.",
      );
      return;
    }
    setGeoError("");
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        onChangeRef.current({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
          accuracy: Math.round(pos.coords.accuracy),
        });
      },
      (err) => {
        setLocating(false);
        setGeoError(
          err.code === err.PERMISSION_DENIED
            ? "Location permission denied. You can allow access in your browser or tap the map to drop a pin manually."
            : "Unable to get your GPS position right now. Tap the map to place your pin manually.",
        );
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 5000 },
    );
  }

  function handleToggleWatch() {
    if (watching) {
      stopWatching();
      return;
    }
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoError("Live GPS tracking is not supported in this browser.");
      return;
    }
    setGeoError("");
    setWatching(true);
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        onChangeRef.current({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
          accuracy: Math.round(pos.coords.accuracy),
        });
      },
      (err) => {
        stopWatching();
        setGeoError(
          err.code === err.PERMISSION_DENIED
            ? "Live location permission denied."
            : "Live location signal was interrupted.",
        );
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 3000 },
    );
  }

  const center = value ? { lat: value.lat, lng: value.lng } : DEFAULT_CENTER;

  return (
    <div className="map-section">
      <div className="map-toolbar">
        <div className="map-toolbar-actions">
          <button
            type="button"
            className="btn secondary map-btn"
            disabled={locating}
            onClick={handlePinOnce}
          >
            <Crosshair size={15} aria-hidden="true" />
            {locating ? "Finding location..." : "Pin my live location"}
          </button>
          <button
            type="button"
            className={`btn map-btn ${watching ? "map-btn-active" : "ghost"}`}
            onClick={handleToggleWatch}
          >
            {watching ? (
              <>
                <Square size={13} aria-hidden="true" />
                Stop live sharing
              </>
            ) : (
              <>
                <Radio size={15} aria-hidden="true" />
                Share live GPS
              </>
            )}
          </button>
          {value && (
            <button
              type="button"
              className="btn ghost map-btn"
              onClick={() => {
                stopWatching();
                onChange(undefined);
              }}
            >
              Clear pin
            </button>
          )}
        </div>
        {value && (
          <div className="map-coords-readout">
            <MapPin size={13} aria-hidden="true" />
            <span>{formatCoords(value)}</span>
            {typeof value.accuracy === "number" && (
              <>
                <span aria-hidden="true">·</span>
                <span>±{value.accuracy} m</span>
              </>
            )}
          </div>
        )}
      </div>

      {geoError && (
        <p className="vin-error" role="alert">
          {geoError}
        </p>
      )}

      {!MAPS_API_KEY ? (
        <MissingMapsKeyNotice height={300} />
      ) : !isClient ? (
        <div className="map-fallback" style={{ height: "300px" }}>
          Loading map...
        </div>
      ) : (
        <div className="map-frame" style={{ height: "300px" }}>
          <APIProvider apiKey={MAPS_API_KEY} language="en" region="GM">
            <GoogleMap
              defaultCenter={center}
              defaultZoom={value ? 16 : 12}
              mapId="DEMO_MAP_ID"
              gestureHandling="greedy"
              streetViewControl={false}
              mapTypeControl={false}
              internalUsageAttributionIds={ATTRIBUTION_IDS}
              style={{ width: "100%", height: "100%" }}
              onClick={(ev) => {
                const ll = ev.detail.latLng;
                if (!ll) return;
                stopWatching();
                onChange({
                  lat: Number(ll.lat.toFixed(6)),
                  lng: Number(ll.lng.toFixed(6)),
                });
              }}
            >
              <PanToPoint point={value ?? null} />
              {value && (
                <AdvancedMarker
                  position={{ lat: value.lat, lng: value.lng }}
                  draggable
                  title="Vehicle location"
                  onDragEnd={(ev) => {
                    const pos = ev.latLng;
                    if (!pos) return;
                    stopWatching();
                    onChange({
                      lat: Number(pos.lat().toFixed(6)),
                      lng: Number(pos.lng().toFixed(6)),
                    });
                  }}
                >
                  <span className="map-pin-marker map-pin-primary" aria-hidden="true">
                    <span className="map-pin-dot" />
                  </span>
                </AdvancedMarker>
              )}
            </GoogleMap>
          </APIProvider>
        </div>
      )}

      <p className="map-caption">
        Tap the map or drag the pin to mark your exact breakdown spot. Location sharing requires
        your permission and can be stopped anytime. Powered by Google Maps.
      </p>
    </div>
  );
}

type PolylineLike = {
  getMap: () => unknown;
  setMap: (map: unknown) => void;
  setOptions: (opts: { strokeColor: string; strokeWeight: number }) => void;
};

type ComputedRouteLike = {
  createPolylines: () => PolylineLike[];
  viewport?: unknown;
  distanceMeters?: number;
  durationMillis?: number;
  legs?: Array<{
    steps?: Array<{
      instructions?: string;
      distanceMeters?: number;
    }>;
  }>;
};

type ComputeRoutesRequestLike = {
  origin: { lat: number; lng: number } | string;
  destination: { lat: number; lng: number } | string;
  intermediates?: Array<{ location: string | { lat: number; lng: number } }>;
  travelMode: "DRIVING";
  fields: string[];
};

type ComputeRoutesPromise = Promise<{ routes?: ComputedRouteLike[] }>;

function serializeEndpoint(value: GeoPoint | string | null | undefined): string {
  if (!value) return "";
  if (typeof value === "string") return value.trim();
  return `${value.lat.toFixed(4)},${value.lng.toFixed(4)}`;
}

function LiveRouteLayer({
  origin,
  destination,
  waypoint,
  onSummary,
  onError,
}: {
  origin: GeoPoint | null;
  destination: GeoPoint | string;
  waypoint?: string | undefined;
  onSummary: (summary: RouteSummary | null) => void;
  onError: (msg: string) => void;
}) {
  const map = useMap();
  const routesLib = useMapsLibrary("routes");
  const polylinesRef = useRef<PolylineLike[]>([]);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: ComputeRoutesPromise } | null>(null);
  const onSummaryRef = useRef(onSummary);
  const onErrorRef = useRef(onError);
  const originRef = useRef(origin);
  const destRef = useRef(destination);
  const waypointRef = useRef(waypoint);

  useEffect(() => {
    onSummaryRef.current = onSummary;
    onErrorRef.current = onError;
    originRef.current = origin;
    destRef.current = destination;
    waypointRef.current = waypoint;
  });

  const originKey = serializeEndpoint(origin);
  const destinationKey = serializeEndpoint(destination);
  const waypointKey = waypoint?.trim() ?? "";

  useEffect(() => {
    if (!originKey || !destinationKey) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;
      inFlightRef.current = null;
      onSummaryRef.current(null);
      return;
    }
    if (!routesLib || !map) return;

    const requestKey = `${originKey}->${waypointKey}->${destinationKey}:DRIVING`;
    if (lastFetchedKeyRef.current === requestKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    let activePromise: ComputeRoutesPromise;

    if (inFlightRef.current?.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;

      const currentOrigin = originRef.current;
      const currentDest = destRef.current;
      if (!currentOrigin) return;

      const req: ComputeRoutesRequestLike = {
        origin: { lat: currentOrigin.lat, lng: currentOrigin.lng },
        destination:
          typeof currentDest === "string"
            ? currentDest
            : { lat: currentDest.lat, lng: currentDest.lng },
        ...(waypointKey ? { intermediates: [{ location: waypointKey }] } : {}),
        travelMode: "DRIVING",
        fields: ["path", "distanceMeters", "durationMillis", "viewport", "legs"],
      };

      const routesApi = routesLib as unknown as {
        Route: {
          computeRoutes: (r: ComputeRoutesRequestLike) => ComputeRoutesPromise;
        };
      };
      activePromise = routesApi.Route.computeRoutes(req);
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    onErrorRef.current("");

    activePromise
      .then(({ routes }) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        lastFetchedKeyRef.current = requestKey;

        const primary = routes?.[0];
        if (!primary) {
          onSummaryRef.current(null);
          onErrorRef.current("No driving route found between these points.");
          return;
        }

        const newLines = primary.createPolylines();
        newLines.forEach((line: PolylineLike) => {
          line.setOptions({ strokeColor: "#2055df", strokeWeight: 5 });
          line.setMap(map);
        });
        polylinesRef.current = newLines;

        if (primary.viewport) {
          (map as unknown as { fitBounds: (bounds: unknown) => void }).fitBounds(primary.viewport);
        }

        const steps: RouteStepInfo[] = [];
        for (const leg of primary.legs ?? []) {
          for (const st of leg.steps ?? []) {
            const rawText = st.instructions?.trim();
            if (rawText) {
              steps.push({
                instruction: rawText,
                distanceMeters: st.distanceMeters ?? 0,
              });
            }
          }
        }

        onSummaryRef.current({
          distanceMeters: primary.distanceMeters ?? 0,
          durationMillis: primary.durationMillis ?? 0,
          steps,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        // Latch on failure so we never auto-retry a failing or rate-limited request.
        lastFetchedKeyRef.current = requestKey;
        onSummaryRef.current(null);
        const message = err instanceof Error ? err.message : "";
        if (/quota|429|RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT/i.test(message)) {
          window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
        }
        console.error("Route computation failed:", err);
        onErrorRef.current(
          "Unable to calculate driving route right now. You can open Google Maps directions directly below.",
        );
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, map, originKey, destinationKey, waypointKey]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
}

export function LiveNavigationMap({
  destinationCoords,
  destinationAddress,
  destinationLabel,
  pickupAddress,
  pickupLabel,
  mode = "mechanic",
  allowTracking = true,
}: {
  destinationCoords?: GeoPoint | undefined;
  destinationAddress: string;
  destinationLabel: string;
  pickupAddress?: string | undefined;
  pickupLabel?: string | undefined;
  mode?: "mechanic" | "delivery" | "customer";
  allowTracking?: boolean;
}) {
  const isClient = useIsClient();
  const [tracking, setTracking] = useState(false);
  const [liveOrigin, setLiveOrigin] = useState<GeoPoint | null>(null);
  const [geoError, setGeoError] = useState("");
  const [routeError, setRouteError] = useState("");
  const [summary, setSummary] = useState<RouteSummary | null>(null);
  const [showSteps, setShowSteps] = useState(false);
  const watchIdRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (
        watchIdRef.current !== null &&
        typeof navigator !== "undefined" &&
        navigator.geolocation
      ) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
    };
  }, []);

  function stopTracking() {
    if (watchIdRef.current !== null && typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setTracking(false);
  }

  function startTracking() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoError("Live GPS navigation is not supported in this browser.");
      return;
    }
    setGeoError("");
    setTracking(true);
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        setLiveOrigin({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
          accuracy: Math.round(pos.coords.accuracy),
        });
      },
      (err) => {
        stopTracking();
        setGeoError(
          err.code === err.PERMISSION_DENIED
            ? "Location permission denied. Enable GPS to view your live route."
            : "Unable to read your live GPS location.",
        );
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 4000 },
    );
  }

  const destination: GeoPoint | string = destinationCoords ?? destinationAddress;
  const center = destinationCoords
    ? { lat: destinationCoords.lat, lng: destinationCoords.lng }
    : liveOrigin
      ? { lat: liveOrigin.lat, lng: liveOrigin.lng }
      : DEFAULT_CENTER;

  const directionsHref = buildDirectionsUrl(liveOrigin, destination, pickupAddress);

  return (
    <div className="nav-map-panel">
      <div className="map-toolbar">
        <div className="map-toolbar-actions">
          {allowTracking && (
            <button
              type="button"
              className={`btn map-btn ${tracking ? "map-btn-active" : ""}`}
              onClick={tracking ? stopTracking : startTracking}
            >
              {tracking ? (
                <>
                  <Square size={13} aria-hidden="true" />
                  Stop live navigation
                </>
              ) : (
                <>
                  <Navigation size={14} aria-hidden="true" />
                  {mode === "delivery" ? "Start live delivery route" : "Start live navigation"}
                </>
              )}
            </button>
          )}
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn secondary map-btn"
          >
            Open in Google Maps
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
        {summary && (
          <div className="route-stats-inline">
            <span>{formatDistance(summary.distanceMeters)}</span>
            <span aria-hidden="true">·</span>
            <span>{formatDuration(summary.durationMillis)} ETA</span>
          </div>
        )}
      </div>

      {geoError && (
        <p className="vin-error" role="alert">
          {geoError}
        </p>
      )}
      {routeError && (
        <p className="vin-error" role="alert">
          {routeError}
        </p>
      )}

      {!MAPS_API_KEY ? (
        <MissingMapsKeyNotice height={320} />
      ) : !isClient ? (
        <div className="map-fallback" style={{ height: "320px" }}>
          Loading navigation map...
        </div>
      ) : (
        <div className="map-frame" style={{ height: "320px" }}>
          <APIProvider apiKey={MAPS_API_KEY} language="en" region="GM">
            <GoogleMap
              defaultCenter={center}
              defaultZoom={destinationCoords ? 15 : 12}
              mapId="DEMO_MAP_ID"
              gestureHandling="greedy"
              streetViewControl={false}
              mapTypeControl={false}
              internalUsageAttributionIds={ATTRIBUTION_IDS}
              style={{ width: "100%", height: "100%" }}
            >
              {destinationCoords && (
                <AdvancedMarker
                  position={{ lat: destinationCoords.lat, lng: destinationCoords.lng }}
                  title={destinationLabel}
                >
                  <span className="map-pin-marker map-pin-primary" aria-hidden="true">
                    <span className="map-pin-dot" />
                  </span>
                </AdvancedMarker>
              )}
              {liveOrigin && (
                <AdvancedMarker
                  position={{ lat: liveOrigin.lat, lng: liveOrigin.lng }}
                  title="Your live location"
                >
                  <span className="map-pin-marker map-pin-live" aria-hidden="true">
                    <span className="map-pin-dot" />
                  </span>
                </AdvancedMarker>
              )}
              {liveOrigin && (
                <LiveRouteLayer
                  origin={liveOrigin}
                  destination={destination}
                  waypoint={pickupAddress}
                  onSummary={setSummary}
                  onError={setRouteError}
                />
              )}
            </GoogleMap>
          </APIProvider>
        </div>
      )}

      <div className="nav-map-meta">
        <span>
          <strong>{destinationLabel}:</strong>{" "}
          {destinationCoords ? formatCoords(destinationCoords) : destinationAddress}
        </span>
        {pickupAddress && (
          <span>
            <span aria-hidden="true"> · </span>
            <strong>{pickupLabel ?? "Pickup"}:</strong> {pickupAddress}
          </span>
        )}
      </div>

      {summary && summary.steps.length > 0 && (
        <div className="route-steps-wrap">
          <button
            type="button"
            className="route-steps-toggle"
            onClick={() => setShowSteps((v) => !v)}
          >
            <span>Turn-by-turn directions ({summary.steps.length} steps)</span>
            {showSteps ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
          {showSteps && (
            <ol className="route-steps-list">
              {summary.steps.map((s, idx) => (
                <li key={idx}>
                  <span>{s.instruction}</span>
                  <small>{formatDistance(s.distanceMeters)}</small>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </div>
  );
}
