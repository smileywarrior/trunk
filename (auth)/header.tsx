"use client";
import { useState } from "react";

import { Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import Banner from "@/components/banner";
import { Button } from "@/components/ui/button";
import { SriShanmughaLogo } from "@/components/sri-shanmugha-logo";
import { useAuth } from "@/contexts/AuthContext";
import { links } from "@/config";
import { cn } from "@/lib/utils";

export const Header = () => {
  const { user, loading } = useAuth();
  const [hideBanner, setHideBanner] = useState(true);

  return (
    <>
      <Banner hide={hideBanner} setHide={setHideBanner} />

      <header
        className={cn(
          "h-20 w-full border-b-2 border-slate-200 px-4",
          !hideBanner ? "mt-20 sm:mt-16 lg:mt-10" : "mt-0"
        )}
      >
        <div className="mx-auto flex h-full items-center justify-between lg:max-w-screen-lg">
          <div className="pb-7 pl-4 pt-8">
            <SriShanmughaLogo size="md" href="/" />
          </div>

          <div className="flex gap-x-3">
            {loading ? (
              <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
            ) : (
              <>
                {!user && (
                  <Link href="/sign-in">
                    <Button size="lg" variant="ghost">
                      Login
                    </Button>
                  </Link>
                )}

                <Link
                  href={links.sourceCode}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={user ? "pt-1.5" : "pt-3"}
                >
                  <Image
                    src="/github.svg"
                    alt="Source Code"
                    height={20}
                    width={20}
                  />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
    </>
  );
};