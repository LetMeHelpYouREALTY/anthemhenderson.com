/**
 * Loads the Maps JavaScript API with Google's dynamic library bootstrap.
 * Place Autocomplete needs Maps JavaScript API and Places API (New).
 */

const MAPS_CALLBACK = "__ib__";

type MapsNamespace = {
  importLibrary?: (
    name: string,
    ...args: unknown[]
  ) => Promise<GoogleMapsPlacesLibrary>;
  [MAPS_CALLBACK]?: () => void;
};

type GoogleNamespace = {
  maps?: MapsNamespace;
};

export type GooglePlace = {
  formattedAddress?: string | null;
  fetchFields: (request: { fields: string[] }) => Promise<void>;
};

export type GooglePlacePrediction = {
  toPlace: () => GooglePlace;
};

export type PlacePredictionSelectEvent = Event & {
  placePrediction: GooglePlacePrediction;
};

export type PlaceAutocompleteElementInstance = HTMLElement & {
  value: string;
  disabled: boolean;
  placeholder: string;
  includedRegionCodes: string[];
  includedPrimaryTypes: string[];
  locationBias: {
    center: { lat: number; lng: number };
    radius: number;
  } | null;
  requestedRegion: string;
};

export type GoogleMapsPlacesLibrary = {
  PlaceAutocompleteElement: new (options?: {
    includedRegionCodes?: string[];
    includedPrimaryTypes?: string[];
    locationBias?: {
      center: { lat: number; lng: number };
      radius: number;
    };
    placeholder?: string;
    requestedRegion?: string;
  }) => PlaceAutocompleteElementInstance;
};

function getGoogleNamespace(): GoogleNamespace {
  const root = window as Window & { google?: GoogleNamespace };
  root.google = root.google || {};
  return root.google;
}

/**
 * Installs `google.maps.importLibrary` once, matching the Maps JS bootstrap loader.
 */
export function ensureMapsBootstrap(apiKey: string): void {
  const googleNamespace = getGoogleNamespace();
  const maps = (googleNamespace.maps = googleNamespace.maps || {});
  if (maps.importLibrary) {
    return;
  }

  const requestedLibraries = new Set<string>();
  const params = new URLSearchParams();
  let loadPromise: Promise<void> | null = null;

  const loadScript = (): Promise<void> => {
    if (loadPromise) {
      return loadPromise;
    }

    loadPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      params.set("libraries", Array.from(requestedLibraries).join(","));
      params.set("key", apiKey);
      params.set("v", "weekly");
      params.set("callback", `google.maps.${MAPS_CALLBACK}`);
      maps[MAPS_CALLBACK] = () => resolve();
      script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
      script.async = true;
      script.onerror = () => {
        loadPromise = null;
        reject(new Error("Google Maps JavaScript API could not load."));
      };
      const nonce = document
        .querySelector("script[nonce]")
        ?.getAttribute("nonce");
      if (nonce) {
        script.nonce = nonce;
      }
      document.head.append(script);
    });

    return loadPromise;
  };

  const bootstrapImportLibrary = (
    name: string,
    ...args: unknown[]
  ): Promise<GoogleMapsPlacesLibrary> => {
    requestedLibraries.add(name);
    return loadScript().then(() => {
      const importLibrary = maps.importLibrary;
      if (!importLibrary || importLibrary === bootstrapImportLibrary) {
        throw new Error("Google Maps JavaScript API could not load.");
      }
      return importLibrary(name, ...args);
    });
  };

  maps.importLibrary = bootstrapImportLibrary;
}

export async function loadPlacesLibrary(
  apiKey: string,
): Promise<GoogleMapsPlacesLibrary> {
  ensureMapsBootstrap(apiKey);
  const importLibrary = getGoogleNamespace().maps?.importLibrary;
  if (!importLibrary) {
    throw new Error("Google Maps JavaScript API could not load.");
  }
  return importLibrary("places");
}
