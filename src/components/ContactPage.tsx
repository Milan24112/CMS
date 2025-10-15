import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, MessageCircle, Mail, MapPin, Clock, Send, CheckCircle, User, MessageSquare } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Send data to Make.com webhook
      const response = await fetch('https://hook.eu2.make.com/qfyv6r2xykhr76w5c91eiidrpsphspjg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          timestamp: new Date().toISOString(),
          source: 'website_contact_form'
        })
      });

      if (response.ok) {
        setIsSubmitted(true);
        // Reset form after 3 seconds
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
          });
        }, 3000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending form:', error);
      alert('Er is een fout opgetreden bij het verzenden van uw bericht. Probeer het opnieuw of bel ons direct.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Contact | Bel 06-53407268 | Klussenbedrijf Emil Broers</title>
        <meta name="description" content="✓ Gratis advies ✓ Vrijblijvende offerte ✓ Bel 06-53407268 ✓ Contactformulier | Klussenbedrijf Emil Broers | Hoorn en omgeving" />
        <link rel="canonical" href="https://klussenbedrijfemilbroers.nl/contact/" />
      </Helmet>

      {/* Hero Section with Quick Contact */}
      <div className="relative overflow-hidden border-b border-gray-100">
        {/* Background pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(255,70,0,0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(0,0,0,0.15) 0%, transparent 50%)
            `
          }}
        ></div>

        <div className="relative px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto">
            {/* Page Title */}
            <div className="text-center mb-12">
              <span className="text-sm font-semibold tracking-wider uppercase mb-4 block bg-gradient-to-r from-[#FF4600] to-[black] bg-clip-text text-transparent">
                CONTACT
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6" 
                  style={{ 
                    fontFamily: 'Playfair Display, Georgia, serif',
                    letterSpacing: '-0.02em'
                  }}>
                Neem contact met ons op
              </h1>
              <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto" 
                 style={{ fontFamily: 'sans-serif' }}>
                Heeft u een bouwproject, wilt u een offerte aanvragen of gewoon kennismaken?
                Wij staan voor u klaar en helpen u graag verder met al uw bouwwensen.
              </p>
            </div>

            {/* Quick Contact Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-16">
              {/* Call Button */}
              <a
                href="tel:0653407268"
                className="group flex items-center justify-center bg-gradient-to-r from-[#FF4600] to-[black] hover:from-[#E03D00] hover:to-[gray-800] text-white px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF4600]/40 hover:scale-105"
              >
                <Phone className="w-6 h-6 mr-3 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                <div className="text-left">
                  <div className="text-sm opacity-90">Bel direct</div>
                  <div className="font-bold text-lg">06 - 53 40 72 68</div>
                </div>
              </a>

              {/* Email Button */}
              <a
                href="mailto:emilbroers@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center bg-gradient-to-r from-[black] to-[#FF4600] hover:from-[gray-800] hover:to-[#E03D00] text-white px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF4600]/40 hover:scale-105"
              >
                <Mail className="w-6 h-6 mr-3 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                <div className="text-left">
                  <div className="text-sm opacity-90">E-mail</div>
                  <div className="font-bold text-lg">Direct mailen</div>
                </div>
              </a>
            </div>

            {/* Premium Divider */}
            <div className="flex items-center justify-center mb-16">
              <div className="flex items-center">
                <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent via-[#FF4600] to-[black]"></div>
                <div className="mx-4 w-2 h-2 bg-gradient-to-r from-[#FF4600] to-[black] rounded-full"></div>
                <div className="w-6 sm:w-12 h-px bg-gray-500"></div>
                
                <div className="mx-6 relative">
                  <div className="w-4 h-4 border border-gray-600 bg-gray-100 backdrop-blur-sm transform rotate-45"></div>
                  <div className="absolute -inset-1 border border-gray-400 transform rotate-45"></div>
                </div>
                
                <div className="w-6 sm:w-12 h-px bg-gray-500"></div>
                <div className="mx-4 w-2 h-2 bg-gradient-to-r from-[#FF4600] to-[black] rounded-full"></div>
                <div className="w-16 sm:w-24 h-px bg-gradient-to-l from-transparent via-[#FF4600] to-[black]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-white to-[#FF4600]/5 p-8 sm:p-10 lg:p-12 shadow-2xl border-t-4 border-[#FF4600] hover:shadow-[#FF4600]/20 transition-all duration-500 rounded-xl relative overflow-hidden">
              {/* Decorative element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FF4600]/20 to-[black]/20 transform rotate-45 translate-x-16 -translate-y-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#FF4600]/10 to-transparent transform -rotate-12 -translate-x-12 translate-y-12"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-8">
                  <div className="bg-[#FF4600]/10 p-3 rounded-xl mr-4">
                    <MessageSquare className="w-8 h-8 text-[#FF4600]" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-800"
                      style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    Stuur ons een bericht
                  </h2>
                </div>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-gray-800 mb-4" 
                        style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                      Bericht verzonden!
                    </h3>
                    <p className="text-gray-600">
                      Bedankt voor uw bericht. Wij nemen zo spoedig mogelijk contact met u op.
                    </p>
                  </div>
                ) : (
<form onSubmit={handleSubmit} className="space-y-6">
  {/* Name and Email Row */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <div>
      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
        Naam *
      </label>
      <div className="relative">
        <User className="absolute left-2 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:border-[#FF4600] focus:ring-2 focus:ring-[#FF4600]/20 transition-all duration-300 bg-gray-50 focus:bg-white hover:border-[#FF4600]/50"
          placeholder="Uw volledige naam"
        />
      </div>
    </div>

    <div>
      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
        E-mail *
      </label>
      <div className="relative">
        <Mail className="absolute left-2 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          required
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:border-[#FF4600] focus:ring-2 focus:ring-[#FF4600]/20 transition-all duration-300 bg-gray-50 focus:bg-white hover:border-[#FF4600]/50"
          placeholder="uw.email@example.com"
        />
      </div>
    </div>
  </div>

  {/* Phone and Subject Row */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <div>
      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
        Telefoon
      </label>
      <div className="relative">
        <Phone className="absolute left-2 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:border-[#FF4600] focus:ring-2 focus:ring-[#FF4600]/20 transition-all duration-300 bg-gray-50 focus:bg-white hover:border-[#FF4600]/50"
          placeholder="06 12345678"
        />
      </div>
    </div>

    <div>
      <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
        Onderwerp *
      </label>
      <select
        id="subject"
        name="subject"
        value={formData.subject}
        onChange={handleInputChange}
        required
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#FF4600] focus:ring-2 focus:ring-[#FF4600]/20 transition-all duration-300 bg-gray-50 focus:bg-white hover:border-[#FF4600]/50"
      >
        <option value="">Selecteer onderwerp</option>
        <option value="offerte">Offerte aanvragen</option>
        <option value="verbouwing">Complete verbouwing</option>
        <option value="installatie">Installatietechniek</option>
        <option value="isolatie">Isolatiewerkzaamheden</option>
        <option value="klein-onderhoud">Klein onderhoud</option>
        <option value="kozijnen">Kozijnen herstel</option>
        <option value="lekkage">Lekkage opsporen</option>
        <option value="schilderwerk">Schilderwerk</option>
        <option value="algemeen">Algemene vraag</option>
        <option value="anders">Anders</option>
      </select>
    </div>
  </div>

  {/* Message */}
  <div>
    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
      Bericht *
    </label>
    <textarea
      id="message"
      name="message"
      value={formData.message}
      onChange={handleInputChange}
      required
      rows={6}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#FF4600] focus:ring-2 focus:ring-[#FF4600]/20 transition-all duration-300 bg-gray-50 focus:bg-white hover:border-[#FF4600]/50 resize-none"
      placeholder="Beschrijf uw project of vraag zo gedetailleerd mogelijk..."
    />
  </div>

  {/* Submit Button */}
  <button
    type="submit"
    disabled={isSubmitting}
    className="w-full bg-gradient-to-r from-[#FF4600] to-[black] hover:from-[#E03D00] hover:to-[gray-800] disabled:from-gray-400 disabled:to-gray-400 text-white py-4 px-8 rounded-xl font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF4600]/50 hover:scale-105 disabled:transform-none disabled:shadow-none flex items-center justify-center group"
  >
    {isSubmitting ? (
      <>
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
        Verzenden...
      </>
    ) : (
      <>
        Bericht verzenden
        <Send className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
      </>
    )}
  </button>

  <p className="text-sm text-gray-600 text-center">
    * Verplichte velden. Wij behandelen uw gegevens vertrouwelijk.
  </p>
</form>
                )}
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Details Card */}
              <div className="bg-gradient-to-br from-[#FF4600]/5 to-white p-8 sm:p-10 shadow-xl hover:shadow-2xl hover:shadow-[#FF4600]/20 border-l-4 border-[#FF4600] rounded-xl transition-all duration-500">
                <h3 className="text-2xl font-bold text-gray-800 mb-8"
                    style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  Contactgegevens
                </h3>
                
                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-start group">
                    <div className="bg-gradient-to-br from-[#FF4600]/20 to-[black]/20 p-3 rounded-xl mr-4 group-hover:shadow-lg group-hover:bg-[#FF4600] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Phone className="w-6 h-6 text-[#FF4600] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Telefoon</h4>
                      <a href="tel:0653407268" className="text-gray-600 hover:text-[black] transition-colors duration-300 block">
                        06 - 53 40 72 68
                      </a>
                      <p className="text-sm text-gray-500 mt-1">Contactpersoon: Emil Broers</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start group">
                    <div className="bg-gradient-to-br from-[#FF4600]/20 to-[black]/20 p-3 rounded-xl mr-4 group-hover:shadow-lg group-hover:bg-[#FF4600] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Mail className="w-6 h-6 text-[#FF4600] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">E-mail</h4>
                      <a href="mailto:emilbroers@gmail.com" className="text-gray-600 hover:text-[black] transition-colors duration-300 break-all">
                        emilbroers@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Bezoekadres */}
                  <div className="flex items-start group">
                    <div className="bg-gradient-to-br from-[#FF4600]/20 to-[black]/20 p-3 rounded-xl mr-4 group-hover:shadow-lg group-hover:bg-[#FF4600] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <MapPin className="w-6 h-6 text-[#FF4600] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Adres</h4>
                      <p className="text-gray-600">
                        De Wieken 8<br />
                        1622 GK Hoorn<br />
                        Nederland
                      </p>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-start group">
                    <div className="bg-gradient-to-br from-[#FF4600]/20 to-[black]/20 p-3 rounded-xl mr-4 group-hover:shadow-lg group-hover:bg-[#FF4600] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Clock className="w-6 h-6 text-[#FF4600] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Openingstijden</h4>
                      <div className="text-gray-600 space-y-1">
                        <p>Maandag - Vrijdag: 08:00 - 18:00</p>
                        <p>Weekend: Op afspraak</p>
                      </div>
                    </div>
                  </div>

                  {/* Bedrijfsgegevens */}
                  <div className="pt-6 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-800 mb-3">Bedrijfsgegevens</h4>
                    <div className="text-gray-600 space-y-1 text-sm">
                      <p><span className="font-medium">Bedrijfsnaam:</span> Klussenbedrijf Emil Broers</p>
                      <p><span className="font-medium">KvK:</span> 51249103</p>
                      <p><span className="font-medium">Bankrek.nr.:</span> NL59 RABO 0158 486 420</p>
                      <p><span className="font-medium">Btw.nr.:</span> NL002100274B94</p>
                    </div>
                  </div>
                </div>
              </div>

{/* Why Choose Us Card */}
<div className="bg-gradient-to-br from-[#FF4600] via-[#E03D00] to-[black] text-white p-8 sm:p-10 shadow-xl hover:shadow-2xl hover:shadow-[#FF4600]/40 rounded-xl transition-all duration-500 relative overflow-hidden">
  <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
  <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
  <div className="relative z-10">
  <h3 className="text-2xl font-bold mb-6"
      style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
    Waarom Klussenbedrijf Emil Broers?
  </h3>

  <div className="space-y-4">
    {[
      "Persoonlijk contact met Emil",
      "Oplossingsgericht werken",
      "Oog voor detail en creativiteit",
      "Complete verbouwingen en kleine klussen",
      "Transparantie en duidelijkheid",
      "Maatwerk in elke opdracht",
      "Sinds 2010 actief in Hoorn en omgeving"
    ].map((item, index) => (
      <div key={index} className="flex items-center group/item hover:translate-x-2 transition-transform duration-300">
        <div className="bg-white/10 p-1.5 rounded-lg mr-3 group-hover/item:bg-white/20 group-hover/item:scale-110 transition-all duration-300">
          <CheckCircle className="w-5 h-5 text-white group-hover/item:scale-110 transition-transform" />
        </div>
        <span className="text-white/90 group-hover/item:text-white transition-colors">{item}</span>
      </div>
    ))}
  </div>

  <div className="mt-8 pt-6 border-t border-white/20">
    <p className="text-white/80 text-sm leading-relaxed">
       <strong className="text-white">Klussenbedrijf Emil Broers</strong> - Uw betrouwbare kluspartner voor
       complete verbouwingen, installatietechniek en onderhoud in Hoorn en omgeving.
    </p>
  </div>
  </div>
</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;