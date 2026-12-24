/**
 * The only page visitors get while COMING_SOON is on (see next.config.mjs).
 * The blurred background is a drawing of the orders page, not the real one:
 * it holds no customer data, so removing the blur in the browser shows nothing.
 */
export const metadata = {
  title: 'Coming Soon',
  description: 'Coming soon.',
};

const MENU_WIDTHS = [62, 54, 70, 40, 66, 44, 50, 42, 46, 72];
const CARD_COLORS = ['bg-orange-400', 'bg-blue-400', 'bg-amber-400', 'bg-green-400'];
const STATUS_COLORS = ['bg-green-300', 'bg-amber-300', 'bg-blue-300'];
const ROWS = Array.from({ length: 12 }, (_, i) => i);

function DashboardDrawing() {
  return (
    <div className="flex h-full w-full bg-gray-50">
      <div className="hidden lg:block w-[252px] shrink-0 bg-[var(--brand-black)] px-5 py-6">
        <div className="mx-auto mb-8 h-12 w-40 bg-[var(--primary)]" />
        {MENU_WIDTHS.map((width, i) => (
          <div key={i} className={`mb-1 flex h-10 items-center gap-3 px-3 ${i === 0 ? 'bg-[var(--primary)]' : ''}`}>
            <div className="h-4 w-4 bg-gray-400" />
            <div className="h-3 bg-gray-300" style={{ width: `${width}%` }} />
          </div>
        ))}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
          <div className="h-5 w-44 bg-gray-700" />
          <div className="h-9 w-9 rounded-full bg-[var(--primary)]" />
        </div>
        <div className="space-y-6 p-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {CARD_COLORS.map((color) => (
              <div key={color} className="flex flex-col items-center gap-3 border border-gray-200 bg-white py-5">
                <div className={`h-9 w-9 ${color}`} />
                <div className="h-5 w-16 bg-gray-800" />
                <div className="h-3 w-24 bg-gray-300" />
              </div>
            ))}
          </div>
          <div className="border border-gray-200 bg-white">
            <div className="h-12 bg-gray-200" />
            {ROWS.map((i) => (
              <div key={i} className="flex h-14 items-center justify-between gap-6 border-t border-gray-100 px-5">
                <div className="h-3 w-1/6 bg-gray-700" />
                <div className="h-3 w-1/4 bg-gray-400" />
                <div className="h-3 w-1/6 bg-gray-400" />
                <div className={`h-6 w-20 rounded-full ${STATUS_COLORS[i % STATUS_COLORS.length]}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ComingSoonPage() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-[var(--brand-black)]">
      {/* Larger than the screen so the blur has no pale edges */}
      <div aria-hidden="true" className="pointer-events-none absolute -inset-6 select-none blur-md">
        <DashboardDrawing />
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-black/60 px-6">
        <h1 className="text-center text-5xl font-bold tracking-tight text-white sm:text-7xl">Coming Soon</h1>
      </div>
    </main>
  );
}
