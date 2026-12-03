import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Image as ImageIcon,
  Layers,
  Link2,
  QrCode,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  UserRoundPen,
  X,
} from 'lucide-react';
import { ModuleSelectionId } from './ModuleSwitcherMenu';
import { usePrintFormat } from '../context/PrintFormatContext';
import {
  MonogramMode,
  SIMCHA_PACKS,
  useStudioSuite,
} from '../context/StudioSuiteContext';
import {
  convertGregorianToHebrew,
  DEDICATION_TEMPLATES,
  DedicationTemplateId,
  formatDedicationLines,
} from '../utils/hebrewDate';
import {
  ReadabilityAuditReport,
  runActiveSheetReadabilityAudit,
} from '../utils/readabilityAudit';

export type SuiteDrawerTab = 'dedication' | 'crest_qr' | 'names' | 'packs_proof';

interface StudioSuiteDrawerProps {
  open: boolean;
  onClose: () => void;
  activeModule: ModuleSelectionId;
  onSelectModule: (id: ModuleSelectionId) => void;
}

export const StudioSuiteDrawer: React.FC<StudioSuiteDrawerProps> = ({
  open,
  onClose,
  activeModule,
  onSelectModule,
}) => {
  const {
    keepsake,
    updateKeepsake,
    updateInlineNames,
    resetKeepsake,
    qrSvgDataUrl,
    savedGlobalThemes,
    applyThemeToAllModules,
    applySimchaPack,
    saveCurrentAsGlobalTheme,
    deleteGlobalTheme,
    buildShareableUrl,
    exportSuiteJson,
    importSuiteJson,
  } = useStudioSuite();

  const {
    options: printOptions,
    toggleCropMarks,
    toggleGrayscaleProof,
    toggleLaminationSafeZone,
  } = usePrintFormat();

  const [tab, setTab] = useState<SuiteDrawerTab>('dedication');
  const [newThemeName, setNewThemeName] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);
  const [auditReport, setAuditReport] = useState<ReadabilityAuditReport | null>(null);

  const logoInputRef = useRef<HTMLInputElement | null>(null);
  const jsonInputRef = useRef<HTMLInputElement | null>(null);

  const runAudit = () => {
    setAuditReport(runActiveSheetReadabilityAudit());
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && tab === 'packs_proof') {
      const timer = window.setTimeout(runAudit, 80);
      return () => window.clearTimeout(timer);
    }
  }, [open, tab, activeModule]);

  if (!open) return null;

  const hebrewDatePreview = keepsake.gregorianDate
    ? convertGregorianToHebrew(keepsake.gregorianDate)
    : null;

  const activeTemplateMeta =
    DEDICATION_TEMPLATES.find((t) => t.id === keepsake.dedicationTemplate) ??
    DEDICATION_TEMPLATES[0];

  const formattedDedication = formatDedicationLines({
    template: keepsake.dedicationTemplate,
    honoreeHebrew: keepsake.honoreeHebrew,
    honoreeEnglish: keepsake.honoreeEnglish,
    customLine: keepsake.customDedicationLine,
    gregorianDate: keepsake.gregorianDate,
    includeHebrewDate: keepsake.includeHebrewDate,
    includeGregorianDate: keepsake.includeGregorianDate,
  });

  const flashStatus = (msg: string) => {
    setStatusFeedback(msg);
    window.setTimeout(() => setStatusFeedback(null), 2800);
  };

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateKeepsake({
          monogramMode: 'logo',
          logoDataUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleCopyShareLink = async () => {
    const url = buildShareableUrl(activeModule);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      flashStatus('Shareable studio link copied to clipboard.');
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      flashStatus('Copy failed — use Export JSON below.');
    }
  };

  const handleJsonImportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = importSuiteJson(reader.result);
        flashStatus(res.message);
        if (res.ok && res.activeModule) {
          onSelectModule(res.activeModule);
        }
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSaveTheme = () => {
    const saved = saveCurrentAsGlobalTheme(newThemeName);
    if (saved) {
      setNewThemeName('');
      flashStatus(`Saved "${saved.name}" across all modules.`);
    }
  };

  const tabs: { id: SuiteDrawerTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dedication', label: 'Dedication', icon: <Calendar className="h-3.5 w-3.5" /> },
    { id: 'crest_qr', label: 'Crest & QR', icon: <QrCode className="h-3.5 w-3.5" /> },
    { id: 'names', label: 'Inline Names', icon: <UserRoundPen className="h-3.5 w-3.5" /> },
    { id: 'packs_proof', label: 'Packs & Proof', icon: <Layers className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-stone-950/35 backdrop-blur-[1px]">
      <div className="flex-1" onClick={onClose} aria-hidden="true" />
      <aside
        role="dialog"
        aria-label="Keepsake and Simcha Suite"
        className="flex h-full w-full max-w-[460px] flex-col border-l border-stone-200 bg-[#FBF9F5] text-stone-900 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3.5">
          <div>
            <h2 className="font-display text-lg font-semibold tracking-tight text-stone-950">
              Keepsake &amp; Simcha Suite
            </h2>
            <p className="text-[11.5px] text-stone-500">
              Personalize dedications, logos, QR codes, names, and cross-card sets
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Keepsake and Simcha Suite"
            className="rounded-md p-1.5 text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-4 border-b border-stone-200 bg-[#F5F2EB] px-2 pt-1.5">
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center justify-center gap-1.5 border-b-2 px-2 py-2 text-[11.5px] font-semibold transition-colors ${
                  active
                    ? 'border-stone-900 text-stone-950'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Status Toast Strip */}
        {statusFeedback && (
          <div className="border-b border-emerald-200 bg-emerald-50 px-5 py-2 text-xs font-medium text-emerald-900">
            {statusFeedback}
          </div>
        )}

        {/* Tab Body */}
        <div className="studio-scroll flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {/* TAB 1: DEDICATION & HEBREW DATE */}
          {tab === 'dedication' && (
            <>
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                    Simcha / Memorial Template
                  </label>
                  {keepsake.dedicationTemplate !== 'none' && (
                    <button
                      type="button"
                      onClick={() =>
                        updateKeepsake({
                          dedicationTemplate: 'none',
                          honoreeHebrew: '',
                          honoreeEnglish: '',
                          customDedicationLine: '',
                          gregorianDate: '',
                        })
                      }
                      className="text-[11px] font-medium text-stone-500 hover:text-stone-900"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {DEDICATION_TEMPLATES.map((tpl) => {
                    const selected = keepsake.dedicationTemplate === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() =>
                          updateKeepsake({
                            dedicationTemplate: tpl.id as DedicationTemplateId,
                          })
                        }
                        className={`rounded-md border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                          selected
                            ? 'border-stone-900 bg-stone-900 text-stone-50'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50'
                        }`}
                      >
                        {tpl.label}
                      </button>
                    );
                  })}
                </div>
              </section>

              {keepsake.dedicationTemplate !== 'none' && (
                <>
                  <section className="space-y-3 border-t border-stone-200/80 pt-4">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-stone-700">
                        Hebrew Honoree / Dedication Text
                      </label>
                      <input
                        type="text"
                        dir="rtl"
                        value={keepsake.honoreeHebrew}
                        onChange={(e) => updateKeepsake({ honoreeHebrew: e.target.value })}
                        placeholder={activeTemplateMeta.placeholderHebrew}
                        className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-700 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-stone-700">
                        English Name / Subtitle
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={keepsake.honoreeEnglish}
                        onChange={(e) => updateKeepsake({ honoreeEnglish: e.target.value })}
                        placeholder={activeTemplateMeta.placeholderEnglish}
                        className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-700 focus:outline-none"
                      />
                    </div>
                  </section>

                  {/* Interactive Gregorian-to-Hebrew Date Converter */}
                  <section className="space-y-3 border-t border-stone-200/80 pt-4">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                        Gregorian-to-Hebrew Date Converter
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const now = new Date();
                          const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
                            2,
                            '0'
                          )}-${String(now.getDate()).padStart(2, '0')}`;
                          updateKeepsake({ gregorianDate: iso });
                        }}
                        className="text-[11px] font-semibold text-amber-800 hover:text-amber-950"
                      >
                        Use Today
                      </button>
                    </div>

                    <input
                      type="date"
                      value={keepsake.gregorianDate}
                      onChange={(e) => updateKeepsake({ gregorianDate: e.target.value })}
                      className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-stone-700 focus:outline-none"
                    />

                    {hebrewDatePreview && (
                      <div className="rounded-lg border border-amber-200/90 bg-amber-50/70 px-3.5 py-2.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[11px] font-semibold text-amber-900">
                            Hebrew Date
                          </span>
                          <span
                            dir="rtl"
                            className="text-base font-bold text-stone-900"
                          >
                            {hebrewDatePreview.hebrewScriptDate}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[11.5px] text-stone-600">
                          <span>{hebrewDatePreview.englishHebrewDate}</span>
                          <span>{hebrewDatePreview.gregorianDisplay}</span>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-4 pt-1">
                      <label className="flex cursor-pointer items-center gap-2 text-xs text-stone-700">
                        <input
                          type="checkbox"
                          checked={keepsake.includeHebrewDate}
                          onChange={(e) =>
                            updateKeepsake({ includeHebrewDate: e.target.checked })
                          }
                          className="h-3.5 w-3.5 rounded border-stone-300 accent-stone-900"
                        />
                        <span>Include Hebrew Date</span>
                      </label>
                      <label className="flex cursor-pointer items-center gap-2 text-xs text-stone-700">
                        <input
                          type="checkbox"
                          checked={keepsake.includeGregorianDate}
                          onChange={(e) =>
                            updateKeepsake({ includeGregorianDate: e.target.checked })
                          }
                          className="h-3.5 w-3.5 rounded border-stone-300 accent-stone-900"
                        />
                        <span>Include Gregorian Date</span>
                      </label>
                    </div>
                  </section>

                  {/* Live Plaque Preview */}
                  {(formattedDedication.hebrewLine ||
                    formattedDedication.englishLine ||
                    formattedDedication.dateLine) && (
                    <section className="rounded-lg border border-stone-200 bg-white p-3 text-center">
                      <div className="mb-1 text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                        Card Footer Preview
                      </div>
                      {formattedDedication.hebrewLine && (
                        <div dir="rtl" className="text-sm font-semibold text-stone-900">
                          {formattedDedication.hebrewLine}
                        </div>
                      )}
                      {(formattedDedication.englishLine || formattedDedication.dateLine) && (
                        <div className="mt-0.5 text-xs text-stone-600">
                          {[formattedDedication.englishLine, formattedDedication.dateLine]
                            .filter(Boolean)
                            .join(' · ')}
                        </div>
                      )}
                    </section>
                  )}
                </>
              )}
            </>
          )}

          {/* TAB 2: MONOGRAM / LOGO & QR CODE */}
          {tab === 'crest_qr' && (
            <>
              {/* Custom Monogram & Shul/Family Logo */}
              <section className="space-y-3">
                <div className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                  Top-Left Monogram or Shul Logo
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'none', label: 'None' },
                      { id: 'text', label: 'Monogram' },
                      { id: 'logo', label: 'Upload Logo' },
                    ] as { id: MonogramMode; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateKeepsake({ monogramMode: opt.id })}
                      className={`rounded-md border px-2.5 py-2 text-xs font-semibold transition-colors ${
                        keepsake.monogramMode === opt.id
                          ? 'border-stone-900 bg-stone-900 text-stone-50'
                          : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {keepsake.monogramMode === 'text' && (
                  <div className="space-y-2.5 rounded-lg border border-stone-200 bg-white p-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-stone-700">
                        Monogram Initials / Emblem Text
                      </label>
                      <input
                        type="text"
                        dir="auto"
                        maxLength={14}
                        value={keepsake.monogramText}
                        onChange={(e) => updateKeepsake({ monogramText: e.target.value })}
                        placeholder="A & S or ב״ה"
                        className="w-full rounded-md border border-stone-300 px-3 py-1.5 text-sm text-stone-900 focus:border-stone-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-stone-700">
                        Optional Micro-Caption (e.g. Year or Shul)
                      </label>
                      <input
                        type="text"
                        dir="auto"
                        maxLength={20}
                        value={keepsake.monogramSubtext}
                        onChange={(e) => updateKeepsake({ monogramSubtext: e.target.value })}
                        placeholder="5786"
                        className="w-full rounded-md border border-stone-300 px-3 py-1.5 text-xs text-stone-900 focus:border-stone-700 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {keepsake.monogramMode === 'logo' && (
                  <div className="space-y-3 rounded-lg border border-stone-200 bg-white p-3">
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/svg+xml,image/webp"
                      onChange={handleLogoFileChange}
                      className="hidden"
                    />
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => logoInputRef.current?.click()}
                        className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100"
                      >
                        <ImageIcon className="h-3.5 w-3.5" />
                        <span>{keepsake.logoDataUrl ? 'Replace Logo' : 'Upload PNG / SVG'}</span>
                      </button>
                      {keepsake.logoDataUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            updateKeepsake({ logoDataUrl: '', monogramMode: 'none' })
                          }
                          className="text-xs font-medium text-red-700 hover:text-red-900"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    {keepsake.logoDataUrl && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-center rounded border border-stone-100 bg-stone-50 p-3">
                          <img
                            src={keepsake.logoDataUrl}
                            alt="Uploaded crest"
                            style={{ height: `${keepsake.logoHeightPx}px` }}
                            className="object-contain"
                          />
                        </div>
                        <label className="flex items-center justify-between text-xs text-stone-600">
                          <span>Logo Height</span>
                          <span className="font-mono-tabular">{keepsake.logoHeightPx}px</span>
                        </label>
                        <input
                          type="range"
                          min={20}
                          max={54}
                          value={keepsake.logoHeightPx}
                          onChange={(e) =>
                            updateKeepsake({ logoHeightPx: Number(e.target.value) })
                          }
                          className="w-full accent-stone-900"
                        />
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* Vector QR Code Footer */}
              <section className="space-y-3 border-t border-stone-200/80 pt-4">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                    Vector QR Code Footer
                  </div>
                  <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-stone-800">
                    <input
                      type="checkbox"
                      checked={keepsake.qrEnabled}
                      onChange={(e) => updateKeepsake({ qrEnabled: e.target.checked })}
                      className="h-3.5 w-3.5 rounded border-stone-300 accent-stone-900"
                    />
                    <span>Enable QR</span>
                  </label>
                </div>

                <p className="text-[11.5px] leading-relaxed text-stone-500">
                  Add a crisp vector QR code linking to a shul website, wedding photo album,
                  or Kiddush/Bencher audio melody guide.
                </p>

                {keepsake.qrEnabled && (
                  <div className="space-y-3 rounded-lg border border-stone-200 bg-white p-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-stone-700">
                        Destination URL
                      </label>
                      <input
                        type="url"
                        dir="ltr"
                        value={keepsake.qrUrl}
                        onChange={(e) => updateKeepsake({ qrUrl: e.target.value })}
                        placeholder="https://myshul.org/shabbat-melodies"
                        className="w-full rounded-md border border-stone-300 px-3 py-1.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-stone-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-stone-700">
                        Footer Caption
                      </label>
                      <input
                        type="text"
                        dir="auto"
                        value={keepsake.qrLabel}
                        onChange={(e) => updateKeepsake({ qrLabel: e.target.value })}
                        placeholder="Scan for melodies & shul schedule"
                        className="w-full rounded-md border border-stone-300 px-3 py-1.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-stone-700 focus:outline-none"
                      />
                    </div>

                    {qrSvgDataUrl && (
                      <div className="flex items-center gap-3 rounded-md border border-stone-100 bg-stone-50 p-2.5">
                        <img
                          src={qrSvgDataUrl}
                          alt="Generated QR code preview"
                          className="h-14 w-14 rounded bg-white p-1 shadow-xs"
                        />
                        <div className="min-w-0 flex-1 text-[11px] text-stone-600">
                          <div className="font-semibold text-stone-900">Vector QR Ready</div>
                          <div className="truncate">{keepsake.qrUrl}</div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </section>
            </>
          )}

          {/* TAB 3: INLINE NAME FILL-INS */}
          {tab === 'names' && (
            <div className="space-y-5">
              <p className="text-xs leading-relaxed text-stone-600">
                Fill in names once to replace blank underscores inline across Mi Sheberach, Brit
                Milah, and Chuppah cards. Leave any field empty to keep traditional blanks.
              </p>

              {/* Mi Sheberach Group */}
              <section className="space-y-2.5 rounded-lg border border-stone-200 bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">
                    Mi Sheberach LaCholim
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule('misheberach');
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 hover:text-amber-950"
                  >
                    <span>Open Card</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
                <div className="space-y-2">
                  <input
                    type="text"
                    dir="rtl"
                    value={keepsake.inlineNames.patientMan}
                    onChange={(e) => updateInlineNames({ patientMan: e.target.value })}
                    placeholder="Man: דָּוִד בֶּן שָׂרָה"
                    className="w-full rounded border border-stone-300 px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={keepsake.inlineNames.patientWoman}
                    onChange={(e) => updateInlineNames({ patientWoman: e.target.value })}
                    placeholder="Woman: רָחֵל בַּת רִבְקָה"
                    className="w-full rounded border border-stone-300 px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={keepsake.inlineNames.patientMenPlural}
                    onChange={(e) => updateInlineNames({ patientMenPlural: e.target.value })}
                    placeholder="Men / Mixed Plural (optional)"
                    className="w-full rounded border border-stone-300 px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={keepsake.inlineNames.patientWomenPlural}
                    onChange={(e) => updateInlineNames({ patientWomenPlural: e.target.value })}
                    placeholder="Women Plural (optional)"
                    className="w-full rounded border border-stone-300 px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                </div>
              </section>

              {/* Brit Milah Group */}
              <section className="space-y-2.5 rounded-lg border border-stone-200 bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">
                    Brit Milah &amp; Baby Naming
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule('britmilah');
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 hover:text-amber-950"
                  >
                    <span>Open Card</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
                <div className="space-y-2">
                  <input
                    type="text"
                    dir="rtl"
                    value={keepsake.inlineNames.babyName}
                    onChange={(e) => updateInlineNames({ babyName: e.target.value })}
                    placeholder="Baby's Hebrew Name: יִצְחָק"
                    className="w-full rounded border border-stone-300 px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={keepsake.inlineNames.fatherName}
                    onChange={(e) => updateInlineNames({ fatherName: e.target.value })}
                    placeholder="Father's Hebrew Name: אַבְרָהָם"
                    className="w-full rounded border border-stone-300 px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={keepsake.inlineNames.motherName}
                    onChange={(e) => updateInlineNames({ motherName: e.target.value })}
                    placeholder="Mother's Hebrew Name: שָׂרָה"
                    className="w-full rounded border border-stone-300 px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                </div>
              </section>

              {/* Chuppah Group */}
              <section className="space-y-2.5 rounded-lg border border-stone-200 bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">
                    Chuppah Wedding Ceremony
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule('chuppah');
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 hover:text-amber-950"
                  >
                    <span>Open Card</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
                <div className="space-y-2">
                  <input
                    type="text"
                    dir="auto"
                    value={keepsake.inlineNames.groomName}
                    onChange={(e) => updateInlineNames({ groomName: e.target.value })}
                    placeholder="Chatan / Groom Name"
                    className="w-full rounded border border-stone-300 px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="auto"
                    value={keepsake.inlineNames.brideName}
                    onChange={(e) => updateInlineNames({ brideName: e.target.value })}
                    placeholder="Kallah / Bride Name"
                    className="w-full rounded border border-stone-300 px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="auto"
                    value={keepsake.inlineNames.weddingDate}
                    onChange={(e) => updateInlineNames({ weddingDate: e.target.value })}
                    placeholder="Wedding Date (auto-uses Hebrew Date if blank)"
                    className="w-full rounded border border-stone-300 px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                </div>
              </section>
            </div>
          )}

          {/* TAB 4: SIMCHA PACKS, SHARE & READABILITY PROOFING */}
          {tab === 'packs_proof' && (
            <>
              {/* 1. Coordinated Simcha Packs */}
              <section className="space-y-2.5">
                <div className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                  Multi-Card Simcha Packs
                </div>
                <div className="space-y-2.5">
                  {SIMCHA_PACKS.map((pack) => (
                    <div
                      key={pack.id}
                      className="rounded-lg border border-stone-200 bg-white p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-stone-900">{pack.name}</div>
                          <div className="mt-0.5 text-[11px] text-stone-500">
                            {pack.subtitle}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1 pt-0.5">
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-stone-300"
                            style={{ backgroundColor: pack.theme.colors.paperBg }}
                            title="Paper"
                          />
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-stone-300"
                            style={{ backgroundColor: pack.theme.colors.headingColor }}
                            title="Heading"
                          />
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-stone-300"
                            style={{ backgroundColor: pack.theme.colors.accentColor }}
                            title="Accent"
                          />
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {pack.modules.map((mod) => (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => {
                              onSelectModule(mod.id);
                            }}
                            className={`rounded border px-2 py-0.5 text-[10.5px] font-medium transition-colors ${
                              activeModule === mod.id
                                ? 'border-stone-900 bg-stone-900 text-stone-50'
                                : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300 hover:bg-stone-100'
                            }`}
                          >
                            {mod.label}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          applySimchaPack(pack);
                          flashStatus(`Applied "${pack.name}" theme across all card modules.`);
                        }}
                        className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-stone-900 px-3 py-1.5 text-[11.5px] font-semibold text-stone-50 transition-colors hover:bg-stone-800"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Apply Pack Theme to All Cards</span>
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* 2. Save & Reuse Cross-Module Themes */}
              <section className="space-y-2.5 border-t border-stone-200/80 pt-4">
                <div className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                  Cross-Module Custom Themes
                </div>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={newThemeName}
                    onChange={(e) => setNewThemeName(e.target.value)}
                    placeholder="Name current card's style..."
                    className="min-w-0 flex-1 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs focus:border-stone-700 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={!newThemeName.trim()}
                    onClick={handleSaveTheme}
                    className="rounded-md bg-stone-900 px-3 py-1.5 text-xs font-semibold text-stone-50 hover:bg-stone-800 disabled:opacity-40"
                  >
                    Save
                  </button>
                </div>

                {savedGlobalThemes.length > 0 && (
                  <div className="space-y-1.5">
                    {savedGlobalThemes.map((theme) => (
                      <div
                        key={theme.id}
                        className="flex items-center justify-between gap-2 rounded-md border border-stone-200 bg-white px-2.5 py-2"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className="h-3.5 w-3.5 shrink-0 rounded-full border border-stone-300"
                            style={{ backgroundColor: theme.colors.accentColor }}
                          />
                          <span className="truncate text-xs font-semibold text-stone-800">
                            {theme.name}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              applyThemeToAllModules(theme);
                              flashStatus(`Applied "${theme.name}" to every card module.`);
                            }}
                            className="rounded border border-stone-300 px-2 py-1 text-[10.5px] font-semibold text-stone-800 hover:bg-stone-100"
                          >
                            Apply All
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteGlobalTheme(theme.id)}
                            aria-label={`Delete ${theme.name}`}
                            className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* 3. Shareable Design Link & JSON Export/Import */}
              <section className="space-y-2.5 border-t border-stone-200/80 pt-4">
                <div className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                  Share &amp; Archive Suite
                </div>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="flex items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-50"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5 text-stone-500" />
                        <span>Copy Shareable Design Link</span>
                        <Copy className="ml-auto h-3 w-3 text-stone-400" />
                      </>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        exportSuiteJson(activeModule);
                        flashStatus('Downloaded .siddur.json suite file.');
                      }}
                      className="flex items-center justify-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                    >
                      <Download className="h-3.5 w-3.5 text-stone-500" />
                      <span>Export JSON</span>
                    </button>

                    <input
                      ref={jsonInputRef}
                      type="file"
                      accept=".json,.siddur.json,application/json"
                      onChange={handleJsonImportChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => jsonInputRef.current?.click()}
                      className="flex items-center justify-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                    >
                      <Upload className="h-3.5 w-3.5 text-stone-500" />
                      <span>Import JSON</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* 4. Visual Proofing & Live Nikud Readability Checker */}
              <section className="space-y-3 border-t border-stone-200/80 pt-4">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                    Visual Proofing &amp; Readability Audit
                  </div>
                  <button
                    type="button"
                    onClick={runAudit}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-600 hover:text-stone-950"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>Recheck</span>
                  </button>
                </div>

                {/* Quick Proofing Overlays */}
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={toggleLaminationSafeZone}
                    className={`rounded-md border px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                      printOptions.showLaminationSafeZone
                        ? 'border-teal-600 bg-teal-50 text-teal-900'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    Lamination 0.25&quot;
                  </button>
                  <button
                    type="button"
                    onClick={toggleGrayscaleProof}
                    className={`rounded-md border px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                      printOptions.grayscaleProof
                        ? 'border-stone-900 bg-stone-200 text-stone-950'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    B&amp;W Proof
                  </button>
                  <button
                    type="button"
                    onClick={toggleCropMarks}
                    className={`rounded-md border px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                      printOptions.showCropMarks
                        ? 'border-amber-600 bg-amber-50 text-amber-900'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    Crop Marks
                  </button>
                </div>

                {/* Readability Audit Results */}
                {auditReport && (
                  <div className="space-y-2 rounded-lg border border-stone-200 bg-white p-3">
                    <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-stone-900">
                        <ShieldCheck className="h-4 w-4 text-emerald-700" />
                        <span>Active Card Check</span>
                      </span>
                      <span
                        className={`text-[11px] font-bold ${
                          auditReport.overallScore === 'Print Ready'
                            ? 'text-emerald-700'
                            : auditReport.overallScore === 'Review Suggested'
                            ? 'text-amber-700'
                            : 'text-red-700'
                        }`}
                      >
                        {auditReport.overallScore}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {auditReport.checks.map((item) => (
                        <div key={item.id} className="space-y-0.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1.5 font-semibold text-stone-800">
                              {item.status === 'pass' ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                              ) : (
                                <AlertTriangle
                                  className={`h-3.5 w-3.5 ${
                                    item.status === 'warn' ? 'text-amber-600' : 'text-red-600'
                                  }`}
                                />
                              )}
                              <span>{item.label}</span>
                            </span>
                            <span className="font-mono-tabular text-[11px] font-semibold text-stone-700">
                              {item.value}
                            </span>
                          </div>
                          <p className="pl-5 text-[11px] leading-snug text-stone-500">
                            {item.guidance}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-stone-200 bg-[#F5F2EB] px-5 py-3">
          <button
            type="button"
            onClick={() => {
              resetKeepsake();
              flashStatus('Cleared keepsake dedication, logo, QR, and inline names.');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-stone-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Clear Keepsakes</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-stone-900 px-4 py-1.5 text-xs font-semibold text-stone-50 hover:bg-stone-800"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
};
