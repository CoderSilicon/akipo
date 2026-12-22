"use client";

import { useState } from "react";
import Image from "next/image";
import { Drift } from "@/components/drift";
import { author } from "@/lib/site-data";

export function PortraitStage({
  profileSrc,
  dpSrc,
}: {
  profileSrc?: string;
  dpSrc?: string;
}) {
  const [profileFailed, setProfileFailed] = useState(false);
  const [dpFailed, setDpFailed] = useState(false);

  return (
    <section
      id="profile"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-cream py-[clamp(64px,12vh,140px)]"
    >
      <div
        className="absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-cream" />

        {dpSrc && !dpFailed && (
          <>
            <Drift
              y={30}
              className="absolute inset-y-[-12%] inset-x-[-4%] opacity-20"
            >
              <Image
                src={dpSrc}
                alt=""
                fill
                sizes="100vw"
                className="object-cover saturate-70"
                onError={() => setDpFailed(true)}
              />
            </Drift>
            <Drift
              y={52}
              className="absolute inset-y-[-12%] inset-x-[-4%] opacity-10"
            >
              <Image
                src={dpSrc}
                alt=""
                fill
                sizes="100vw"
                className="object-cover saturate-50 blur-xs"
                onError={() => setDpFailed(true)}
              />
            </Drift>
          </>
        )}

        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(221,239,201,0.92)_0%,rgba(250,253,249,0.4)_45%,rgba(250,253,249,0)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto grid w-[88cqw] max-w-295 grid-cols-12 items-center gap-x-[clamp(24px,3vw,44px)] gap-y-[clamp(24px,4vw,56px)] px-[6vw] max-[760px]:px-6">
        <div className="col-span-12 order-2 md:col-span-6 md:col-start-1 md:order-1">
          <h2 className="mt-4 font-display text-[clamp(34px,4.6vw,68px)] leading-[1.02] tracking-tight text-ink">
            Curious by nature.
            <br />
            Creative by instinct.
          </h2>
          <p className="mt-5 max-w-[40ch] text-[clamp(15px,1.2vw,18px)] leading-[1.65] text-ink-soft">
            I pen tales and verses, gather knowledge wherever Providence may
            lead me, hold music dear as the very breath of life. Ever I am
            drawn to this art and science of medicine, to  mysteries of the
            human frame, the virtue of compassion, and the stories; soul
            carries in its pursuit of health and healing. <br/>
            Guess, who am I?
          </p>
        </div>

        <div className="col-span-12 order-1 flex justify-center md:col-span-6 md:col-start-7 md:order-2">
          <Drift y={12} className="w-[min(70vw,420px)] max-w-full">
            <div className="rounded-full border border-green-dark/25 p-[clamp(10px,1.4vw,16px)]">
              <div className="relative aspect-square w-full overflow-hidden rounded-full bg-paper">
                {profileSrc && !profileFailed ? (
                  <Image
                    src={profileSrc}
                    alt={author.name}
                    fill
                    sizes="(min-width: 768px) 38vw, 70vw"
                    className="object-cover"
                    onError={() => setProfileFailed(true)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-paper">
                    <span className="font-display text-[clamp(96px,22vw,190px)] leading-none text-green-dark/60">
                      A
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Drift>
        </div>
      </div>
    </section>
  );
}
