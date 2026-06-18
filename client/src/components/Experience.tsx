import { motion } from 'framer-motion';

export const Experience = () => {
  const experiences = [
    {
      role: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      period: '2022 - Present',
      description: 'Led development of scalable web applications, mentored junior developers, and architected microservices.',
      achievements: ['Built 3 major products', 'Led team of 5 developers', 'Improved performance by 40%'],
    },
    {
      role: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      period: '2020 - 2022',
      description: 'Developed full-stack applications using React and Node.js, implemented CI/CD pipelines.',
      achievements: ['Delivered 15+ projects', 'Reduced deployment time by 60%', 'Mentored 2 interns'],
    },
    {
      role: 'Frontend Developer',
      company: 'Creative Agency Co.',
      period: '2018 - 2020',
      description: 'Created responsive web interfaces, optimized performance, and improved UX design.',
      achievements: ['Won 2 design awards', 'Improved SEO by 50%', 'Built 20+ websites'],
    },
    {
      role: 'Junior Developer',
      company: 'StartUp Hub',
      period: '2017 - 2018',
      description: 'Assisted in development of web applications, learned best practices, and contributed to team projects.',
      achievements: ['Shipped 5 projects', 'Learned React & Node.js', 'Fixed 100+ bugs'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="experience" className="relative py-20 lg:py-32 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A timeline of my professional journey and career milestones.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary transform md:-translate-x-1/2" />

          {/* Timeline items */}
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.role}
                className={`relative md:w-1/2 ${index % 2 === 0 ? 'md:ml-0' : 'md:ml-auto'}`}
                variants={itemVariants}
              >
                {/* Timeline dot */}
                <motion.div
                  className="absolute left-0 md:left-auto md:right-0 top-0 w-4 h-4 rounded-full bg-primary border-4 border-background transform md:translate-x-1/2 -translate-x-1/2"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Content card */}
                <motion.div
                  className="ml-8 md:ml-0 glass rounded-xl p-6"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-bold">{experience.role}</h3>
                      <p className="text-primary font-semibold">{experience.company}</p>
                    </div>
                    <span className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                      {experience.period}
                    </span>
                  </div>

                  <p className="text-muted-foreground mb-4">{experience.description}</p>

                  {/* Achievements */}
                  <ul className="space-y-2">
                    {experience.achievements.map((achievement) => (
                      <li key={achievement} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
