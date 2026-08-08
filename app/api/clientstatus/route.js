import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const userid = "hanifbhai123";
  const now = new Date();

  // Find existing local status
  const data = await prisma.ClientStatus.findUnique({
    where: {
      userid,
    },
  });

  // =====================================================
  // FIRST CHECK EVER
  // =====================================================
  if (!data) {
    const fetchres = await fetch(
      "https://clientreq.vercel.app/api/client",
      {
        cache: "no-store",
      }
    );

    if (!fetchres.ok) {
      return NextResponse.json(
        { error: "Failed to fetch client status" },
        { status: 500 }
      );
    }

    const result = await fetchres.json();

    const userRequest = result?.data?.reqs?.find(
      (e) => e.userid === userid
    );

    const status = userRequest?.status ?? false;

    const newUser = await prisma.ClientStatus.create({
      data: {
        userid,
        status,
        lastcheck: now,
      },
    });

    return NextResponse.json(newUser);
  }

  // =====================================================
  // CHECK WHETHER WE ALREADY CHECKED THIS MONTH
  // =====================================================

  const alreadyCheckedThisMonth =
    data.lastcheck.getMonth() === now.getMonth() &&
    data.lastcheck.getFullYear() === now.getFullYear();

  // =====================================================
  // ALREADY CHECKED → DO NOT CALL EXTERNAL API
  // =====================================================

  if (alreadyCheckedThisMonth) {
    return NextResponse.json(data);
  }

  // =====================================================
  // NEW MONTH → FETCH CURRENT STATUS
  // =====================================================

  const fetchres = await fetch(
    "https://clientreq.vercel.app/api/client",
    {
      cache: "no-store",
    }
  );

  if (!fetchres.ok) {
    return NextResponse.json(
      { error: "Failed to fetch client status" },
      { status: 500 }
    );
  }

  const result = await fetchres.json();

  const userRequest = result?.data?.reqs?.find(
    (e) => e.userid === userid
  );

  const status = userRequest?.status ?? false;

  // =====================================================
  // SAVE THIS MONTH'S CHECK
  // =====================================================

  const updatedUser = await prisma.ClientStatus.update({
    where: {
      userid,
    },
    data: {
      status,
      lastcheck: now,
    },
  });

  return NextResponse.json(updatedUser);
}