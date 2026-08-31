import { NextResponse } from "next/server";
import { ContactFormData } from "@/types";

export async function POST(request: Request) {
  try {
    const body: ContactFormData = await request.json();

    // Validation
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        {
          success: false,
          message: "Los campos Nombre, Correo y Mensaje son obligatorios.",
        },
        { status: 400 }
      );
    }

    if (!body.consent) {
      return NextResponse.json(
        {
          success: false,
          message: "Debes autorizar el contacto para procesar tu solicitud.",
        },
        { status: 400 }
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        {
          success: false,
          message: "El formato del correo electrónico no es válido.",
        },
        { status: 400 }
      );
    }

    const payload = {
      receivedAt: new Date().toISOString(),
      name: body.name.trim(),
      company: body.company?.trim() || "No especificada",
      email: body.email.trim().toLowerCase(),
      phone: body.phone?.trim() || "No especificado",
      projectType: body.projectType || "web",
      budget: body.budget || "No especificado",
      message: body.message.trim(),
      consent: body.consent,
    };

    // Server-side logging for development inspection
    console.log("[ORBITICA CONTACT LEAD RECEIVED]:", payload);

    return NextResponse.json(
      {
        success: true,
        message: "Solicitud recibida exitosamente.",
        data: {
          id: `lead_${Date.now()}`,
          timestamp: payload.receivedAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[ORBITICA CONTACT API ERROR]:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Ocurrió un error interno al procesar la solicitud.",
      },
      { status: 500 }
    );
  }
}
