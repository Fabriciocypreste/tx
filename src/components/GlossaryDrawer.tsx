import { useEffect, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { EditorialEnhancementsContent } from '../data/editorialEnhancements';
import { filterGlossaryTerms } from '../utils/presentationLogic';

interface GlossaryDrawerProps {
  isOpen: boolean;
  initialTermId: string | null;
  glossary: EditorialEnhancementsContent['glossary'];
  onClose: () => void;
}

export function GlossaryDrawer({
  isOpen,
  initialTermId,
  glossary,
  onClose,
}: GlossaryDrawerProps) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    initialTermId ?? glossary.terms[0]?.id ?? 'gip'
  );

  useEffect(() => {
    if (initialTermId) {
      setSelectedId(initialTermId);
      setQuery('');
    }
  }, [initialTermId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredTerms = filterGlossaryTerms(glossary.terms, query);
  const activeTerm =
    filteredTerms.find((item) => item.id === selectedId) ??
    filteredTerms[0] ??
    glossary.terms[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#0B0805]/70 backdrop-blur-[2px] print:hidden"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="glossary-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex h-full w-full max-w-[540px] flex-col border-l border-[#DFC48C] bg-[#FBF7F0] text-[#1C1611] shadow-[0_24px_64px_rgba(11,8,5,0.45)]"
          >
        {/* Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DFC48C]/80 px-6 py-5 sm:px-7">
          <div>
            <div className="flex items-center gap-2 text-[#8C5E14]">
              <BookOpen className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <p className="font-mono-tabular text-[0.76rem] font-medium tracking-[0.04em]">
                {glossary.kicker}
              </p>
            </div>
            <h2
              id="glossary-drawer-title"
              className="mt-1.5 font-display text-[1.48rem] font-medium leading-tight text-[#1C1611]"
            >
              {glossary.drawerTitle}
            </h2>
            <p className="mt-1.5 font-editorial text-[0.9rem] leading-[1.52] text-[#4E4337]">
              {glossary.drawerSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={glossary.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DFC48C] bg-[#F5EDE0] text-[#1C1611] transition-colors hover:bg-[#EADBC1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* Search Input */}
        <div className="border-b border-[#E7D5AE]/80 px-6 py-4 sm:px-7">
          <label htmlFor="glossary-search-input" className="sr-only">
            {glossary.searchPlaceholder}
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C5E14]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <input
              id="glossary-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={glossary.searchPlaceholder}
              className="w-full min-h-[42px] rounded-lg border border-[#DFC48C] bg-white pl-10 pr-4 py-2 font-editorial text-[0.93rem] text-[#1C1611] placeholder:text-[#7E7060] focus:border-[#8C5E14] focus:outline-none focus:ring-2 focus:ring-[#C5932C]/35"
            />
          </div>
        </div>

        {/* Active Term Detail + Scrollable Index */}
        <div className="flex-1 overflow-y-auto px-6 py-5 sm:px-7 space-y-6">
          {filteredTerms.length === 0 ? (
            <p className="py-10 text-center font-editorial text-[0.95rem] text-[#5E5042]">
              {glossary.emptySearch}
            </p>
          ) : (
            <>
              {activeTerm && (
                <div className="rounded-xl border border-[#C5932C]/55 bg-[#140F0B] p-5 sm:p-6 text-[#FAF5EB]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono-tabular text-[0.76rem] font-medium tracking-[0.04em] text-[#DFB864]">
                      {activeTerm.category}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-[1.45rem] font-medium text-[#FAF5EB]">
                    {activeTerm.term}
                  </h3>
                  <p className="mt-0.5 font-editorial italic text-[0.92rem] text-[#DFB864]">
                    {activeTerm.fullName}
                  </p>
                  <p className="mt-3.5 font-editorial text-[0.95rem] leading-[1.64] text-[#E6DDD0]">
                    {activeTerm.definition}
                  </p>
                  <div className="mt-4 pt-3.5 border-t border-[#C5932C]/30">
                    <p className="font-mono-tabular text-[0.74rem] text-[#DFB864]">
                      {glossary.clinicalContextLabel}
                    </p>
                    <p className="mt-1 font-editorial text-[0.89rem] leading-[1.55] text-[#CFC4B2]">
                      {activeTerm.clinicalContext}
                    </p>
                  </div>
                </div>
              )}

              <div className="divide-y divide-[#E7D5AE]/80 border-y border-[#E7D5AE]/80">
                {filteredTerms.map((item) => {
                  const isSelected = activeTerm?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      aria-pressed={isSelected}
                      className={`w-full py-3.5 px-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer ${
                        isSelected
                          ? 'bg-[#F1E6D2]'
                          : 'hover:bg-[#F5EDE0]/70'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-display text-[1.03rem] font-semibold text-[#1C1611]">
                          {item.term}
                        </span>
                        <span className="font-editorial text-[0.8rem] text-[#8C5E14] shrink-0">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-0.5 font-editorial text-[0.87rem] text-[#55493C] line-clamp-1">
                        {item.fullName}
                      </p>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
