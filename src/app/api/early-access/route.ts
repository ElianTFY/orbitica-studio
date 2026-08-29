import { NextResponse } from "next/server";
import { EarlyAccessFormData } from "@/types";

export async function POST(request: Request) {
  try {
    const body: EarlyAccessFormData = await request.json();

    // Validation
    if (!body.name || !body.businessName || !body.email) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Los campos Nombre, Nombre del Negocio y Correo son requeridos.",
        },
        { status: 400 }
      );
    }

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

    // =========================================================================
    // PRODUCTION BACKEND INTEGRATION POINT
    // -------------------------------------------------------------------------
    // Connect your database (Supabase, Firebase, PlanetScale, Airtable, Notion)
    // or notify your team on Slack/Telegram when a business signs up for Early Access:
    //
    // Example:
    // await supabase.from('early_access_waitlist').insert([ ... ])
    // =========================================================================

    const payload = {
      registeredAt: new Date().toISOString(),
      name: body.name.trim(),
      businessName: body.businessName.trim(),
      email: body.email.trim().toLowerCase(),
      phone: body.phone?.trim() || "No especificado",
      productInterest: body.productInterest,
    };

    console.log("[ORBITICA EARLY ACCESS REGISTRATION]:", payload);

    return NextResponse.json(
      {
        success: true,
        message: "Registro en acceso anticipado completado con éxito.",
        data: {
          id: `early_access_${Date.now()}`,
          product: payload.productInterest,
          timestamp: payload.registeredAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[ORBITICA EARLY ACCESS API ERROR]:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Error interno al procesar el registro de acceso anticipado.",
      },
      { status: 500 }
    );
  }
}
