"use client";
import React from 'react';

const Footer = () => {
  const navigationLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Blog', href: '#blog' }
  ];

  const serviceLinks = [
    { name: 'Web Development', href: '#web' },
    { name: 'Mobile Apps', href: '#mobile' },
    { name: 'UI/UX Design', href: '#design' },
    { name: 'E-commerce Solutions', href: '#ecommerce' },
    { name: 'Cloud Services', href: '#cloud' }
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: 'in', href: '#linkedin' },
    { name: 'Instagram', icon: 'ig', href: '#instagram' },
    { name: 'Facebook', icon: 'f', href: '#facebook' },
    { name: 'Twitter', icon: 'x', href: '#twitter' }
  ];

  return (
    <div className="bg-black">
      {/* Footer */}
      <footer className="bg-gradient-to-b from-transparent via-black/80 to-black border-t border-white/5 px-10 pt-16 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Footer Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand Column */}
            <div className="flex flex-col gap-5">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-3xl text-white font-medium">
                A
              </div>
              <p className="text-slate-400 leading-relaxed">
                Creating exceptional digital experiences for clients worldwide. Transforming ideas into reality.
              </p>
            </div>

            {/* Navigation Column */}
            <div>
              <h3 className="text-white text-lg font-medium mb-5">Navigation</h3>
              <ul className="space-y-3">
                {navigationLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div>
              <h3 className="text-white text-lg font-medium mb-5">Services</h3>
              <ul className="space-y-3">
                {serviceLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h3 className="text-white text-lg font-medium mb-5">Contact</h3>
              <div className="space-y-4">
                <a
                  href="mailto:r.abhishek1127@gmail.com"
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors duration-300"
                >
                  <span className="opacity-70">✉</span>
                  r.abhishek1127@gmail.com
                </a>
                <a
                  href="tel:+919310138079"
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors duration-300"
                >
                  <span className="opacity-70">📞</span>
                  +91 93101 38079
                </a>
                <a
                  href="https://client.com"
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors duration-300"
                >
                  <span className="opacity-70">🌐</span>
                  www.client.com
                </a>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 mt-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-slate-400 hover:bg-white/10 hover:text-white hover:-translate-y-1 transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
            © 2025 Client. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;