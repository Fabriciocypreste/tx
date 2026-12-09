import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { SiteContent } from '../data/translations';
import { LaurelSealEmblem } from './Icons';

interface IdentitySectionProps {
  content: SiteContent;
}

export function IdentitySection({ content }: IdentitySectionProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const { identitySection } = content;

  const handleCopyHex = async (hex: string) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(hex);
      }
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts; still reflect visual selection feedback
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1800);
  };

  return (
    <section
      id="identidade"
      className="scroll-mt-24 w-full bg-[#F7F1E7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="font-editorial text-[0.88rem] font-medium tracking-[0.04em] text-[#8C5E14]">
            {identitySection.indexLabel}
          </p>
          <h2 className="mt-2 font-display font-medium text-[2rem] sm:text-[2.45rem] leading-[1.16] text-[#1C1611] text-balance">
            {identitySection.title}
          </h2>
          <p className="mt-4 font-editorial text-[1.04rem] leading-[1.65] text-[#4E4337]">
            {identitySection.lead}
          </p>
        </div>

        {/* Asymmetric 2-column visual language study */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 columns: Color system & Typography specimen */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h3 className="font-display font-semibold text-[1.2rem] text-[#1C1611] mb-4">
                {identitySection.paletteHeading}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {identitySection.swatches.map((swatch) => {
                  const isCopied = copiedHex === swatch.hex;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      aria-label={`${swatch.name} ${swatch.hex} — ${identitySection.copyHint}`}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#DFC48C] bg-[#FBF7F0] text-left transition-all duration-200 hover:border-[#B68327] hover:shadow-[0_8px_22px_rgba(140,94,20,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer"
                    >
                      <div
                        className="flex h-24 w-full items-end justify-between px-4 py-3 border-b border-[#DFC48C]/50"
                        style={{ backgroundColor: swatch.hex }}
                      >
                        <span
                          className={`font-mono-tabular text-xs font-medium tracking-wide ${
                            swatch.textLight ? 'text-[#FAF5EB]' : 'text-[#1C1611]'
                          }`}
                        >
                          {swatch.hex}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 font-editorial text-xs ${
                            swatch.textLight ? 'text-[#FAF5EB]/90' : 'text-[#1C1611]/80'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{identitySection.copiedLabel}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 opacity-75 group-hover:opacity-100" aria-hidden="true" />
                              <span>{identitySection.copyHint}</span>
                            </>
                          )}
                        </span>
                      </div>
                      <div className="px-4 py-3.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display font-semibold text-[1.04rem] text-[#1C1611]">
                            {swatch.name}
                          </span>
                          <span className="font-mono-tabular text-[0.75rem] text-[#7A6A58] whitespace-nowrap">
                            {swatch.pantone}
                          </span>
                        </div>
                        <p className="mt-1 font-editorial text-[0.88rem] leading-[1.45] text-[#4E4337]">
                          {swatch.role}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typography specimen separated cleanly with hairline rule */}
            <div className="pt-8 border-t border-[#DFC48C]/75">
              <h3 className="font-display font-semibold text-[1.2rem] text-[#1C1611]">
                {identitySection.typographyHeading}
              </h3>
              <p className="mt-2 font-editorial text-[0.95rem] leading-[1.6] text-[#4E4337]">
                {identitySection.typographySpecimenNote}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="pt-4 border-t border-[#DFC48C]/60">
                  <p className="font-editorial text-[0.8rem] text-[#8C5E14] font-medium">
                    {identitySection.typographyRoles.displayLabel}
                  </p>
                  <div className="mt-2.5 flex items-baseline gap-2.5 flex-wrap">
                    <span className="inline-flex items-start">
                      <img
                        src="/assets/aistudio/logo_adf653fa.png"
                        alt="TZ15"
                        referrerPolicy="no-referrer"
                        className="h-7 w-auto object-contain"
                      />
                      <span className="font-editorial text-[0.65rem] font-semibold text-[#96681B] -mt-0.5 ml-0.5">
                        ®
                      </span>
                    </span>
                    <span className="font-display font-medium text-[1.55rem] leading-tight text-[#1C1611]">
                      Tirzepatida
                    </span>
                  </div>
                  <p className="mt-2 font-editorial text-[0.82rem] text-[#5C4F41]">
                    {identitySection.typographyRoles.displayMeta}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DFC48C]/60">
                  <p className="font-editorial text-[0.8rem] text-[#8C5E14] font-medium">
                    {identitySection.typographyRoles.bodyLabel}
                  </p>
                  <p className="mt-2 font-editorial text-[1.08rem] leading-[1.5] text-[#1C1611]">
                    {identitySection.typographyRoles.bodySample}
                  </p>
                  <p className="mt-2 font-editorial text-[0.82rem] text-[#5C4F41]">
                    {identitySection.typographyRoles.bodyMeta}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 columns: Proprietary Brand Architecture & Laurel Seal */}
          <div className="lg:col-span-5 rounded-xl border border-[#DFC48C] bg-[#FBF7F0] p-6 sm:p-8 shadow-[0_4px_18px_rgba(140,94,20,0.06)]">
            <div className="flex items-center gap-5 pb-6 border-b border-[#DFC48C]/70">
              <LaurelSealEmblem className="h-20 w-20 shrink-0 drop-shadow-[0_4px_10px_rgba(140,94,20,0.22)]" />
              <div>
                <h3 className="font-display font-semibold text-[1.25rem] text-[#1C1611]">
                  {identitySection.brandArchitectureHeading}
                </h3>
                <p className="mt-1 font-editorial text-[0.88rem] text-[#5C4F41]">
                  TZ15® · Tirzepatida · 15 mg/0,7 ml · GF®
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#DFC48C]/60">
              {identitySection.brandArchitectureItems.map((item, idx) => (
                <div key={item.title} className="py-5 first:pt-6 last:pb-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-tabular text-xs font-medium text-[#9A6A19]">
                      0{idx + 1}.
                    </span>
                    <h4 className="font-display font-semibold text-[1.06rem] text-[#1C1611]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-1.5 pl-6 font-editorial text-[0.93rem] leading-[1.55] text-[#4E4337]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
