import { leetcode, profile } from "../data/profile";
import {
  ArrowLeft,
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  CodeXml,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const GetInTouchPage = () => {
  const navigate = useNavigate();

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: "Email",
      value: profile.email,
      link: "mailto:" + profile.email,
    },
    {
      icon: <Phone size={24} />,
      title: "Phone",
      value: "+91 6307980930",
      link: "tel:+916307980930",
    },
    {
      icon: <MapPin size={24} />,
      title: "Location",
      value: profile.location,
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: <Github size={20} />,
      name: "GitHub",
      url: profile.github,
    },
    {
      icon: <Linkedin size={20} />,
      name: "LinkedIn",
      url: profile.linkedin,
    },
    {
      icon: <CodeXml size={20} />,
      name: "LeetCode",
      url: leetcode,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-black text-white font-space flex justify-center bg-[repeating-linear-gradient(45deg,_#1b1a1a_0px,_#141414_2px,_#000_2px,_#000_8px)] bg-repeat bg-fixed">
      <div className="w-full max-w-7xl border-l border-r border-white/20 min-h-screen flex flex-col bg-black">
        {/* Header */}
        <header className="px-6 md:px-20 py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/20 bg-black/50 backdrop-blur-sm top-0 z-30">
          <div className="flex flex-col gap-2 md:gap-5">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-6xl lg:text-8xl font-bold"
            >
              Get In Touch
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base md:text-xl text-white/50 font-light"
            >
              Let's create something amazing together.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate(-1)}
            className="flex justify-center items-center gap-3 border-2 border-white/50 px-4 py-2 rounded-xl hover:bg-white hover:text-black transition-all duration-300 cursor-pointer group"
          >
            <ArrowLeft
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span>Back</span>
          </motion.div>
        </header>

        <main className="flex-1 px-6 md:px-20 py-10 md:py-16">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_minmax(28rem,1fr)] gap-10 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8 min-w-0"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                  Let's Talk
                </h2>
                <p className="text-white/70 text-base md:text-lg leading-relaxed">
                  Have a project in mind or just want to chat? Feel free to
                  reach out. I'm always open to discussing new projects,
                  creative ideas, or opportunities to be part of your vision.
                </p>
              </div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-xl font-semibold mb-4">Connect With Me</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 flex items-center justify-center rounded-lg border border-white/10 bg-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-white/30 hover:scale-110 transition-all duration-300"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="group"
                >
                  {item.link ? (
                    <a
                      href={item.link}
                      className="flex items-center gap-4 p-4 rounded-lg border border-white/10 bg-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-white/30 transition-all duration-300"
                    >
                      <div className="text-[#b2b2d8] group-hover:scale-110 transition-transform">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-sm text-white/50">{item.title}</p>
                        <p className="text-base md:text-lg font-medium [overflow-wrap:anywhere]">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4 rounded-lg border border-white/10 bg-[#0a0a0a]">
                      <div className="text-[#b2b2d8]">{item.icon}</div>
                      <div>
                        <p className="text-sm text-white/50">{item.title}</p>
                        <p className="text-base md:text-lg font-medium [overflow-wrap:anywhere]">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default GetInTouchPage;
