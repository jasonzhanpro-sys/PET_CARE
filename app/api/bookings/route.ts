import { NextResponse } from "next/server";

type BookingPayload = {
  name?: unknown;
  phone?: unknown;
  arrivalTime?: unknown;
  pet?: unknown;
  service?: unknown;
  message?: unknown;
};

const requiredFields: Array<keyof BookingPayload> = ["name", "phone", "arrivalTime", "pet", "service"];

export async function POST(request: Request) {
  let payload: BookingPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "预约信息格式不正确，请重新填写。" },
      { status: 400 }
    );
  }

  const missingField = requiredFields.find((field) => {
    const value = payload[field];
    return typeof value !== "string" || value.trim().length === 0;
  });

  if (missingField) {
    return NextResponse.json(
      { ok: false, message: "请完整填写姓名、电话、期望到店时间、宠物类型和预约服务。" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: `${String(payload.name).trim()}，预约信息已收到。门店会尽快联系您确认时间。`
  });
}
