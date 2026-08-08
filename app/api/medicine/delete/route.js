import { prisma } from "@/lib/prisma";

const ADMIN_PASS = process.env.ADMIN_PASS;

export async function DELETE(req) {
  try {
    const body = await req.json();
    console.log(body);

    const { id, password } = body;

    if (password !== ADMIN_PASS) {
      return Response.json(
        { error: "Wrong password" },
        { status: 401 }
      );
    }

    if (!id) {
      return Response.json(
        { error: "Medicine id is required" },
        { status: 400 }
      );
    }

    await prisma.medicine.update({
      where: {
        id: Number(id)
      },
      data: {
        active: false,
        stock: 0
      }
    });

    return Response.json({ success: true });
  } catch (err) {
    console.error(err);

    return Response.json(
      { error: err.message },
      { status: 500 }
    );
  }
}