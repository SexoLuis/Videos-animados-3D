import { MobileNav, Sidebar } from "@/components/layout/app-nav";
import { SwipePager } from "@/components/layout/swipe-pager";
import { signOutAction } from "../(auth)/actions";
import { requireUser } from "@/lib/auth/session";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  await requireUser();
  return (
    <div className="flex min-h-dvh">
      <Sidebar signOut={signOutAction} />
      <div className="min-w-0 flex-1">
        <main className="mx-auto w-full max-w-[1120px] px-[max(16px,env(safe-area-inset-left,0px))] pb-28 pt-[calc(env(safe-area-inset-top,0px)+1.25rem)] sm:px-8 lg:pb-12 lg:pt-8">
          <SwipePager>{children}</SwipePager>
        </main>
      </div>
      <MobileNav signOut={signOutAction} />
    </div>
  );
}
