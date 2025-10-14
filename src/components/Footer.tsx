import { motion } from 'framer-motion';
import { Heart, Code } from 'lucide-react';
import { FOOTER_MADE_WITH_TEXT, FOOTER_TECH_STACK, FOOTER_COPYRIGHT } from './Constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Heart className="w-5 h-5 text-red-500" />
            </motion.div>
            <p className="text-gray-600 dark:text-gray-300">
              {FOOTER_MADE_WITH_TEXT}
            </p>
          </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-2 mb-4 text-center sm:text-left">
            <Code className="w-5 h-5 text-blue-600 dark:text-blue-400 mb-1 sm:mb-0" />
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {FOOTER_TECH_STACK}
            </p>
            </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-sm text-gray-500 dark:text-gray-400"
          >
            © {currentYear} {FOOTER_COPYRIGHT}
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;