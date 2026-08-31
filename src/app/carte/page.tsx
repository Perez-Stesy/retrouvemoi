"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { BottomNav } from "@/components/bottom-nav";

type Declaration = {
  id: string;
  type: string;
  documentType: string;
  city: string;
  fullName: string;
};

const CITY_COORDS: Record<string, { x: number; y: number }> = {
  "Cotonou": { x: 58, y: 62 },
  "Porto-Novo": { x: 62, y: 65 },
  "Parakou": { x: 48, y: 30 },
  "Abomey": { x: 42, y: 55 },
  "Bohicon": { x: 40, y: 57 },
  "Ouidah": { x: 50, y: 63 },
  "Natitingou": { x: 30, y: 22 },
  "Djougou": { x: 35, y: 30 },
  "Lokossa": { x: 45, y: 68 },
  "Kandi": { x: 60, y: 15 },
};

export default function Carte() {
  const [declarations, setDeclarations] = useState<Declaration[]>([]);
  const [filter, setFilter] = useState<"all" | "perdu" | "trouve">("all");

  useEffect(() => {
    fetch("/api/declarations")
      .then((r) => r.json())
      .then(({ declarations }) => setDeclarations(declarations || []))
      .catch(() => {});
  }, []);

  const filtered = declarations.filter(
    (d) => filter === "all" || d.type === filter
  );

  const cityCount = filtered.reduce((acc, d) => {
    acc[d.city] = (acc[d.city] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="flex flex-col min-h-screen gradient-dark">
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-sm">RM</span>
          </div>
          <div>
            <div className="font-bold text-sm text-gray-900">RetrouveMoi</div>
            <div className="text-[10px] text-gray-400">BENIN</div>
          </div>
        </Link>
      </header>

      <main className="px-4 py-6 flex-1">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Carte des documents</h1>
        <p className="text-xs text-gray-400 mb-4">
          {declarations.length} documents declares au Benin
        </p>

        <div className="flex gap-2 mb-4">
          {[
            ["all", "Tous"],
            ["perdu", "Perdus"],
            ["trouve", "Trouves"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilter(key as typeof filter)}
              className={`flex-1 py-2 rounded-xl font-bold text-xs transition-colors ${
                filter === key
                  ? key === "perdu"
                    ? "bg-red-600 text-white"
                    : key === "trouve"
                    ? "bg-green-600 text-white"
                    : "bg-green-600 text-white"
                  : "border border-gray-200 text-gray-500"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4 relative overflow-hidden">
          <svg viewBox="0 0 100 80" className="w-full h-auto">
            <path
              d="M25,5 L35,5 L40,10 L45,8 L55,8 L65,10 L70,15 L72,25 L70,35 L68,45 L65,55 L62,65 L58,72 L50,75 L42,72 L38,68 L35,60 L30,50 L25,40 L22,30 L20,20 Z"
              fill="#f0fdf4"
              stroke="#bbf7d0"
              strokeWidth="0.5"
            />
            {Object.entries(CITY_COORDS).map(([city, pos]) => {
              const count = cityCount[city] || 0;
              if (count === 0) return null;
              const size = Math.min(4 + count * 0.5, 8);
              const color = filtered.some((d) => d.city === city && d.type === "perdu")
                ? "#ef4444"
                : "#22c55e";
              return (
                <g key={city}>
                  <circle cx={pos.x} cy={pos.y} r={size} fill={color} opacity={0.7} />
                  <text
                    x={pos.x}
                    y={pos.y - size - 1}
                    textAnchor="middle"
                    fontSize="3"
                    fill="#374151"
                    fontWeight="bold"
                  >
                    {city} ({count})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex gap-4 text-xs text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-red-600" /> Perdus
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-green-600" /> Trouves
          </div>
        </div>

        <h2 className="font-bold text-sm text-gray-900 mb-2">Villes avec declarations</h2>
        <div className="flex flex-col gap-2">
          {Object.entries(cityCount)
            .sort((a, b) => b[1] - a[1])
            .map(([city, count]) => (
              <Link
                key={city}
                href={`/rechercher?city=${encodeURIComponent(city)}`}
                className="bg-white border border-gray-200 rounded-xl px-3 py-2 hover:bg-gray-50 transition-colors flex justify-between items-center"
              >
                <span className="text-sm text-gray-900">{city}</span>
                <span className="text-xs font-bold text-green-600">{count} docs</span>
              </Link>
            ))}
          {Object.keys(cityCount).length === 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-3 text-xs text-gray-400">
              Aucune declaration pour l&apos;instant.
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
