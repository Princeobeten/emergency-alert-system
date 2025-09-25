export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Loading...</h2>
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-cta mx-auto"></div>
        <p className="text-gray-400 mt-4">Preparing your emergency information</p>
      </div>
    </div>
  );
}
