import { NextResponse } from "next/server";

import {
  buildInstitutionalNavigator
} from "@/lib/navigation/institutionalNavigationEngine";

export async function GET() {

  const result =
    buildInstitutionalNavigator();

  return NextResponse.json({
    status:
      result.navigator_state,

    result
  });
}
