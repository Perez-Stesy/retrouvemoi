import { NextResponse } from "next/server";
import { prisma } from "@/infra/db/client";

export async function GET() {
  const [total, lost, found, cities, users, resolved] = await Promise.all([
    prisma.declaration.count({ where: { status: "actif" } }),
    prisma.declaration.count({ where: { type: "perdu", status: "actif" } }),
    prisma.declaration.count({ where: { type: "trouve", status: "actif" } }),
    prisma.declaration.findMany({
      select: { city: true },
      distinct: ["city"],
    }),
    prisma.user.count(),
    prisma.declaration.count({ where: { status: "resolu" } }),
  ]);

  const byDocumentType = await prisma.declaration.groupBy({
    by: ["documentType"],
    _count: true,
    where: { status: "actif" },
    orderBy: { _count: { documentType: "desc" } },
  });

  const byCity = await prisma.declaration.groupBy({
    by: ["city"],
    _count: true,
    where: { status: "actif" },
    orderBy: { _count: { city: "desc" } },
    take: 10,
  });

  return NextResponse.json({
    total,
    lost,
    found,
    cities: cities.length,
    users,
    resolved,
    byDocumentType: byDocumentType.map((d) => ({
      type: d.documentType,
      count: d._count,
    })),
    byCity: byCity.map((c) => ({
      city: c.city,
      count: c._count,
    })),
  });
}
