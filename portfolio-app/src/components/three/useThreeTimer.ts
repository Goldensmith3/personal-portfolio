"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

export function useThreeTimer(): THREE.Timer {
  const timer = useMemo(() => new THREE.Timer(), []);

  useEffect(() => {
    timer.connect(document);
    return () => {
      timer.disconnect();
      timer.dispose();
    };
  }, [timer]);

  return timer;
}
