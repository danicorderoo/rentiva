import { motion } from "framer-motion";
import { Spinner } from "@heroui/spinner";
import { PlusIcon } from "@heroicons/react/24/outline";
import { AtLoaderProps } from "./types";
import { LoaderTheme } from "./theme";
import { sizeClasses, speedClasses, textSizeClasses, Styles } from "./styles";
import { Compound } from "../../utils/Compound";

export * from "./types";

const AtLoader = ({
  variant = "spinner",
  size = "md",
  speed = "medium",
  color = "blue4",
  className = "",
  image,
  text,
  textClassName = "",
}: AtLoaderProps) => {
  const colorClass = LoaderTheme[color];
  const sizeClass = sizeClasses[size];
  const textSizeClass = textSizeClasses[size];

  // Configuración de animaciones basada en velocidad
  const animationConfig = {
    slow: { duration: 2 },
    medium: { duration: 1.2 },
    fast: { duration: 0.8 },
  };

  const currentAnimation = animationConfig[speed];

  const renderHeroUISpinner = () => (
    <Spinner
      size={
        size === "xs"
          ? "sm"
          : size === "xl" || size === "2xl" || size === "3xl"
          ? "lg"
          : size
      }
      color={color === "blue4" ? "primary" : "default"}
      className={colorClass}
    />
  );

  const renderMotionSpinner = () => (
    <motion.div
      className={`${sizeClass} ${colorClass}`}
      animate={{ rotate: 360 }}
      transition={{
        duration: currentAnimation.duration,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="31.416"
          strokeDashoffset="31.416"
        />
      </svg>
    </motion.div>
  );

  const renderDots = () => (
    <div className="flex space-x-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={`${sizeClass} ${colorClass} bg-current rounded-full`}
          animate={{
            y: [0, -8, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: currentAnimation.duration,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );

  const renderPulse = () => (
    <motion.div
      className={`${sizeClass} ${colorClass} bg-current rounded-full`}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: currentAnimation.duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );

  const renderBounce = () => (
    <motion.div
      className={`${sizeClass} ${colorClass} bg-current rounded-full`}
      animate={{
        y: [0, -16, 0],
      }}
      transition={{
        duration: currentAnimation.duration,
        repeat: Infinity,
        ease: "easeOut",
      }}
    />
  );

  const renderWave = () => (
    <div className="flex items-end space-x-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className={`w-1 ${colorClass} bg-current`}
          style={{
            height:
              size === "xs"
                ? "8px"
                : size === "sm"
                ? "12px"
                : size === "md"
                ? "16px"
                : size === "lg"
                ? "20px"
                : size === "xl"
                ? "24px"
                : size === "2xl"
                ? "32px"
                : "48px",
          }}
          animate={{
            scaleY: [1, 2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: currentAnimation.duration,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );

  const renderBars = () => (
    <div className="flex items-center space-x-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={`w-1 ${colorClass} bg-current`}
          style={{
            height:
              size === "xs"
                ? "12px"
                : size === "sm"
                ? "16px"
                : size === "md"
                ? "20px"
                : size === "lg"
                ? "24px"
                : size === "xl"
                ? "28px"
                : size === "2xl"
                ? "32px"
                : "40px",
          }}
          animate={{
            scaleY: [1, 0.5, 1],
            opacity: [1, 0.5, 1],
          }}
          transition={{
            duration: currentAnimation.duration,
            repeat: Infinity,
            delay: i * 0.15,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );

  const renderPlusIcon = () => (
    <motion.div
      className={`${sizeClass} ${colorClass} ${speedClasses[speed]}`}
      animate={{ rotate: 360 }}
      transition={{
        duration: currentAnimation.duration,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <PlusIcon className="w-full h-full" />
    </motion.div>
  );

  const renderImage = () => (
    <motion.div
      className={sizeClass}
      animate={{ rotate: 360 }}
      transition={{
        duration: currentAnimation.duration,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <img
        src={image}
        alt="Loading..."
        className="w-full h-full object-contain"
      />
    </motion.div>
  );

  const renderLoader = () => {
    if (image) return renderImage();

    switch (variant) {
      case "spinner":
        return renderHeroUISpinner();
      case "motion-spinner":
        return renderMotionSpinner();
      case "plus-icon":
        return renderPlusIcon();
      case "dots":
        return renderDots();
      case "pulse":
        return renderPulse();
      case "bounce":
        return renderBounce();
      case "wave":
        return renderWave();
      case "bars":
        return renderBars();
      default:
        return renderHeroUISpinner();
    }
  };

  return (
    <motion.div
      className={`inline-flex flex-col items-center justify-center gap-2 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {renderLoader()}
      {text && (
        <motion.span
          className={`${textSizeClass} ${colorClass} font-medium ${textClassName}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {text}
        </motion.span>
      )}
    </motion.div>
  );
};

export default Compound(AtLoader, Styles);
