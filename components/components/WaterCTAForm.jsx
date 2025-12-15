"use client";
import React, { useState, useEffect, useRef } from 'react';

const WaterCTAForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    requirements: [],
    message: ''
  });
  const [countryCode, setCountryCode] = useState('+1');
  const canvasRef = useRef(null);
  const dropsRef = useRef([]);
  const cloudsRef = useRef([]);
  const splashesRef = useRef([]);
  const mouseRef = useRef({ x: 300, y: 100 });

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 600;

    // Raindrop class
    class Raindrop {
      constructor(x, y) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || -10;
        this.length = Math.random() * 20 + 10;
        this.speed = Math.random() * 3 + 5;
        this.opacity = Math.random() * 0.5 + 0.5;
        this.thickness = Math.random() * 2 + 1;
      }

      update() {
        this.y += this.speed;
        
        // Reset when reaching bottom
        if (this.y > canvas.height) {
          // Create splash effect
          splashesRef.current.push(new Splash(this.x, canvas.height));
          this.y = -10;
          this.x = Math.random() * canvas.width;
          this.length = Math.random() * 20 + 10;
          this.speed = Math.random() * 3 + 5;
        }
      }

      draw(ctx) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.lineWidth = this.thickness;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + this.length);
        ctx.stroke();
      }
    }

    // Cloud class
    class Cloud {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = Math.random() * 100 + 80;
        this.height = Math.random() * 30 + 20;
        this.opacity = Math.random() * 0.3 + 0.2;
        this.speed = Math.random() * 0.3 + 0.1;
        this.circles = [];
        
        // Create cloud shape with multiple circles
        for (let i = 0; i < 5; i++) {
          this.circles.push({
            x: (i / 4) * this.width,
            y: Math.random() * 10 - 5,
            radius: Math.random() * 20 + 15
          });
        }
      }

      update() {
        this.x += this.speed;
        
        // Reset when off screen
        if (this.x > canvas.width + this.width) {
          this.x = -this.width;
        }
      }

      draw(ctx) {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        
        this.circles.forEach(circle => {
          ctx.beginPath();
          ctx.arc(this.x + circle.x, this.y + circle.y, circle.radius, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }

    // Splash class
    class Splash {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.particles = [];
        this.life = 1;
        
        // Create splash particles
        for (let i = 0; i < 8; i++) {
          const angle = (Math.PI / 4) + (Math.PI / 2) * (i / 7);
          this.particles.push({
            x: 0,
            y: 0,
            vx: Math.cos(angle) * (Math.random() * 2 + 1),
            vy: Math.sin(angle) * (Math.random() * 2 + 1) - 3,
            size: Math.random() * 2 + 1
          });
        }
      }

      update() {
        this.life -= 0.02;
        this.particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.2; // Gravity
        });
      }

      draw(ctx) {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.life * 0.6})`;
        this.particles.forEach(p => {
          ctx.beginPath();
          ctx.arc(this.x + p.x, this.y + p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }

    // Initialize clouds
    for (let i = 0; i < 5; i++) {
      cloudsRef.current.push(new Cloud(
        Math.random() * canvas.width,
        Math.random() * 150 + 20
      ));
    }

    // Initialize raindrops
    for (let i = 0; i < 40; i++) {
      dropsRef.current.push(new Raindrop(
        Math.random() * canvas.width,
        Math.random() * canvas.height
      ));
    }

    // Mouse events
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const handleMouseDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Create big splash effect at cursor position
      for (let i = 0; i < 50; i++) {
        const splash = new Splash(x, y);
        // Amplify splash particles
        splash.particles.forEach(p => {
          const angle = Math.random() * Math.PI * 2;
          p.vx = Math.cos(angle) * (Math.random() * 6 + 3);
          p.vy = Math.sin(angle) * (Math.random() * 6 + 3) - 5;
          p.size = Math.random() * 3 + 2;
        });
        splashesRef.current.push(splash);
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mousedown', handleMouseDown);

    // Animation loop
    const animate = () => {
      // Clear with fade effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw and update clouds
      cloudsRef.current.forEach(cloud => {
        cloud.update();
        cloud.draw(ctx);
      });

      // Draw and update raindrops
      dropsRef.current.forEach(drop => {
        drop.update();
        drop.draw(ctx);
      });

      // Draw and update splashes
      splashesRef.current = splashesRef.current.filter(splash => {
        splash.update();
        splash.draw(ctx);
        return splash.life > 0;
      });

      // Add occasional new raindrops near mouse
      if (Math.random() < 0.1) {
        dropsRef.current.push(new Raindrop(
          mouseRef.current.x + (Math.random() - 0.5) * 200,
          -10
        ));
      }

      // Maintain raindrop count
      while (dropsRef.current.length < 40) {
        dropsRef.current.push(new Raindrop());
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleRequirement = (req) => {
    setFormData(prev => ({
      ...prev,
      requirements: prev.requirements.includes(req)
        ? prev.requirements.filter(r => r !== req)
        : [...prev.requirements, req]
    }));
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!');
  };

  const requirements = ['Website', 'Android', 'iOS', 'Frontend', 'Backend'];

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-8 h-full">
        
        {/* Form Section */}
        <div className="bg-black bg-opacity-40 backdrop-blur-sm rounded-3xl border border-gray-700 border-opacity-50 p-6 md:p-10 relative overflow-hidden h-full flex flex-col">
          {/* Floating text overlay */}
          <div className="absolute top-4 right-4 text-gray-700 text-5xl md:text-6xl font-bold opacity-20 select-none pointer-events-none">
            CONTACT
          </div>
          
          <h2 className="text-white text-2xl md:text-4xl font-bold mb-2 relative z-10">Connect with me</h2>
          
          <div className="space-y-5 mt-6 relative z-10">
            {/* Name Fields */}
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <label className="text-gray-400 text-xs mb-2 block">
                  First name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="First name"
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:border-blue-500 focus:outline-none transition"
                />
              </div>
              <div>
                <label className="text-gray-400 text-xs mb-2 block">Last name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Last name"
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:border-blue-500 focus:outline-none transition"
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <label className="text-gray-400 text-xs mb-2 block">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:border-blue-500 focus:outline-none transition"
                />
              </div>
              <div>
                <label className="text-gray-400 text-xs mb-2 block">Phone</label>
                <div className="flex gap-2">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="bg-gray-900 border border-gray-700 rounded-xl px-2 py-2.5 text-white text-sm focus:border-blue-500 focus:outline-none transition"
                  >
                    <option value="+1">🌍 +1</option>
                    <option value="+44">🌍 +44</option>
                    <option value="+91">🌍 +91</option>
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone"
                    className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:border-blue-500 focus:outline-none transition"
                  />
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div>
              <label className="text-gray-400 text-xs mb-2 block">Your Requirement</label>
              <div className="flex flex-wrap gap-2">
                {requirements.map((req) => (
                  <button
                    key={req}
                    onClick={() => toggleRequirement(req)}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                      formData.requirements.includes(req)
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-900 text-gray-400 border border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    {req}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="text-gray-400 text-xs mb-2 block">How can I help?</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Feel free to outline your ideas or needs..."
                rows="3"
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:border-blue-500 focus:outline-none transition resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full bg-white hover:bg-gray-100 text-black font-semibold py-3 rounded-full transition transform hover:scale-105"
            >
              Submit
            </button>
          </div>
        </div>

        {/* Rainfall Animation Section */}
        <div className="relative h-full">
          <div className="bg-black bg-opacity-40 backdrop-blur-sm rounded-3xl border border-gray-700 border-opacity-50 p-6 md:p-8 w-full h-full relative overflow-hidden flex flex-col">
            {/* Floating text overlay */}
            <div className="absolute -bottom-10 -right-10 text-gray-700 text-9xl font-bold opacity-20 select-none pointer-events-none">
              RAIN
            </div>
            
            <div className="flex-1 relative">
              <canvas 
                ref={canvasRef} 
              className="w-full relative z-10 cursor-pointer rounded-2xl"
              style={{ maxHeight: '600px', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)' }}
              />
            </div>
            
            <div className="text-center mt-4 relative z-10 space-y-1">
              <p className="text-gray-400 text-sm">
                Move your cursor to guide the rain
              </p>
              <p className="text-gray-500 text-xs">
                Click to create a rain burst 🌧️
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterCTAForm;