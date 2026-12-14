import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { CalendarDays, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BIOSITES_BRAND, buildWhatsAppUrl } from '../data/biositesData';
import { WhatsAppIcon } from './BrandMark';

const RAW_MAPS_KEY = (
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? ''
)
  .trim()
  .replace(/^VITE_GOOGLE_MAPS_API_KEY\s*=\s*/i, '')
  .trim()
  .replace(/^['"]|['"]$/g, '')
  .trim();
const MAPS_API_KEY =
  RAW_MAPS_KEY === 'MY_GOOGLE_MAPS_API_KEY' ? '' : RAW_MAPS_KEY;

const PLACE_QUERY =
  'Start Mkt Local - Agência de marketing, Rua Luiz Pinto Magalhães, 154 - Santa Isabel, Ponta Porã - MS, 79904-282';

const FALLBACK_EMBED_URL =
  'https://maps.google.com/maps?q=Start%20Mkt%20Local%2C%20Rua%20Luiz%20Pinto%20Magalh%C3%A3es%2C%20154%20-%20Santa%20Isabel%2C%20Ponta%20Por%C3%A3%20-%20MS%2C%2079904-282&t=&z=16&ie=UTF8&iwloc=&output=embed';

interface ResolvedPlace {
  location: { lat: number; lng: number };
  displayName: string;
  formattedAddress: string;
  googleMapsURI: string;
}

const FallbackMapEmbed: React.FC = () => (
  <iframe
    title="Mapa de localização BiositesAI — Ponta Porã, MS"
    src={FALLBACK_EMBED_URL}
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className="w-full h-full border-0"
    allowFullScreen
  />
);

const InteractiveGoogleMapInner: React.FC = () => {
  const placesLib = useMapsLibrary('places');
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(
    null
  );
  const [lookupError, setLookupError] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(
    null
  );

  useEffect(() => {
    if (!placesLib) return;
    const requestKey = PLACE_QUERY;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;

    const runSearch = async () => {
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: requestKey,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'googleMapsURI',
          ],
          language: 'pt-BR',
          region: 'br',
        });

        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;

        const first = response.places?.[0];
        if (first?.location) {
          setResolvedPlace({
            location: {
              lat: first.location.lat(),
              lng: first.location.lng(),
            },
            displayName: first.displayName || BIOSITES_BRAND.locationName,
            formattedAddress:
              first.formattedAddress || BIOSITES_BRAND.locationAddress,
            googleMapsURI: first.googleMapsURI || BIOSITES_BRAND.mapsShortUrl,
          });
        } else {
          setLookupError(true);
        }
      } catch (err: unknown) {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError(true);
      }
    };

    if (!inFlightRef.current || inFlightRef.current.key !== requestKey) {
      inFlightRef.current = { key: requestKey, promise: runSearch() };
    } else {
      void inFlightRef.current.promise;
    }

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const handleCloseInfo = useCallback(() => setInfoOpen(false), []);

  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE ||
    lookupError
  ) {
    return <FallbackMapEmbed />;
  }

  if (!resolvedPlace) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#18120C] text-[13.5px] text-[#C9C0B8]">
        Carregando mapa interativo...
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={resolvedPlace.location}
      defaultZoom={16}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={false}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.location}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={resolvedPlace.displayName}
      >
        <Pin
          background="#F97316"
          borderColor="#9A3412"
          glyphColor="#120A04"
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={250}
          onCloseClick={handleCloseInfo}
        >
          <div className="text-[#18181B] text-[12.5px] leading-snug space-y-1 p-0.5">
            <p className="font-bold text-[13px]">{resolvedPlace.displayName}</p>
            <p className="text-[#52525B]">{resolvedPlace.formattedAddress}</p>
            <a
              href={resolvedPlace.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#EA580C] hover:underline pt-0.5"
            >
              <span>Ver no Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export const FooterLocationMap: React.FC = () => {
  const scheduleWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Gostaria de agendar um horário online.'
  );

  return (
    <div
      id="onde-estamos"
      className="mt-8 pt-8 border-t border-[#2E1F13] scroll-mt-20"
    >
      <div className="max-w-2xl mx-auto">
        <div className="flex flex-col items-start">
          <h3 className="font-serif text-[26px] sm:text-[30px] font-bold leading-tight text-white">
            Onde <span className="italic font-semibold text-[#F97316]">estamos</span>
          </h3>
          <span
            className="mt-2 h-[3px] w-12 rounded-full bg-[#F97316]"
            aria-hidden="true"
          />
          <p className="mt-3 text-[14px] leading-relaxed text-[#C9C0B8]">
            {BIOSITES_BRAND.locationAddress}
          </p>
        </div>

        {/* Map Container (Explicit Height Required for Google Maps SDK) */}
        <div className="mt-4 relative h-[280px] sm:h-[320px] w-full rounded-[22px] overflow-hidden border border-[#3E2816] bg-[#14100C] shadow-boutique">
          {MAPS_API_KEY ? (
            <APIProvider
              apiKey={MAPS_API_KEY}
              libraries={['places', 'marker']}
              language="pt-BR"
              region="BR"
            >
              <InteractiveGoogleMapInner />
            </APIProvider>
          ) : (
            <FallbackMapEmbed />
          )}

          <a
            href={BIOSITES_BRAND.mapsShortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 hover:bg-white text-[#18181B] text-[13px] font-semibold shadow-md border border-black/10 transition-colors"
          >
            <span>Abrir no Maps</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#F97316]" />
          </a>
        </div>

        {/* Directions & Phone Action Row */}
        <div className="mt-3.5 grid grid-cols-2 gap-3">
          <a
            href={BIOSITES_BRAND.locationDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 py-3 rounded-[14px] bg-[#3A220F] hover:bg-[#4A2B13] border border-[#61391A] text-white text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.985]"
          >
            <MapPin className="w-4 h-4 text-[#FB923C] shrink-0" />
            <span>Como chegar</span>
          </a>

          <a
            href={`tel:+${BIOSITES_BRAND.whatsappNumberRaw}`}
            className="min-h-[48px] px-4 py-3 rounded-[14px] bg-[#18110C] hover:bg-[#221710] border border-[#3E2816] hover:border-[#F97316]/60 text-white text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.985]"
          >
            <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
            <span>Ligar</span>
          </a>
        </div>

        {/* Clickable Online Scheduling Card -> WhatsApp */}
        <a
          href={scheduleWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3.5 group flex items-center justify-between gap-3.5 px-4 sm:px-5 py-4 rounded-[18px] bg-[#120D09] hover:bg-[#1B130C] border border-[#382515] hover:border-[#F97316] transition-all shadow-boutique active:scale-[0.99]"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-[12px] bg-[#24170E] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0">
              <CalendarDays className="w-5.5 h-5.5" />
            </div>
            <div className="min-w-0">
              <p className="text-[15.5px] font-bold text-white leading-snug group-hover:text-[#FB923C] transition-colors">
                Agendar horário online
              </p>
              <p className="text-[12.5px] text-[#B8AFA8] mt-0.5 leading-snug">
                Escolha o dia e a hora pelo WhatsApp em poucos toques
              </p>
            </div>
          </div>

          <span
            className="w-9 h-9 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center shrink-0 group-hover:bg-[#25D366] group-hover:text-[#0B0806] transition-colors"
            aria-hidden="true"
          >
            <WhatsAppIcon className="w-4.5 h-4.5" />
          </span>
        </a>
      </div>
    </div>
  );
};
