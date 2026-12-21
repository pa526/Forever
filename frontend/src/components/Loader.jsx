export const Spinner = ({ className = 'w-4 h-4' }) => (
  <span aria-hidden="true" className={`inline-block shrink-0 rounded-full border-2 border-current border-t-transparent animate-spin ${className}`} />
)

const Loader = ({ text, overlay = false }) => (
  <div
    role="status"
    aria-live="polite"
    className={overlay
      ? 'fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-white/80 backdrop-blur-sm text-gray-700'
      : 'flex flex-col items-center justify-center gap-3 py-24 text-gray-500'}
  >
    <Spinner className="w-8 h-8" />
    <p className="text-sm">{text || 'Loading...'}</p>
  </div>
)

export default Loader
