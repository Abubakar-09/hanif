import { prisma } from "@/lib/prisma";

const STAFF = JSON.parse(process.env.STAFF_DATA || "[]");

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      name,
      supplier,
      costPrice,
      sellingPrice,
      stock,
      lastUpdatedBy,
      password,
    } = body;

    // Validate staff credentials
    const staff = STAFF.find(
      (member) => member.name === lastUpdatedBy && member.password === password
    );

    if (!staff) {
      return Response.json(
        { error: "Invalid staff credentials" },
        { status: 401 }
      );
    }


    const med = await prisma.medicine.create({
      data: {
        name,
        supplier: supplier || null,
        costPrice: Number(costPrice),
        sellingPrice: Number(sellingPrice),
        stock: Number(stock),
        lastUpdatedBy,
        lastUpdatedAt: new Date(),
      },
    });

    return Response.json(med, { status: 201 });
  } catch (err) {
    console.error(err);

    return Response.json(
      { error: err.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const meds = await prisma.medicine.findMany({
      where: {
        active: true
      },
      orderBy: {
        id: "desc"
      }
    });

    return Response.json(meds);
  } catch (err) {
    console.error(err);

    return Response.json(
      { error: err.message },
      { status: 500 }
    );
  }
}