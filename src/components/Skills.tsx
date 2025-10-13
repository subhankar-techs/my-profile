import { motion } from 'framer-motion';
import { 
  FaReact, 
  FaJs, 
  FaNodeJs, 
  FaPython, 
  FaHtml5,  
  FaGitAlt 
} from 'react-icons/fa';
import { 
  SiTypescript, 
  SiMongodb, 
  SiPostman, 
  SiTailwindcss 
} from 'react-icons/si';

const Skills = () => {
  const skills = [
    { name: 'React/Next.js', level: 80, icon: FaReact, color: '#61DAFB' },
    { name: 'JavaScript', level: 70, icon: FaJs, color: '#F7DF1E' },
    { name: 'TypeScript', level: 85, icon: SiTypescript, color: '#3178C6' },
    { name: 'Node.js', level: 80, icon: FaNodeJs, color: '#339933' },
    { name: 'Python', level: 60, icon: FaPython, color: '#3776AB' },
    { name: 'MongoDB', level: 80, icon: SiMongodb, color: '#47A248' },
    { name: 'Postman', level: 85, icon: SiPostman, color: '#FF6C37' },
    { name: 'HTML & CSS', level: 90, icon: FaHtml5, color: '#E34F26' },
    { name: 'Tailwind CSS', level: 70, icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'Git & GitHub', level: 85, icon: FaGitAlt, color: '#F05032' },

    // { name: 'AWS', level: 65, icon: Globe },
    // { name: 'React Native', level: 60, icon: Smartphone },
    // { name: 'Docker', level: 55, icon: Globe }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Here are the technologies I work with to bring ideas to life
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              className="bg-gray-50 dark:bg-gray-800 p-4 sm:p-6 rounded-xl"
            >
              <div className="flex items-center mb-4">
                <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg mr-4">
                  <skill.icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: skill.color }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                    {skill.name}
                  </h3>
                  <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    {skill.level}%
                  </span>
                </div>
              </div>
              
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <motion.div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;