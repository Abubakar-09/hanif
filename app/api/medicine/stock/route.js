import { prisma } from "@/lib/prisma";

const STAFF = JSON.parse(process.env.STAFF_DATA || "[]");

export async function PUT(req) {
  try {
    const { id, quantity, name, password } = await req.json();

    // Validate staff credentials
    const staff = STAFF.find(
      (s) => s.name === name && s.password === password
    );

    if (!staff) {
      return Response.json(
        { error: "Invalid staff credentials" },
        { status: 401 }
      );
    }

    const medicineId = Number(id);
    const qty = Number(quantity);

    if (!Number.isInteger(medicineId) || medicineId <= 0) {
      return Response.json(
        { error: "Invalid medicine ID" },
        { status: 400 }
      );
    }

    if (!Number.isInteger(qty) || qty <= 0) {
      return Response.json(
        { error: "Quantity must be a positive whole number" },
        { status: 400 }
      );
    }

    // Check if medicine exists
    const med = await prisma.medicine.findUnique({
      where: {
        id: medicineId,
      },
    });

    if (!med) {
      return Response.json(
        { error: "Medicine not found" },
        { status: 404 }
      );
    }

    // Increase stock
    const updatedMed = await prisma.medicine.update({
      where: {
        id: medicineId,
      },
      data: {
        stock: {
          increment: qty,
        },
        lastUpdatedBy: name,
        lastUpdatedAt: new Date(),
      },
    });

    return Response.json(updatedMed);
  } catch (err) {
    console.error("Stock update error:", err);

    return Response.json(
      { error: err.message || "Failed to update stock" },
      { status: 500 }
    );
  }
}
