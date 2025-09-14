import { motion } from 'framer-motion';

const CloudDecoration = () => {
  const CloudSVG = ({ className, animationDelay = 0 }) => (
    <motion.svg
      className={`w-32 h-20 ${className}`}
      viewBox="0 0 100 60"
      initial={{ opacity: 0, x: -20 }}
      animate={{ 
        opacity: 0.03,
        x: [0, 10, 0],
        y: [0, -5, 0]
      }}
      transition={{ 
        opacity: { duration: 2, delay: animationDelay },
        x: { duration: 20, repeat: Infinity, ease: "easeInOut", delay: animationDelay },
        y: { duration: 15, repeat: Infinity, ease: "easeInOut", delay: animationDelay + 2 }
      }}
    >
      <path
        d="M20,40 Q10,30 20,20 Q30,10 40,20 Q50,5 60,20 Q70,10 80,20 Q90,30 80,40 Q85,50 75,50 L25,50 Q15,50 20,40 Z"
        fill="currentColor"
        className="text-stone-600"
      />
      <path
        d="M15,45 Q8,38 15,32 Q22,25 30,32 Q35,20 45,32 Q52,25 60,32 Q68,38 60,45 Q63,52 55,52 L20,52 Q12,52 15,45 Z"
        fill="currentColor"
        className="text-stone-400"
        opacity="0.6"
      />
    </motion.svg>
  );

  return (
    <>
      <CloudSVG className="cloud-decoration cloud-top-left" animationDelay={0} />
      <CloudSVG className="cloud-decoration cloud-top-right" animationDelay={5} />
      <CloudSVG className="cloud-decoration cloud-bottom-left" animationDelay={10} />
      <CloudSVG className="cloud-decoration cloud-bottom-right" animationDelay={15} />
      
      {/* Additional floating clouds */}
      <motion.div
        className="fixed top-1/4 left-1/4 opacity-2 pointer-events-none z-0"
        animate={{
          x: [0, 30, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <CloudSVG className="w-24 h-16 text-stone-500" />
      </motion.div>
      
      <motion.div
        className="fixed top-3/4 right-1/3 opacity-2 pointer-events-none z-0"
        animate={{
          x: [0, -20, 0],
          y: [0, 8, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 8
        }}
      >
        <CloudSVG className="w-20 h-12 text-stone-400" />
      </motion.div>
    </>
  );
};

export default CloudDecoration;