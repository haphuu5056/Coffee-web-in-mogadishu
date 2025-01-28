export default function Loading() {
  return (
    <div className="min-h-screen bg-[#FAF7F5] py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="animate-pulse">
          <div className="h-8 w-48 bg-gray-200 rounded mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
              <div className="space-y-3">
                <div className="h-10 bg-gray-200 rounded" />
                <div className="h-10 bg-gray-200 rounded" />
                <div className="h-10 bg-gray-200 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
