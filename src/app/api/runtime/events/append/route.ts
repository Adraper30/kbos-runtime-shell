import { NextResponse } from "next/server";

import {
  appendRuntimeEvent
} from "@/lib/runtime/runtimeEventStore";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const result = appendRuntimeEvent({
      eventType: body.eventType,
      traceId: body.traceId,
      lineageId: body.lineageId,
      payload: body.payload
    });

    return NextResponse.json({
      status: "APPENDED",
      result
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "FAIL",
        error: "APPEND_FAILED"
      },
      {
        status: 500
      }
    );
  }
}