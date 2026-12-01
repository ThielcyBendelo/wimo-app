import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe } from "react-icons/fa";

function GoogleMapsSection() {
  return (
    <section className="py-24 px-6 bg-slate-950 border-t border-white/5" id="localisation">
      <div className="max-w-6xl mx-auto">
        
        {/* Titre de Section */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-indigo-500 font-mono text-sm tracking-[0.4em] uppercase mb-4">
            Presence // Kinshasa
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
            Où nous <span className="text-slate-500 italic">rencontrer ?</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* CARTE : Style "MacBook" Pro */}
          <div className="lg:col-span-7 group">
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]">
              {/* Barre de contrôle simulée style OS */}
              <div className="absolute top-0 left-0 right-0 h-10 bg-slate-900 flex items-center px-6 gap-2 z-10 border-b border-white/5">
                <div className="w-3 h-3 bg-red-500/20 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500/20 rounded-full" />
                <div className="w-3 h-3 bg-green-500/20 rounded-full" />
                <span className="ml-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest">location_map.api</span>
              </div>
              
              <iframe
                title="Google Maps localisation"
                src="https://www.google.com/maps?q=Avenue+Kimwenza+A%2FA25,+Kinshasa,+DR+Congo&output=embed"
                width="100%"
                height="450"
                style={{ border: 0, filter: "grayscale(0.8) contrast(1.2) invert(0.9)" }} // Effet carte sombre pro
                className="pt-10"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* DÉTAILS DE CONTACT : Cartes tactiles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/5 p-8 rounded-[2rem] hover:border-indigo-500/30 transition-all">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-indigo-600/10 rounded-2xl text-indigo-500">
                  <FaMapMarkerAlt size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Siège Social</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Avenue Kimwenza A/A25,<br />
                    Kinshasa, RD Congo.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/5 p-8 rounded-[2rem] hover:border-violet-500/30 transition-all">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-violet-600/10 rounded-2xl text-violet-500">
                  <FaPhoneAlt size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Contact Direct</h4>
                  <p className="text-slate-400 text-sm">+243 814 176 800</p>
                  <p className="text-slate-400 text-sm">ingebalouiscar@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-8 rounded-[2rem] shadow-xl shadow-indigo-600/20 group cursor-pointer overflow-hidden relative">
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <h4 className="text-white font-bold text-lg italic">Muamokel Agency</h4>
                  <p className="text-indigo-100 text-sm">Prêt pour un Workshop ?</p>
                </div>
                <FaGlobe className="text-white/20 text-5xl group-hover:rotate-12 transition-transform duration-500" />
              </div>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default GoogleMapsSection;
