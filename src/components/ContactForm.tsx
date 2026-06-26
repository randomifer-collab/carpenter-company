import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';
import { PHONE_NUMBER, WHATSAPP_LINK } from '../data';
import { trackEvent } from '../lib/analytics';


interface ContactFormProps {
  prefilledMessage?: string;
  clearPrefilledMessage?: () => void;
}

export default function ContactForm({ prefilledMessage, clearPrefilledMessage }: ContactFormProps) {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    correo: '',
    ciudad: '',
    mensaje: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Sync pre-filled message from calculator
  useEffect(() => {
    if (prefilledMessage) {
      setFormData((prev) => ({
        ...prev,
        mensaje: prefilledMessage,
      }));
      
      // Auto scroll to contact form smoothly if prefilled
      const element = document.getElementById('contacto');
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  }, [prefilledMessage]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido';
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es requerido';
    if (!formData.correo.trim()) {
      newErrors.correo = 'El correo electrónico es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.correo)) {
      newErrors.correo = 'El formato del correo es inválido';
    }
    if (!formData.ciudad.trim()) newErrors.ciudad = 'La ciudad es requerida';
    if (!formData.mensaje.trim()) newErrors.mensaje = 'Por favor, ingrese un mensaje';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const submissionData = {
      ciudad: formData.ciudad,
      hasPrefilledMessage: !!prefilledMessage,
    };

    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Track the successful submission
      trackEvent('contact_form_submit', submissionData);

      if (clearPrefilledMessage) {
        clearPrefilledMessage();
      }
      setFormData({
        nombre: '',
        telefono: '',
        correo: '',
        ciudad: '',
        mensaje: '',
      });
    }, 1500);
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Company Quick-contact details Column */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#213B54] text-white p-8 md:p-10 rounded-[14px] relative overflow-hidden shadow-sm">
          <div className="absolute right-[-40px] top-[-40px] w-48 h-48 bg-[#6F9EB8]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-6">
            <span className="text-[10px] font-sans tracking-[0.25em] text-[#6F9EB8] uppercase font-bold">
              Canales Directos de Comunicación
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight font-sans">
              Diseñemos Juntos <br />Su Siguiente Espacio
            </h3>
            <div className="h-[2px] w-14 bg-[#538AEE]" />
            <p className="text-xs text-[#CACADE] leading-relaxed font-light font-sans max-w-sm">
              Visite nuestro showroom o solicite una consultoría técnica en su domicilio sin costo. Un proyectista especializado le presentará soluciones personalizadas con herrajes importados.
            </p>
          </div>

          <div className="my-10 space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-white/5 border border-white/10 rounded-[14px] text-[#6F9EB8] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[9px] tracking-widest text-white/40 uppercase font-mono mb-1">
                  Atención Telefónica
                </span>
                <a href={`tel:${PHONE_NUMBER.replace(/\./g, '')}`} className="text-base font-mono font-bold hover:text-[#538AEE] transition-colors">
                  {PHONE_NUMBER}
                </a>
                <span className="block text-[10px] text-white/50 mt-0.5 font-sans font-light">Lunes a Sábado, 8:00 AM - 6:00 PM</span>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-white/5 border border-white/10 rounded-[14px] text-[#6F9EB8] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[9px] tracking-widest text-white/40 uppercase font-mono mb-1">
                  Correo Electrónico
                </span>
                <a href="mailto:info@carpentercompany.com" className="text-base font-bold hover:text-[#538AEE] transition-colors font-sans">
                  info@carpentercompany.com
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-white/5 border border-white/10 rounded-[14px] text-[#6F9EB8] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[9px] tracking-widest text-white/40 uppercase font-mono mb-1">
                  Oficina Central
                </span>
                <span className="text-xs text-[#CACADE] font-sans leading-relaxed font-light">
                  Av. Winston Churchill, Torre Empresarial, Santo Domingo, República Dominicana
                </span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/55">
            <span>Showroom Certificado</span>
            <span>Est. 2016</span>
          </div>
        </div>

        {/* Input Form Column */}
        <div className="lg:col-span-7 bg-white p-6 md:p-10 shadow-sm border border-[#CACACB]/80 rounded-[14px]">
          <AnimatePresence mode="wait">
            {!submitSuccess ? (
              <motion.form 
                onSubmit={handleSubmit} 
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div>
                  <h4 className="text-lg font-extrabold tracking-tight text-[#000000] mb-1.5 font-sans">Solicitud de Presupuesto Formal</h4>
                  <p className="text-xs text-[#34344F]/70 font-sans font-light mb-6">Complete el siguiente formulario de cotización. Nuestro departamento de diseño le enviará una respuesta técnica detallada.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Nombre */}
                  <div className="relative">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#000000] mb-2 font-sans">Nombre Completo *</label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className={`w-full h-[56px] px-5 text-xs md:text-sm bg-white border rounded-[14px] focus:outline-none focus:border-[#538AEE] focus:ring-1 focus:ring-[#538AEE] transition-all font-sans text-[#34344F] ${
                        errors.nombre ? 'border-rose-500' : 'border-[#CACACB]'
                      }`}
                      placeholder="Ej. María Sánchez"
                    />
                    {errors.nombre && (
                      <span className="absolute bottom-[-18px] left-0 text-[9px] text-rose-500 flex items-center space-x-1 font-mono">
                        <AlertCircle className="w-3 h-3" /> <span>{errors.nombre}</span>
                      </span>
                    )}
                  </div>

                  {/* Teléfono */}
                  <div className="relative">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#000000] mb-2 font-sans">Teléfono de Contacto *</label>
                    <input
                      type="text"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className={`w-full h-[56px] px-5 text-xs md:text-sm bg-white border rounded-[14px] focus:outline-none focus:border-[#538AEE] focus:ring-1 focus:ring-[#538AEE] transition-all font-sans text-[#34344F] ${
                        errors.telefono ? 'border-rose-500' : 'border-[#CACACB]'
                      }`}
                      placeholder="Ej. 829.342.9551"
                    />
                    {errors.telefono && (
                      <span className="absolute bottom-[-18px] left-0 text-[9px] text-rose-500 flex items-center space-x-1 font-mono">
                        <AlertCircle className="w-3 h-3" /> <span>{errors.telefono}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {/* Correo */}
                  <div className="relative">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#000000] mb-2 font-sans">Correo Electrónico *</label>
                    <input
                      type="email"
                      name="correo"
                      value={formData.correo}
                      onChange={handleChange}
                      className={`w-full h-[56px] px-5 text-xs md:text-sm bg-white border rounded-[14px] focus:outline-none focus:border-[#538AEE] focus:ring-1 focus:ring-[#538AEE] transition-all font-sans text-[#34344F] ${
                        errors.correo ? 'border-rose-500' : 'border-[#CACACB]'
                      }`}
                      placeholder="Ej. maria@ejemplo.com"
                    />
                    {errors.correo && (
                      <span className="absolute bottom-[-18px] left-0 text-[9px] text-rose-500 flex items-center space-x-1 font-mono">
                        <AlertCircle className="w-3 h-3" /> <span>{errors.correo}</span>
                      </span>
                    )}
                  </div>

                  {/* Ciudad */}
                  <div className="relative">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#000000] mb-2 font-sans">Ciudad / Sector *</label>
                    <input
                      type="text"
                      name="ciudad"
                      value={formData.ciudad}
                      onChange={handleChange}
                      className={`w-full h-[56px] px-5 text-xs md:text-sm bg-white border rounded-[14px] focus:outline-none focus:border-[#538AEE] focus:ring-1 focus:ring-[#538AEE] transition-all font-sans text-[#34344F] ${
                        errors.ciudad ? 'border-rose-500' : 'border-[#CACACB]'
                      }`}
                      placeholder="Ej. Santo Domingo, Bella Vista"
                    />
                    {errors.ciudad && (
                      <span className="absolute bottom-[-18px] left-0 text-[9px] text-rose-500 flex items-center space-x-1 font-mono">
                        <AlertCircle className="w-3 h-3" /> <span>{errors.ciudad}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Mensaje */}
                <div className="relative pt-2">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#000000] mb-2 font-sans">Descripción del Proyecto *</label>
                  <textarea
                    name="mensaje"
                    rows={4}
                    value={formData.mensaje}
                    onChange={handleChange}
                    className={`w-full px-5 py-4 text-xs md:text-sm bg-white border rounded-[14px] focus:outline-none focus:border-[#538AEE] focus:ring-1 focus:ring-[#538AEE] transition-all resize-none font-sans text-[#34344F] ${
                      errors.mensaje ? 'border-rose-500' : 'border-[#CACACB]'
                    }`}
                    placeholder="Escriba las dimensiones aproximadas, el tipo de madera, el estilo (moderno, rústico, minimalista) y cualquier detalle de la remodelación..."
                  />
                  {errors.mensaje && (
                    <span className="absolute bottom-[-18px] left-0 text-[9px] text-rose-500 flex items-center space-x-1 font-mono">
                      <AlertCircle className="w-3 h-3" /> <span>{errors.mensaje}</span>
                    </span>
                  )}
                </div>

                <div className="pt-4">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-[56px] bg-[#538AEE] hover:bg-[#538AEE]/90 text-white font-bold text-xs tracking-widest uppercase rounded-[14px] flex items-center justify-center space-x-2.5 transition-all cursor-pointer shadow-sm"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{isSubmitting ? 'Procesando Envío...' : 'Enviar Solicitud'}</span>
                    <Send className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                className="py-12 px-4 text-center space-y-6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="inline-flex p-4 bg-[#6F9EB8]/15 text-[#538AEE] rounded-full">
                  <CheckCircle2 className="w-16 h-16 stroke-[1.5] animate-bounce" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-extrabold tracking-tight text-[#000000] font-sans">¡Mensaje Recibido Con Éxito!</h4>
                  <p className="text-xs font-mono text-[#538AEE] uppercase tracking-widest font-bold">Folio de solicitud: #CC-{Math.floor(Math.random() * 90000) + 10000}</p>
                  <p className="text-sm text-[#34344F] max-w-md mx-auto leading-relaxed pt-2 font-sans font-light">
                    Agradecemos su interés en Carpenter Company. Hemos enviado un acuse de recibo automático a su correo. Un proyectista sénior revisará sus especificaciones y le contactará en menos de **2 horas** por llamada o WhatsApp.
                  </p>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="border border-[#34344F] hover:border-[#538AEE] hover:text-[#538AEE] text-[#34344F] px-8 h-[56px] rounded-[14px] text-xs tracking-widest uppercase font-semibold cursor-pointer transition-all font-sans"
                  >
                    Enviar Otra Consulta
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
