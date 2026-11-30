import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { NAV_ITEMS } from "@/lib/nav";
import { getSession } from "@/lib/session";

export const instant = false;

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (!session) {
    redirect("/masuk");
  }

  const items = NAV_ITEMS.map((item) => ({ ...item }));

  return (
    <AppShell items={items} userName={session.user.name}>
      {children}
    </AppShell>
  );
}
