import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { Language } from '../types/clinic.ts';

interface ClinicMapProps {
  placeId: string;
  clinicName: string;
  address: string;
  landmarkNote: string;
  shareUrl: string;
  lang: Language;
  quotaExceeded: boolean;
}

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
  googleMapsURI: string;
}

const ClinicPlaceContent: React.FC<{
  placeId: string;
  clinicName: string;
  address: string;
  shareUrl: string;
  onUnavailable: () => void;
}> = ({ placeId, clinicName, address, shareUrl, onUnavailable }) => {
  const placesLib = useMapsLibrary('places');
  const [resolved, setResolved] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    async function loadPlace() {
      try {
        const place = new placesLib!.Place({ id: placeId });
        await place.fetchFields({
          fields: ['location', 'displayName', 'formattedAddress', 'googleMapsURI'],
        });
        if (!cancelled && place.location) {
          setResolved({
            lat: place.location.lat(),
            lng: place.location.lng(),
            displayName: place.displayName || clinicName,
            formattedAddress: place.formattedAddress || address,
            googleMapsURI: place.googleMapsURI || shareUrl,
          });
          return;
        }
      } catch {
        // Fallback to Places API (New) text search
      }

      try {
        const { places } = await placesLib!.Place.searchByText({
          textQuery: `${clinicName} 63/C Asad Avenue Mohammadpur Dhaka`,
          fields: ['location', 'displayName', 'formattedAddress', 'googleMapsURI'],
          maxResultCount: 1,
        });
        if (!cancelled && places && places[0]?.location) {
          const p = places[0];
          setResolved({
            lat: p.location!.lat(),
            lng: p.location!.lng(),
            displayName: p.displayName || clinicName,
            formattedAddress: p.formattedAddress || address,
            googleMapsURI: p.googleMapsURI || shareUrl,
          });
          return;
        }
      } catch {
        if (!cancelled) onUnavailable();
      }
    }

    void loadPlace();
    return () => {
      cancelled = true;
    };
  }, [placesLib, placeId, clinicName, address, shareUrl, onUnavailable]);

  if (!resolved) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-[#E8F6F4] text-[#103B4A] text-sm">
        Loading verified clinic map...
      </div>
    );
  }

  const pos = { lat: resolved.lat, lng: resolved.lng };

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={pos}
      defaultZoom={16}
      gestureHandling="cooperative"
      disableDefaultUI={false}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={pos}
        title={resolved.displayName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#103B4A" borderColor="#0B2A35" glyphColor="#E8F6F4" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-[#172B38]">
            <p className="font-semibold text-sm text-[#103B4A]">{resolved.displayName}</p>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {resolved.formattedAddress}
            </p>
            <a
              href={resolved.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#159C98] hover:underline"
            >
              Open in Google Maps
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export const ClinicMap: React.FC<ClinicMapProps> = ({
  placeId,
  clinicName,
  address,
  landmarkNote,
  shareUrl,
  lang,
  quotaExceeded,
}) => {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';
  const [mapUnavailable, setMapUnavailable] = useState(false);

  const showInteractive = Boolean(apiKey) && !quotaExceeded && !mapUnavailable;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="h-[340px] md:h-[420px] w-full relative bg-[#E8F6F4]">
        {showInteractive ? (
          <APIProvider
            apiKey={apiKey}
            libraries={['places', 'marker']}
            language={lang === 'bn' ? 'bn' : 'en'}
            region="BD"
          >
            <ClinicPlaceContent
              placeId={placeId}
              clinicName={clinicName}
              address={address}
              shareUrl={shareUrl}
              onUnavailable={() => setMapUnavailable(true)}
            />
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E8F6F4] to-[#F8FAFC]">
            <div className="w-12 h-12 rounded-xl bg-[#103B4A] text-white flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-lg text-[#103B4A]">{clinicName}</h3>
            <p className="text-sm text-slate-600 max-w-md mt-2 leading-relaxed">{address}</p>
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#103B4A] text-white text-sm font-medium hover:bg-[#159C98] transition-colors"
            >
              <Navigation className="w-4 h-4" />
              {lang === 'bn' ? 'গুগল ম্যাপে দিকনির্দেশনা দেখুন' : 'Get Directions on Google Maps'}
            </a>
          </div>
        )}
      </div>

      <div className="px-5 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-slate-600 leading-relaxed">{landmarkNote}</p>
        <a
          href={shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#103B4A] hover:text-[#159C98] whitespace-nowrap shrink-0"
        >
          <Navigation className="w-3.5 h-3.5" />
          {lang === 'bn' ? 'গুগল ম্যাপ খুলুন' : 'Open Directions'}
        </a>
      </div>
    </div>
  );
};
