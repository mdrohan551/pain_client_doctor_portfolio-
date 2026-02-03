const HeroSkeleton = () => {
  return (
    <section className="relative bg-white py-6 lg:py-10 px-4 lg:px-8 mt-16 lg:mt-12 animate-pulse">
      <div className="container mx-auto">
        <div className="rounded-[32px] lg:rounded-[50px] overflow-hidden bg-gray-100 shadow-sm">
          <div className="grid lg:grid-cols-12 items-stretch min-h-[550px] lg:min-h-[650px]">
            
            {/* Left Content Skeleton */}
            <div className="lg:col-span-6 px-6 py-5 lg:p-16 flex flex-col justify-center order-2 lg:order-1 bg-primary-50/50">
              
              {/* Badge Skeleton */}
              <div className="w-48 h-10 bg-white rounded-full mb-6 border border-gray-100"></div>

              {/* Title Skeleton (2 lines) */}
              <div className="space-y-3 mb-6">
                <div className="h-12 lg:h-16 bg-gray-200 rounded-2xl w-full"></div>
                <div className="h-12 lg:h-16 bg-gray-200 rounded-2xl w-3/4"></div>
              </div>

              {/* Description Skeleton (3 lines) */}
              <div className="space-y-2 mb-8">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>

              {/* Button Skeleton */}
              <div className="w-56 h-14 bg-gray-300 rounded-full mb-10"></div>

              {/* Client/Social Skeleton */}
              <div className="flex items-center gap-4 p-4 bg-white/60 rounded-2xl max-w-max">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gray-200 border-2 border-white shadow-sm"></div>
                  ))}
                </div>
                <div className="h-10 w-[1px] bg-gray-200 mx-2 hidden sm:block"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                  <div className="h-4 bg-gray-200 rounded w-32"></div>
                </div>
              </div>
            </div>

            {/* Right Image Skeleton */}
            <div className="lg:col-span-6 h-72 lg:h-auto order-1 lg:order-2 bg-gray-200 relative">
              {/* Gradient Overlay mimic */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-50/50 via-transparent"></div>
            </div>

          </div>
        </div>

        {/* Dots Skeleton */}
        <div className="flex justify-center items-center gap-2 mt-6">
          <div className="h-2 w-8 bg-gray-200 rounded-full"></div>
          <div className="h-2 w-2 bg-gray-200 rounded-full"></div>
          <div className="h-2 w-2 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSkeleton;