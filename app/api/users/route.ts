import UserRegistrationRequestSchema from "@/dto/userRegistrationRequest";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const validatedBody = UserRegistrationRequestSchema.safeParse(body);

    if (!validatedBody.success) {
      return NextResponse.json(
        {
          message:
            validatedBody.error.issues[0]?.message ?? "Invalid request data",
        },
        {
          status: 400,
        },
      );
    }

    const { firstName, lastName, email, password } = validatedBody.data;
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await prisma.user.findFirst({
      where: {
        email: normalizedEmail,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          message: "User already exists",
        },
        {
          status: 400,
        },
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await prisma.user.create({
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        password: passwordHash,
      },
    });

    return NextResponse.json(
      {
        message: "User created successfully",
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    console.error("Error creating user:", error);

    return NextResponse.json(
      {
        message: "Error creating user",
      },
      {
        status: 500,
      },
    );
  }
}
