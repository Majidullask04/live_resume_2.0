import { lazy, Suspense, type FC } from "react";
import { useDeferred3D } from "../../hooks/use-deferred-3d";
import { GlobePoster } from "./GlobePoster";

const ThemedGlobe = lazy(() =>
  import("./ThemedGlobe").then((module) => ({
    default: module.ThemedGlobe,
  })),
);

export const GlobeLayer: FC = () => {
  const isInteractive = useDeferred3D(1);

  if (!isInteractive) return <GlobePoster />;

  return (
    <Suspense fallback={<GlobePoster />}>
      <ThemedGlobe />
    </Suspense>
  );
};
