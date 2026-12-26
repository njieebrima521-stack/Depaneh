import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { ImageOff } from "lucide-react";
import partEngineImg from "@/assets/images/part_engine_turbo_1798324273062.jpg";
import partBrakesImg from "@/assets/images/part_brakes_rotor_1798324272726.jpg";
import partAlternatorImg from "@/assets/images/part_alternator_electrical_1798324273602.jpg";
import partSuspensionImg from "@/assets/images/part_suspension_coilover_1798324275255.jpg";
import partCoolingImg from "@/assets/images/part_cooling_radiator_1798324274839.jpg";
import mechanicGarageImg from "@/assets/images/onboarding_mechanic_garage_1798324274842.jpg";

export const partImages = {
  engine: partEngineImg,
  turbo: partEngineImg,
  brakes: partBrakesImg,
  alternator: partAlternatorImg,
  suspension: partSuspensionImg,
  filter: partCoolingImg,
  radiator: partCoolingImg,
  cooling: partCoolingImg,
  mechanic: mechanicGarageImg,
};

// Map legacy asset JSON pointers to local bundled studio photographs so saved records and orders render without broken URLs.
const legacyPointers = import.meta.glob<{ default: { url: string } }>("../../assets/*.asset.json", {
  eager: true,
});

const replacements: Record<string, string> = {};
for (const [path, mod] of Object.entries(legacyPointers)) {
  const url = mod?.default?.url;
  if (!url) continue;
  const lower = path.toLowerCase();
  if (lower.includes("mechanic")) replacements[url] = partImages.mechanic;
  else if (lower.includes("brake")) replacements[url] = partImages.brakes;
  else if (lower.includes("alternator")) replacements[url] = partImages.alternator;
  else if (lower.includes("suspension")) replacements[url] = partImages.suspension;
  else if (lower.includes("radiator") || lower.includes("filter"))
    replacements[url] = partImages.cooling;
  else replacements[url] = partImages.engine;
}

const localSources = new Set(Object.values(partImages));

export function isIllustrativeImage(source: string) {
  return source in replacements || localSources.has(source);
}

// Resolve legacy image URLs here too, so saved products and order snapshots retain their data.
export function MarketplaceImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  const [failedSource, setFailedSource] = useState<string | undefined>();
  const imageRef = useRef<HTMLImageElement>(null);
  const source = replacements[props.src ?? ""] ?? props.src;
  useEffect(() => {
    const image = imageRef.current;
    // An SSR image can fail before React attaches its error handler.
    if (source && image?.complete && image.naturalWidth === 0) setFailedSource(source);
  }, [source]);
  const unavailable = !source || failedSource === source;
  if (!unavailable)
    return (
      <img
        {...props}
        ref={imageRef}
        src={source}
        referrerPolicy="no-referrer"
        onError={() => setFailedSource(source)}
      />
    );
  return (
    <div
      className={`image-unavailable ${props.className ?? ""}`}
      role="img"
      aria-label={`${props.alt || "Product"}: image unavailable`}
    >
      <ImageOff size={24} aria-hidden="true" />
      <span>Image unavailable</span>
    </div>
  );
}
