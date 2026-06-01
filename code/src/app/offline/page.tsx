import type { Metadata } from "next";
import { BallIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Offline" };

export default function OfflinePage() {
  return (
    <div className="grid place-items-center py-24 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand">
        <BallIcon width={28} height={28} />
      </span>
      <h1 className="mt-4 text-xl font-semibold">You&apos;re offline</h1>
      <p className="mt-1 max-w-xs text-muted">
        We couldn&apos;t reach the network. Reconnect and try again — recently viewed pages still
        work.
      </p>
    </div>
  );
}
