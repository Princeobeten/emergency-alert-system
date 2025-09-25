export default function AlertsLoading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary shadow-md p-4">
        <div className="container mx-auto">
          <div className="h-8 bg-gray-700 animate-pulse rounded w-48"></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-primary p-6 rounded-lg shadow-md mb-6">
              <div className="flex justify-between items-center mb-4">
                <div className="h-6 bg-gray-700 animate-pulse rounded w-32"></div>
                <div className="h-6 bg-gray-700 animate-pulse rounded w-16"></div>
              </div>
              
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="bg-gray-800 p-6 rounded-lg animate-pulse">
                    <div className="h-5 bg-gray-700 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
                    <div className="h-4 bg-gray-700 rounded w-5/6"></div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-primary p-6 rounded-lg shadow-md">
              <div className="h-6 bg-gray-700 animate-pulse rounded w-32 mb-4"></div>
              <div className="bg-gray-800 h-64 rounded-md animate-pulse"></div>
            </div>
          </div>
          
          <div>
            <div className="bg-primary p-6 rounded-lg shadow-md mb-6">
              <div className="h-6 bg-gray-700 animate-pulse rounded w-40 mb-4"></div>
              <div className="bg-gray-800 p-6 rounded-md animate-pulse">
                <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-700 rounded w-5/6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
