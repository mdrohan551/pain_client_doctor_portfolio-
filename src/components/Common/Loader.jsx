import { Eye } from "lucide-react";
import defaultLogo from "/images/Aristocrat-Dental.png";


/**
 * Branded Loader Component
 */
const Loader = ({
  fullScreen = false,
  size = "md",
  text = "",
  showBranding,
  siteName: propSiteName,
}) => {
  const getAssets = () => {
    const encodedData = localStorage.getItem("assest");

    if (encodedData) {
      try {
        const decodedString = atob(encodedData);
        const assets = JSON.parse(decodedString);

        return assets;
      } catch (error) {
        console.error("Decoding error:", error);
        return null;
      }
    }
    return null;
  };
  const assets = getAssets();
  const logo = assets?.logo || defaultLogo;
  const siteName =  "Aristocrat Dental";

  const shouldShowBranding = showBranding ?? size === "lg";

  const sizeConfig = {
    sm: {
      container: "h-32",
      logo: "h-6 w-6",
      logoText: "text-lg",
      bar: "w-24 h-1",
      text: "text-xs",
    },
    md: {
      container: "h-64",
      logo: "h-12 w-12",
      logoText: "text-xl",
      bar: "w-32 h-1",
      text: "text-sm",
    },
    lg: {
      container: "h-80",
      logo: "h-16 w-16",
      logoText: "text-2xl",
      bar: "w-40 h-1.5",
      text: "text-base",
    },
  };

  const config = sizeConfig[size] || sizeConfig.md;

  const loaderContent = (
    <div
      className={`flex flex-col items-center justify-center gap-6 ${fullScreen ? "h-screen" : config.container}`}>
      {/* Logo Section */}
      {shouldShowBranding && (
        <div className="flex flex-col items-center gap-3 px-[20px]"> 
          {/* Logo Image or Icon */}
          {logo ? (
            <img
              src={logo}
              alt={siteName || "Loading"}
              className={`${size === "lg" ? "h-16" : size === "md" ? "h-12" : "h-8"} w-auto object-contain`}
            />
          ) : (
            <div
              className={`${config.logo} rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg`}>
              <Eye
                className={`${size === "lg" ? "w-8 h-8" : size === "md" ? "w-6 h-6" : "w-4 h-4"} text-white`}
              />
            </div>
          )}

          {/* Site Name */}
          <div className="text-center">
            <h2
              className={`${config.logoText} font-bold tracking-wide text-gray-800`}>
              {siteName}
            </h2>
          </div>
        </div>
      )}

      {/* Loading Bar Animation */}
      <div className="flex flex-col items-center gap-3">
        <div
          className={`${config.bar} bg-gray-200 rounded-full overflow-hidden`}>
          <div className="h-full bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 rounded-full animate-loading-bar"></div>
        </div>

        {/* Loading Text */}
        {text && (
          <p className={`${config.text} text-gray-500 animate-pulse`}>{text}</p>
        )}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 bg-white/95 backdrop-blur-sm flex items-center justify-center">
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
};

export const Spinner = ({ size = 16, className = "" }) => (
  <svg
    className={`animate-spin ${className}`}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none">
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

export const PageLoader = ({ text = "Loading..." }) => (
  <Loader size="lg" showBranding={true} text={text} />
);

export const SectionLoader = ({ text = "" }) => (
  <Loader size="md" showBranding={false} text={text} />
);

export default Loader;