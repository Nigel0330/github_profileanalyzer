function SkeletonBox({ className }) {
  return (
    <div
      className={'animate-pulse bg-gray-800 rounded-lg ' + (className || '')}
    />
  )
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-gray-950 p-6">
      <div className="max-w-4xl mx-auto">

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <SkeletonBox className="h-4 w-24" />
          <SkeletonBox className="h-10 w-72" />
        </div>

        <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 mb-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <SkeletonBox className="w-24 h-24 rounded-full flex-shrink-0" />
            <div className="flex-1 w-full space-y-3">
              <SkeletonBox className="h-6 w-48" />
              <SkeletonBox className="h-4 w-32" />
              <SkeletonBox className="h-4 w-full" />
              <SkeletonBox className="h-4 w-3/4" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <SkeletonBox className="h-20" />
            <SkeletonBox className="h-20" />
            <SkeletonBox className="h-20" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <SkeletonBox className="h-72" />
          <SkeletonBox className="h-72" />
        </div>

        <SkeletonBox className="h-48 mb-6" />

        <SkeletonBox className="h-6 w-48 mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SkeletonBox className="h-32" />
          <SkeletonBox className="h-32" />
          <SkeletonBox className="h-32" />
          <SkeletonBox className="h-32" />
        </div>

      </div>
    </div>
  )
}

export default DashboardSkeleton
