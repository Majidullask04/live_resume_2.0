import { useEffect, useState, type RefObject } from "react";

interface SceneActiveOptions {
  whenVisible?: RefObject<Element | null>;
}

export const useSceneActive = ({
  whenVisible,
}: SceneActiveOptions = {}): boolean => {
  const [foreground, setForeground] = useState(true);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const sync = () => setForeground(!document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    const element = whenVisible?.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { rootMargin: "10% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [whenVisible]);

  return foreground && onScreen;
};
