import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '../data';
import { Linkedin, Instagram, Award, Briefcase, Calendar } from 'lucide-react';

export default function Team() {
  return (
    <section id="equipo" className="py-24 bg-white border-t border-[#CACACB]/20 relative overflow-hidden font-sans">
      {/* Background Decorative Accent */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#CACADE]/10 rounded-full blur-3xl opacity-60 -z-10" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-[#CACADE]/10 rounded-full blur-3xl opacity-40 -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header in Clean Minimalism style */}
        <div className="text-center mb-16 md:mb-20 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-2"
          >
            <div className="h-[1px] w-12 bg-[#213B54]/20" />
            <span className="text-[12px] font-bold tracking-[0.3em] uppercase text-[#6F9EB8] font-sans">Nuestro Capital Humano</span>
            <div className="h-[1px] w-12 bg-[#213B54]/20" />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#213B54] font-sans"
          >
            Maestría Humana y Precisión en Cada Detalle
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#34344F]/80 max-w-2xl mx-auto font-light leading-relaxed text-sm md:text-base font-sans"
          >
            Conozca a las mentes creativas y manos expertas que transforman materiales premium en piezas arquitectónicas que perduran de por vida.
          </motion.p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col bg-white border border-[#CACACB]/40 p-5 rounded-[14px] transition-all duration-300 hover:shadow-lg hover:border-[#6F9EB8]/60"
            >
              {/* Profile Image Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-50 mb-6 rounded-[14px]">
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Floating Overlay Badge for Experience */}
                <div className="absolute bottom-4 left-4 bg-[#213B54]/90 text-white text-[10px] font-bold tracking-widest uppercase px-3.5 py-2.5 backdrop-blur-sm rounded-[14px] border border-white/10 shadow-md transition-transform duration-500 group-hover:translate-y-[-2px]">
                  <span className="flex items-center gap-1.5 font-sans">
                    <Calendar className="w-3.5 h-3.5 text-[#6F9EB8]" />
                    {member.experience}
                  </span>
                </div>
              </div>

              {/* Text & Meta Information */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6F9EB8] font-sans">
                      {member.specialty}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#213B54] tracking-tight group-hover:text-[#538AEE] transition-colors font-sans">
                    {member.name}
                  </h3>
                  
                  <p className="text-xs font-semibold tracking-wide uppercase text-[#34344F]/70 mt-1 mb-4 font-sans">
                    {member.role}
                  </p>

                  <p className="text-[#34344F]/80 text-sm font-light leading-relaxed mb-6 font-sans">
                    {member.bio}
                  </p>
                </div>

                {/* Socials & Certifications footer inside the card */}
                <div className="pt-4 border-t border-[#CACACB]/20 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#34344F]/70 text-xs font-sans">
                    <Briefcase className="w-3.5 h-3.5 text-[#6F9EB8]" />
                    <span className="font-semibold">100% Calificado</span>
                  </div>

                  <div className="flex items-center gap-3">
                    {member.socials?.linkedin && (
                      <a 
                        href={member.socials.linkedin} 
                        className="text-[#34344F]/50 hover:text-[#538AEE] transition-colors p-1"
                        aria-label={`${member.name} Linkedin`}
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {member.socials?.instagram && (
                      <a 
                        href={member.socials.instagram} 
                        className="text-[#34344F]/50 hover:text-[#538AEE] transition-colors p-1"
                        aria-label={`${member.name} Instagram`}
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Interactive Call to Action - Team Dedication Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-[#CACADE]/10 border border-[#CACACB]/40 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 rounded-[14px]"
        >
          <div className="flex items-start gap-4">
            <div className="p-3.5 bg-white border border-[#CACACB]/30 rounded-[14px] shadow-sm shrink-0 flex items-center justify-center">
              <Award className="w-6 h-6 text-[#538AEE]" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#213B54] tracking-tight font-sans">Compromiso y Garantía Humana</h4>
              <p className="text-[#34344F]/80 font-light text-sm mt-1 max-w-xl font-sans leading-relaxed">
                Nuestro equipo no es subcontratado. Son ebanistas e ingenieros internos de planta, altamente capacitados en el manejo de tecnología de punta y con seguro de cobertura total para su tranquilidad en obra.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
            <a 
              href="#contacto"
              className="w-full md:w-auto h-[56px] px-8 bg-[#6F9EB8] hover:bg-[#6F9EB8]/90 text-white text-[11px] font-bold tracking-widest uppercase transition-all duration-300 rounded-[14px] flex items-center justify-center hover:-translate-y-0.5 shadow-md text-center font-sans"
            >
              Hablar con un Experto
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
