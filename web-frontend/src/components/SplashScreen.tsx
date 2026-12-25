import React from "react";
import { Loader2, ScanLine } from "lucide-react";

export const SplashScreen: React.FC = () => (
  <div className="min-h-svh bg-paper flex flex-col items-center justify-center p-6">
    <ScanLine size={64} className="text-notion-blue" />
    <h1 className="text-ink text-3xl nl-display tracking-tight mt-3">RoadLens</h1>
    <p className="font-serif text-graphite text-sm mt-1.5">AI Road Damage &amp; Civic Reporting</p>
    <Loader2 size={22} className="text-notion-blue animate-spin mt-6" />
  </div>
);
