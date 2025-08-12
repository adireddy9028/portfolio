import React, { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Menu, X, Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Database, TrendingUp, BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import emailjs from '@emailjs/browser';


const DataAnalystPortfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mountRef = useRef(null);
  const formRef = useRef(null);
  const [formStatus, setFormStatus] = useState({
    sending: false,
    success: false,
    message: ''
  });

  // Initialize EmailJS with your public key
  useEffect(() => {
    emailjs.init("VqysVXHxmpaPVN_AP"); // Public Key from EmailJS
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setFormStatus({
      sending: true,
      success: false,
      message: ''
    });

    try {
      await emailjs.sendForm(
        'service_nmxvbvh', // Your EmailJS service ID
        'template_pld6nyf', // Your EmailJS template ID
        formRef.current,
        'VqysVXHxmpaPVN_AP' // Public Key again
      );

      setFormStatus({
        sending: false,
        success: true,
        message: 'Thank you! Your message has been sent successfully.'
      });

      // Reset form
      formRef.current.reset();

      // Clear success message after 5 seconds
      setTimeout(() => {
        setFormStatus(prev => ({ ...prev, message: '' }));
      }, 5000);

    } catch (error) {
      console.error('Email send failed:', error);
      setFormStatus({
        sending: false,
        success: false,
        message: 'Sorry, there was an error sending your message. Please try again.'
      });
    }
  };

  // Sample data for charts
  const salesData = [
    { month: 'Jan', sales: 4000, profit: 2400 },
    { month: 'Feb', sales: 3000, profit: 1398 },
    { month: 'Mar', sales: 5000, profit: 3800 },
    { month: 'Apr', sales: 2780, profit: 3908 },
    { month: 'May', sales: 1890, profit: 4800 },
    { month: 'Jun', sales: 2390, profit: 3800 }
  ];

  const marketShareData = [
    { name: 'Product A', value: 400, color: '#0088FE' },
    { name: 'Product B', value: 300, color: '#00C49F' },
    { name: 'Product C', value: 300, color: '#FFBB28' },
    { name: 'Product D', value: 200, color: '#FF8042' }
  ];

  const performanceData = [
    { metric: 'Accuracy', value: 95 },
    { metric: 'Efficiency', value: 88 },
    { metric: 'Speed', value: 92 },
    { metric: 'Quality', value: 97 }
  ];

  // Three.js animated background
  useEffect(() => {
    if (!mountRef.current) return;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ 
        canvas: document.createElement('canvas'),
        alpha: true, 
        antialias: false,
        powerPreference: "default",
        failIfMajorPerformanceCaveat: true
      });
      
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);
      mountRef.current.appendChild(renderer.domElement);

    // Create floating particles using Points for better performance
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 30;
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 20;
      positions[i + 1] = (Math.random() - 0.5) * 20;
      positions[i + 2] = (Math.random() - 0.5) * 20;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x4f46e5,
      size: 0.1,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true
    });
    
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);      camera.position.z = 10;

    const animate = () => {
      requestAnimationFrame(animate);
      
      const positions = particles.geometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(Date.now() * 0.001 + i) * 0.001;
      }
      particles.geometry.attributes.position.needsUpdate = true;
      particles.rotation.x += 0.0005;
      particles.rotation.y += 0.0005;

      renderer.render(scene, camera);
    };      animate();

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', handleResize);

      return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      scene.remove(particles);
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
    } catch (error) {
      console.warn("Error initializing WebGL:", error);
      // The background will fallback to the gradient defined in the CSS
      return;
    }
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-x-hidden">
      {/* Three.js Background */}
      <div ref={mountRef} className="fixed inset-0 z-0" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Aditya Reddy
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Download Resume
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block px-3 py-2 text-base font-medium hover:text-blue-400 transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                className="block px-3 py-2 text-base font-medium bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-full text-center mt-2"
              >
                Download Resume
              </a>
            </div>
          </div>
        )}
      </nav>

     {/* Hero Section */}
<section className="relative z-10 min-h-screen flex items-center justify-center px-4">
  <div className="text-center max-w-6xl mx-auto">
    <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
      <div className="text-center md:text-left md:w-1/2">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
          Aditya Malkalpatte
          <br />
          Data Analyst
        </h1>
      </div>
      <div className="md:w-1/2 flex justify-center">
        <div className="relative w-64 h-64 md:w-80 md:h-80">
          <img
            src="/profile-photo.jpg"
            alt="Aditya Malkalpatte"
            className="rounded-full shadow-2xl object-cover w-full h-full border-4 border-purple-500"
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-pulse"></div>
        </div>
      </div>
    </div>
    
    <p className="text-xl md:text-2xl mb-8 text-gray-300">
      Transforming Data into Actionable Insights
    </p>
    <p className="text-lg mb-12 text-gray-400 max-w-2xl mx-auto">
      Passionate about discovering patterns, creating visualizations, and driving business decisions through data-driven analysis.
    </p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <button
        onClick={() => scrollToSection('projects')}
        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
      >
        View My Work
      </button>
      <button
        onClick={() => scrollToSection('contact')}
        className="border border-white/30 hover:border-white/60 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
      >
        Get In Touch
      </button>
    </div>
  </div>
</section>

      {/* About Section */}
      <section id="about" className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-300 mb-6">
                I'm a passionate and motivated data analyst with a strong foundation in transforming raw data into meaningful insights. I specialize in statistical analysis, data visualization, and building predictive models using tools like Excel, SQL, Python, and Power BI.
              </p>
              <p className="text-lg text-gray-300 mb-8">
                Though I'm at the beginning of my professional journey, I've worked on academic and personal projects across domains like finance, healthcare, and e-commerce. These experiences have equipped me to support data-driven decision-making and deliver actionable insights.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div className="text-2xl font-bold text-blue-400">5+</div>
                  <div className="text-gray-400">Projects Completed</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div className="text-2xl font-bold text-purple-400">95%</div>
                  <div className="text-gray-400">Expertise in tools</div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Performance Metrics</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="metric" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(0,0,0,0.8)', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }} 
                  />
                  <Bar dataKey="value" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Database, title: 'Data Management', skills: ['SQL', 'PostgreSQL', 'ETL Processes'] },
              { icon: TrendingUp, title: 'Analysis', skills: ['Python', 'R', 'Statistical Modeling', 'Machine Learning'] },
              { icon: BarChart3, title: 'Visualization', skills: ['Tableau', 'Power BI', 'Excel', 'Matplotlib'] },
              { icon: PieChartIcon, title: 'Business Intelligence', skills: ['KPI Development', 'Dashboard Design', 'Reporting', 'Forecasting'] }
            ].map((category, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105">
                <category.icon className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold mb-4 text-white">{category.title}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-gray-300 text-sm">{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Sales Analytics Dashboard',
                description: 'Interactive dashboard showcasing sales performance metrics, trends, and revenue forecasting.',
                tools: ['Python', 'Pandas', 'Plotly'],
                color: 'blue',
                live: 'https://example.com/sales',
                github: 'https://github.com/example/sales'
              },
              {
                title: 'Customer Segmentation',
                description: 'Machine learning model for customer clustering and behavior analysis.',
                tools: ['Scikit-learn', 'Python', 'Seaborn'],
                color: 'purple',
                live: 'https://example.com/customers',
                github: 'https://github.com/example/customers'
              },
              {
                title: 'Market Share Analysis',
                description: 'Comprehensive analysis of market positioning and competitive landscape.',
                tools: ['R', 'ggplot2', 'Tableau'],
                color: 'pink',
                live: 'https://example.com/market',
                github: 'https://github.com/example/market'
              },
              {
                title: 'Predictive Analytics',
                description: 'Time series forecasting for inventory optimization and demand planning.',
                tools: ['Prophet', 'Python', 'Statsmodels'],
                color: 'blue',
                live: 'https://example.com/predict',
                github: 'https://github.com/example/predict'
              },
              {
                title: 'A/B Testing Framework',
                description: 'Statistical testing platform for product feature validation.',
                tools: ['Python', 'SciPy', 'Pandas'],
                color: 'purple',
                live: 'https://example.com/ab-testing',
                github: 'https://github.com/example/ab-testing'
              },
              {
                title: 'ETL Pipeline',
                description: 'Automated data pipeline for processing and analyzing business metrics.',
                tools: ['SQL', 'Airflow', 'dbt'],
                color: 'pink',
                live: 'https://example.com/etl',
                github: 'https://github.com/example/etl'
              }
            ].map((project, index) => (
              <div 
                key={index}
                className={`group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 
                  transform transition-all duration-500 hover:-translate-y-2
                  hover:shadow-2xl relative overflow-hidden aspect-square flex flex-col justify-between
                  ${project.color === 'blue' ? 'hover:border-blue-400/50 hover:shadow-blue-500/20' :
                    project.color === 'purple' ? 'hover:border-purple-400/50 hover:shadow-purple-500/20' :
                    'hover:border-pink-400/50 hover:shadow-pink-500/20'}`}
              >
                {/* Animated Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500
                  ${project.color === 'blue' ? 'from-blue-500/10 to-purple-500/10' :
                    project.color === 'purple' ? 'from-purple-500/10 to-pink-500/10' :
                    'from-pink-500/10 to-blue-500/10'}`} />
                
                {/* Content */}
                <div className="relative z-10">
                  <h3 className={`text-xl font-bold mb-3 
                    ${project.color === 'blue' ? 'text-blue-400' :
                      project.color === 'purple' ? 'text-purple-400' :
                      'text-pink-400'}
                    transform transition-transform duration-500 group-hover:scale-105`}>
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4 text-sm line-clamp-3 group-hover:text-gray-200 transition-colors duration-300">
                    {project.description}
                  </p>
                </div>

                {/* Tools & Links */}
                <div className="relative z-10">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tools.map((tool, i) => (
                      <span 
                        key={i} 
                        className={`px-2 py-1 text-xs rounded-full
                          ${project.color === 'blue' ? 'bg-blue-400/20 text-blue-400' :
                            project.color === 'purple' ? 'bg-purple-400/20 text-purple-400' :
                            'bg-pink-400/20 text-pink-400'}
                          transform transition-all duration-500 hover:scale-110`}
                        style={{transitionDelay: `${i * 50}ms`}}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 rounded-full bg-white/5 hover:bg-white/10 
                        transform transition-all duration-300 hover:scale-110
                        ${project.color === 'blue' ? 'hover:text-blue-400' :
                          project.color === 'purple' ? 'hover:text-purple-400' :
                          'hover:text-pink-400'}`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a 
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 rounded-full bg-white/5 hover:bg-white/10
                        transform transition-all duration-300 hover:scale-110 hover:rotate-12
                        ${project.color === 'blue' ? 'hover:text-blue-400' :
                          project.color === 'purple' ? 'hover:text-purple-400' :
                          'hover:text-pink-400'}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-xl text-gray-300 mb-12 text-center">
            Ready to turn your data into insights? Let's discuss how I can help your business grow.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <Mail className="w-8 h-8 text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-center">Email</h3>
              <p className="text-gray-300 text-center">adityamalkalpatte@gmail.com</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <Phone className="w-8 h-8 text-purple-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-center">Phone</h3>
              <p className="text-gray-300 text-center">+91 9028800883</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <MapPin className="w-8 h-8 text-pink-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-center">Location</h3>
              <p className="text-gray-300 text-center">Pune, India</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10">
            <h3 className="text-2xl font-semibold mb-6 text-center text-blue-400">Get In Touch</h3>
            {formStatus.message && (
              <div className={`mb-6 p-4 rounded-lg text-center ${
                formStatus.success ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {formStatus.message}
              </div>
            )}
            <form className="space-y-6" ref={formRef} onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    name="user_name"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    name="user_email"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400"
                    placeholder="Your Email"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400"
                  placeholder="Subject"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  name="message"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400 h-32"
                  placeholder="Your Message"
                ></textarea>
              </div>
              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={formStatus.sending}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 
                    px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                    flex items-center gap-2"
                >
                  {formStatus.sending ? (
                    <>
                      <span className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </div>
            </form>
          </div>

          <div className="flex justify-center space-x-6">
            <a href="https://github.com/adireddy9028" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300 transform hover:scale-110">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/aditya-malkalpatte-271551343" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300 transform hover:scale-110">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:adityamalkalpatte@gmail.com" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300 transform hover:scale-110">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 Aditya Reddy Portfolio. Built with React.js & Three.js
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DataAnalystPortfolio;