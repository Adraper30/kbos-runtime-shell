import crypto from "crypto";

import {
  getRuntimeEvents
} from "@/lib/runtime/runtimeEventStore";

export type RecoveryState =
  | "RECOVERY_VERIFIED"
  | "RECOVERY_PARTIAL"
  | "RECOVERY_BROKEN"
  | "REPLAY_DIVERGENCE_DETECTED"
  | "LINEAGE_FRAGMENT_PRESENT"
  | "CONTINUITY_GAP_VISIBLE"
  | "RECONSTRUCTION_REQUIRED"
  | "HUMAN_REVIEW_REQUIRED";

export function reconstructReplay() {

  const runtimeEvents =
    getRuntimeEvents();

  const reconstructed =
    runtimeEvents.map(
      (event: any) => {

        const recomputedHash =
          crypto
            .createHash("sha256")
            .update(
              JSON.stringify({
                id: event.id,
                eventType: event.event_type,
                traceId: event.trace_id,
                lineageId: event.lineage_id,
                payloadJson: event.payload_json,
                createdAt: event.created_at
              })
            )
            .digest("hex");

        const integrityMatch =
          recomputedHash ===
          event.receipt_hash;

        const hasLineage =
          !!event.lineage_id;

        const hasAttribution =
          !!event.appended_by_operator_id;

        let recoveryState: RecoveryState =
          "RECOVERY_VERIFIED";

        if (!integrityMatch) {
          recoveryState =
            "REPLAY_DIVERGENCE_DETECTED";
        }
        else if (!hasLineage) {
          recoveryState =
            "LINEAGE_FRAGMENT_PRESENT";
        }
        else if (!hasAttribution) {
          recoveryState =
            "RECOVERY_PARTIAL";
        }

        return {
          event_id: event.id,
          trace_id: event.trace_id,
          lineage_id: event.lineage_id,
          appended_by_operator_id:
            event.appended_by_operator_id,
          integrity_match:
            integrityMatch,
          recovery_state:
            recoveryState,
          created_at:
            event.created_at
        };

      }
    );

  return {
    reconstructed_at_utc:
      new Date().toISOString(),

    total_records:
      reconstructed.length,

    replay_records:
      reconstructed
  };

}

export function validateRecovery() {

  const reconstructed =
    reconstructReplay();

  const broken =
    reconstructed.replay_records.filter(
      (record) =>
        record.recovery_state !==
        "RECOVERY_VERIFIED"
    );

  let overallState: RecoveryState =
    "RECOVERY_VERIFIED";

  if (broken.length > 0) {
    overallState =
      "RECOVERY_PARTIAL";
  }

  if (
    broken.some(
      (record) =>
        record.recovery_state ===
        "REPLAY_DIVERGENCE_DETECTED"
    )
  ) {
    overallState =
      "RECOVERY_BROKEN";
  }

  return {
    recovery_state:
      overallState,

    verified:
      overallState ===
      "RECOVERY_VERIFIED",

    broken_count:
      broken.length,

    total_records:
      reconstructed.total_records,

    broken_records:
      broken,

    validated_at_utc:
      new Date().toISOString()
  };

}
