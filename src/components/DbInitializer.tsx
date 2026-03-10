"use client";

import { useEffect } from "react";

export function DbInitializer() {
  useEffect(() => {
    fetch("/api/init").catch(() => {});
  }, []);
  return null;
}
