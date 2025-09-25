export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar skeleton */}
      <aside className="w-64 bg-primary shadow-lg">
        <div className="p-6">
          <div className="h-6 bg-gray-700 animate-pulse rounded w-40 mb-1"></div>
          <div className="h-4 bg-gray-700 animate-pulse rounded w-24"></div>
        </div>
        
        <div className="px-4 py-2">
          <div className="bg-gray-800 rounded-md p-3 mb-6">
            <div className="h-4 bg-gray-700 animate-pulse rounded w-20 mb-2"></div>
            <div className="h-5 bg-gray-700 animate-pulse rounded w-32 mb-1"></div>
            <div className="h-3 bg-gray-700 animate-pulse rounded w-16"></div>
          </div>
          
          <div className="space-y-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 bg-gray-800 animate-pulse rounded-md"></div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main content skeleton */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <div className="h-8 bg-gray-700 animate-pulse rounded w-64 mb-2"></div>
            <div className="h-5 bg-gray-700 animate-pulse rounded w-80"></div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-primary p-6 rounded-lg shadow-md">
                <div className="h-5 bg-gray-700 animate-pulse rounded w-32 mb-2"></div>
                <div className="h-10 bg-gray-700 animate-pulse rounded w-20"></div>
              </div>
            ))}
          </div>
          
          <div className="bg-primary p-6 rounded-lg shadow-md">
            <div className="h-6 bg-gray-700 animate-pulse rounded w-48 mb-4"></div>
            <div className="bg-gray-800 h-80 rounded-md animate-pulse"></div>
          </div>
          
          <div className="bg-primary p-6 rounded-lg shadow-md">
            <div className="h-6 bg-gray-700 animate-pulse rounded w-40 mb-4"></div>
            <div className="overflow-x-auto">
              <div className="bg-gray-800 h-64 rounded-md animate-pulse"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
