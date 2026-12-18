import { Suspense } from "react";
import ReleasePageContent from "./components/ReleasePageContent";

export default function ReleasePage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white">
          <div className="flex flex-col items-center gap-5">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-200 border-t-[#3EA6FF] dark:border-neutral-800 dark:border-t-[#3EA6FF]" />

            <div className="text-center">
              <p className="text-sm font-semibold tracking-wide">
                Loading release
              </p>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Preparing release details...
              </p>
            </div>
          </div>
        </main>
      }
    >
      <ReleasePageContent />
    </Suspense>
  );
}
