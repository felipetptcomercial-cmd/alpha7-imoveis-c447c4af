import { createFileRoute } from "@tanstack/react-router";
import { secretsMatch } from "@/lib/crm-crypto";

export const Route = createFileRoute("/api/public/crm/reenviar")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["CRM_WEBHOOK_SECRET"]?.trim();
        const url = process.env["CRM_WEBHOOK_URL"]?.trim();
        if (!secret || !url) return Response.json({ error: "Integração com CRM não configurada" }, { status: 503 });

        const authorization = request.headers.get("authorization");
        const received = request.headers.get("x-crm-webhook-secret")
          ?? request.headers.get("x-alpha7-crm-secret")
          ?? (authorization?.startsWith("Bearer ") ? authorization.slice(7) : null);
        if (!received || !(await secretsMatch(received, secret))) {
          return Response.json({ error: "Não autorizado" }, { status: 401 });
        }

        const { retryCrmDeliveries } = await import("@/lib/crm.server");
        const result = await retryCrmDeliveries();
        return Response.json(result);
      },
    },
  },
});
