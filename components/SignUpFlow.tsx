import React, { useState } from 'react';
import { Check, ArrowRight, MapPin, X, Plus, Crown, QrCode } from 'lucide-react';
import { UserProfile, SignUpStep, INTEREST_OPTIONS } from '../types';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { BioGenerator } from './BioGenerator';
import { FAQ } from './FAQ';

const VOYAGES = [
  {
    id: 'thailand',
    title: 'Thailand',
    location: 'Phuket / Bangkok',
    date: 'Nov 2025',
    // High-quality luxury resort/pool placeholder
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
    description: 'A journey through the spiritual and the sensory. From the bustling streets of Bangkok to the serene sanctuaries of Phuket.',
    itinerary: [
      { day: 'Day 1-3', activity: 'Bangkok Urban Immersion & Rooftop Networking' },
      { day: 'Day 4', activity: 'Private Charter to Phuket Sanctuary' },
      { day: 'Day 5-7', activity: 'Muay Thai Training & Andaman Yacht Expedition' }
    ],
    inclusions: ['5-Star Private Villas', 'Personal Chef', 'Daily Training']
  },
  {
    id: 'spain',
    title: 'Spain',
    location: 'Ibiza / Barcelona',
    date: 'Jul 2025',
    // High-quality mediterranean coast placeholder
    image: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?q=80&w=2070&auto=format&fit=crop',
    description: 'The perfect balance of hedonism and wellness. Sunset sessions in Ibiza followed by architectural inspiration in Barcelona.',
    itinerary: [
      { day: 'Day 1-3', activity: 'Private Villa Retreat in Ibiza Hills' },
      { day: 'Day 4', activity: 'Superyacht Transfer to Formentera' },
      { day: 'Day 5-7', activity: 'Gaudí Architecture Tour & Michelin Dining' }
    ],
    inclusions: ['Luxury Villa Access', 'VIP Club Entry', 'Private Transport']
  }
];

const Marquee = () => (
  <div className="w-full overflow-hidden border-y border-gray-900 py-6 bg-black">
    <div className="whitespace-nowrap animate-marquee flex gap-12 text-gray-500 font-bold text-xs uppercase tracking-[0.3em]">
      <span>Elite Network</span>
      <span>•</span>
      <span>Peak Physique</span>
      <span>•</span>
      <span>Global Brotherhood</span>
      <span>•</span>
      <span>High Caliber</span>
      <span>•</span>
      <span>Est. 2025</span>
      <span>•</span>
      <span>Elite Network</span>
      <span>•</span>
      <span>Peak Physique</span>
      <span>•</span>
      <span>Global Brotherhood</span>
      <span>•</span>
      <span>High Caliber</span>
      <span>•</span>
      <span>Est. 2025</span>
      <span>•</span>
       <span>Elite Network</span>
      <span>•</span>
      <span>Peak Physique</span>
      <span>•</span>
      <span>Global Brotherhood</span>
      <span>•</span>
      <span>High Caliber</span>
      <span>•</span>
      <span>Est. 2025</span>
      <span>•</span>
    </div>
  </div>
);

export const SignUpFlow: React.FC = () => {
  const [step, setStep] = useState<SignUpStep>(SignUpStep.WELCOME);
  const [expandedVoyage, setExpandedVoyage] = useState<string | null>(null);
  const [data, setData] = useState<UserProfile>({
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    city: '',
    interests: [],
    bio: ''
  });

  const updateData = (fields: Partial<UserProfile>) => {
    setData(prev => ({ ...prev, ...fields }));
  };

  const nextStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(prev => prev + 1);
  };
  
  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(prev => prev - 1);
  };

  const toggleInterest = (interest: string) => {
    const current = data.interests;
    if (current.includes(interest)) {
      updateData({ interests: current.filter(i => i !== interest) });
    } else {
      if (current.length < 5) {
        updateData({ interests: [...current, interest] });
      }
    }
  };

  const renderWelcome = () => (
    <div className="animate-fade-in space-y-32 pb-20">
      
      {/* Brutalist Hero */}
      <div className="min-h-[75vh] flex flex-col justify-center items-center text-center relative">
        {/* Subtle decorative lines */}
        <div className="absolute top-0 left-1/2 w-px h-32 bg-gradient-to-b from-transparent to-gray-800 -translate-x-1/2"></div>
        
        <div className="space-y-6 z-10">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.6em] animate-[fadeIn_1s_ease-out_0.5s_both]">Est. 2025</p>
          <h1 className="text-[14vw] leading-[0.8] font-extrabold text-white tracking-tighter mix-blend-difference select-none">
            KAIROS
          </h1>
          <p className="text-xs font-bold uppercase tracking-[0.8em] text-white pt-4 animate-[fadeIn_1s_ease-out_1s_both]">The Collective</p>
        </div>
        
        <div className="max-w-md mx-auto space-y-10 mt-16 animate-[fadeIn_1s_ease-out_1.5s_both]">
          <p className="text-gray-400 font-medium text-sm leading-7">
            The definitive brotherhood for high-achieving gay men. <br/>
            <span className="text-white">Growth. Physique. Global Network.</span>
          </p>
          <Button onClick={nextStep} variant="primary">
            Apply Now
          </Button>
        </div>
      </div>

      <Marquee />

      {/* Philosophy Grid - Enhanced Visuals */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-gray-900">
        {[
          { 
            id: '01', 
            title: 'Network', 
            desc: 'Surround yourself with men who operate at the highest level. A circle of influence, business, and integrity.' 
          },
          { 
            id: '02', 
            title: 'Physique', 
            desc: 'Unapologetic pursuit of physical excellence. We train hard, live healthy, and embody strength.' 
          },
          { 
            id: '03', 
            title: 'Experience', 
            desc: 'Curated luxury expeditions and exclusive access. We extract the absolute best out of life.' 
          }
        ].map((item, i) => (
          <div key={i} className="group relative border-r border-gray-900 last:border-r-0 p-12 min-h-[300px] flex flex-col justify-between transition-colors duration-500 hover:bg-white">
            <span className="text-xs font-bold text-gray-500 group-hover:text-black transition-colors">{item.id}</span>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white group-hover:text-black uppercase tracking-widest transition-colors">{item.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed group-hover:text-black/70 transition-colors">
                {item.desc}
              </p>
            </div>
            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-r-[20px] border-t-transparent border-r-white opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
          </div>
        ))}
      </div>

      {/* Why KAIROS - The Ethos Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start pt-20">
        <div className="space-y-10 lg:sticky lg:top-32">
          <div className="space-y-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-500">The Ethos</p>
            {/* UPDATED: Heavier weight, larger size, tighter tracking */}
            <h2 className="text-6xl md:text-8xl font-black text-white tracking-[-0.07em] leading-[0.8] select-none">
              WHY <br/> KAIROS?
            </h2>
          </div>
          <p className="text-gray-400 text-lg leading-relaxed max-w-sm">
            We exist to counter the drift of mediocrity. KAIROS is for the man who demands the exceptional—in his body, his business, and his brotherhood.
          </p>
          <div className="h-px w-20 bg-white"></div>
        </div>

        <div className="space-y-20 lg:pt-10">
           {[
             { num: '01.', title: 'Iron Sharpens Iron', subtitle: 'Curated Caliber', text: 'You are the average of the five men you spend the most time with. We ensure those five are exceptional. Connect with driven, successful gay men who elevate your standards.' },
             { num: '02.', title: 'The Physical Standard', subtitle: 'Body & Mind', text: 'We believe your body is your resume. We prioritize health, aesthetics, and capability. This is a brotherhood that trains together and holds each other to the highest physical standard.' },
             { num: '03.', title: 'Unrivaled Access', subtitle: 'The Good Life', text: 'Life is meant to be lived fully. From luxury travel to exclusive events, we provide access to experiences and networks that are otherwise out of reach.' }
           ].map((feature, i) => (
             <div key={i} className="space-y-6 group">
                <span className="text-[10px] font-bold text-white uppercase tracking-widest border border-white/20 rounded-full px-4 py-2 group-hover:bg-white group-hover:text-black transition-colors">{feature.subtitle}</span>
                <div className="space-y-2">
                  {/* UPDATED: Heavier weight, slightly tighter tracking */}
                  <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-md">
                    {feature.text}
                  </p>
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Voyages */}
      <div className="space-y-12 pt-20">
        <div className="flex items-end justify-between border-b border-gray-900 pb-6">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white">2025 Expeditions</h2>
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Global Access</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-900 border border-gray-900">
          {VOYAGES.map((voyage) => {
            const isExpanded = expandedVoyage === voyage.id;
            return (
              <div 
                key={voyage.id}
                onClick={() => setExpandedVoyage(isExpanded ? null : voyage.id)}
                className={`group relative bg-black overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                  ${isExpanded ? 'row-span-2' : 'aspect-square md:aspect-[4/5]'}
                `}
              >
                 <img 
                  src={voyage.image} 
                  alt={voyage.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 
                    ${isExpanded 
                      ? 'opacity-40 scale-105' 
                      : 'opacity-60 group-hover:opacity-100 group-hover:scale-105'
                    }
                  `}
                />
                
                {/* Dark Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-500 ${isExpanded ? 'opacity-90' : 'opacity-60 group-hover:opacity-30'}`}></div>
                
                <div className="absolute inset-0 p-10 flex flex-col justify-between">
                  {/* Top Bar */}
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-black bg-white px-3 py-1">{voyage.date}</span>
                    <div className={`transition-transform duration-500 ${isExpanded ? 'rotate-90' : 'group-hover:translate-x-0 -translate-x-4 opacity-0 group-hover:opacity-100'}`}>
                      {isExpanded ? <X className="text-white" /> : <ArrowRight className="text-white" />}
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className={`transition-all duration-700 ${isExpanded ? 'translate-y-0' : 'translate-y-0'}`}>
                     <div className="space-y-2">
                       <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">{voyage.title}</h3>
                       <div className="flex items-center gap-2 text-gray-300 text-xs uppercase tracking-wider">
                         <MapPin className="w-3 h-3" />
                         <span>{voyage.location}</span>
                       </div>
                     </div>
                     
                     {/* Visual Indicator (Visible when collapsed) */}
                     <div className={`pt-8 flex items-center gap-3 transition-all duration-500 ${isExpanded ? 'opacity-0 -translate-y-4 absolute pointer-events-none' : 'opacity-100 translate-y-0 relative'}`}>
                        <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/30 text-white group-hover:bg-white group-hover:text-black group-hover:border-white transition-colors duration-300">
                          <Plus className="w-3 h-3" />
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/80 group-hover:text-white transition-colors">
                          Explore Itinerary
                        </span>
                     </div>

                     {/* Expanded Content */}
                     <div className={`grid transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isExpanded ? 'grid-rows-[1fr] opacity-100 mt-8' : 'grid-rows-[0fr] opacity-0 mt-0'}`}>
                       <div className="overflow-hidden space-y-8">
                          <p className="text-gray-400 leading-relaxed text-sm border-l-2 border-white pl-4">
                            {voyage.description}
                          </p>

                          <div className="space-y-4">
                             <h4 className="text-xs font-bold text-white uppercase tracking-widest">Itinerary Highlights</h4>
                             <div className="space-y-3">
                               {voyage.itinerary.map((item, idx) => (
                                 <div key={idx} className="flex gap-4 text-sm">
                                   <span className="text-gray-500 font-mono text-xs whitespace-nowrap min-w-[60px]">{item.day}</span>
                                   <span className="text-gray-300">{item.activity}</span>
                                 </div>
                               ))}
                             </div>
                          </div>

                          <div className="space-y-4 pt-2">
                             <h4 className="text-xs font-bold text-white uppercase tracking-widest">Inclusions</h4>
                             <div className="flex flex-wrap gap-2">
                               {voyage.inclusions.map((inc, idx) => (
                                 <span key={idx} className="text-[10px] font-bold text-black bg-white px-2 py-1 uppercase tracking-wider">
                                   {inc}
                                 </span>
                               ))}
                             </div>
                          </div>
                          
                          <Button variant="outline" className="w-full mt-4">Request Detailed Dossier</Button>
                       </div>
                     </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* FAQ Section */}
      <FAQ />

      <div className="flex justify-center pt-20">
         <Button onClick={nextStep} variant="primary" className="w-full md:w-auto min-w-[240px] h-14 text-sm">
           Start Application
         </Button>
      </div>
    </div>
  );

  const renderDetails = () => (
    <div className="space-y-12 animate-fade-in max-w-lg mx-auto pt-10">
      <div className="space-y-2 border-l border-white pl-6">
        <h2 className="text-3xl font-bold text-white tracking-tight">Identity</h2>
        <p className="text-gray-500 font-medium text-xs tracking-widest uppercase">01 / 03</p>
      </div>
      
      <div className="grid grid-cols-2 gap-8">
        <Input 
          label="First Name" 
          value={data.firstName} 
          onChange={e => updateData({ firstName: e.target.value })} 
        />
        <Input 
          label="Last Name" 
          value={data.lastName} 
          onChange={e => updateData({ lastName: e.target.value })} 
        />
      </div>
      
      <Input 
        label="Email" 
        type="email"
        value={data.email} 
        onChange={e => updateData({ email: e.target.value })} 
      />

      <div className="grid grid-cols-2 gap-8">
        <Input 
          label="City Base" 
          value={data.city} 
          onChange={e => updateData({ city: e.target.value })} 
        />
        <Input 
          label="Age" 
          type="number"
          value={data.age} 
          onChange={e => updateData({ age: e.target.value })} 
        />
      </div>

      <div className="flex justify-between items-center pt-12">
        <Button variant="text" onClick={prevStep}>BACK</Button>
        <Button 
          onClick={nextStep} 
          disabled={!data.firstName || !data.email || !data.city}
          variant="primary"
        >
          NEXT
        </Button>
      </div>
    </div>
  );

  const renderInterests = () => (
    <div className="space-y-12 animate-fade-in max-w-lg mx-auto pt-10">
      <div className="space-y-2 border-l border-white pl-6">
        <h2 className="text-3xl font-bold text-white tracking-tight">Pursuits</h2>
        <p className="text-gray-500 font-medium text-xs tracking-widest uppercase">02 / 03</p>
      </div>

      <div className="grid grid-cols-1 gap-px bg-gray-900 border border-gray-900">
        {INTEREST_OPTIONS.map(interest => (
          <button
            key={interest}
            onClick={() => toggleInterest(interest)}
            className={`
              w-full py-5 px-6 text-left transition-all duration-200 flex justify-between items-center group
              ${data.interests.includes(interest)
                ? 'bg-white text-black'
                : 'bg-black text-gray-500 hover:text-white'
              }
            `}
          >
            <span className={`text-xs uppercase tracking-widest font-bold`}>
              {interest}
            </span>
            {data.interests.includes(interest) && <Check className="w-4 h-4" />}
          </button>
        ))}
      </div>
      
      <div className="flex justify-between items-center pt-12">
        <Button variant="text" onClick={prevStep}>BACK</Button>
        <Button onClick={nextStep} disabled={data.interests.length === 0} variant="primary">
          NEXT
        </Button>
      </div>
    </div>
  );

  const renderBio = () => (
    <div className="space-y-12 animate-fade-in max-w-lg mx-auto pt-10">
      <div className="space-y-2 border-l border-white pl-6">
        <h2 className="text-3xl font-bold text-white tracking-tight">Manifesto</h2>
        <p className="text-gray-500 font-medium text-xs tracking-widest uppercase">03 / 03</p>
      </div>

      <BioGenerator 
        name={data.firstName}
        interests={data.interests}
        currentBio={data.bio}
        onBioChange={(bio) => updateData({ bio })}
      />

      <div className="flex justify-between items-center pt-12">
        <Button variant="text" onClick={prevStep}>BACK</Button>
        <Button onClick={nextStep} disabled={data.bio.length < 10} variant="primary">
          SUBMIT
        </Button>
      </div>
    </div>
  );

  // UX Improvement: Transform Success Screen into a "Digital Card"
  const renderSuccess = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in space-y-12 text-center pt-10">
      
      {/* Digital Access Card */}
      <div className="relative w-full max-w-sm bg-white text-black p-8 shadow-2xl overflow-hidden group hover:scale-105 transition-transform duration-500">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gray-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="flex justify-between items-start border-b border-black/10 pb-6 mb-6">
           <div className="text-left space-y-1">
             <h3 className="text-2xl font-black tracking-tighter">KAIROS</h3>
             <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Founding Member Application</p>
           </div>
           <Crown className="w-6 h-6 text-black" />
        </div>

        <div className="space-y-6 text-left">
           <div>
             <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Applicant</p>
             <p className="font-bold text-xl uppercase">{data.firstName} {data.lastName}</p>
           </div>
           <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Base</p>
                <p className="font-bold uppercase text-sm">{data.city}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Status</p>
                <p className="font-bold uppercase text-sm flex items-center gap-2">
                   <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                   In Review
                </p>
              </div>
           </div>
        </div>

        <div className="mt-8 pt-6 border-t border-black/10 flex justify-between items-end">
           <div className="text-left">
             <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Ref ID</p>
             <p className="font-mono text-xs mt-1">KAI-{Math.floor(Math.random() * 99999)}</p>
           </div>
           <QrCode className="w-12 h-12 opacity-80" />
        </div>
      </div>
      
      <div className="space-y-4">
        <h2 className="text-4xl font-extrabold text-white tracking-tighter">DOSSIER RECEIVED</h2>
        <p className="text-gray-400 font-medium max-w-md mx-auto leading-relaxed text-sm">
          Your application is now under review by the committee. <br/>
          Screenshot your access card for your records.
        </p>
      </div>

      <div className="flex gap-4 pt-4">
        <Button variant="outline" onClick={() => window.location.reload()}>Return to Home</Button>
      </div>
    </div>
  );

  return (
    <div className="w-full">
      {/* Visual Marker for Scarcity/Status */}
      {step !== SignUpStep.WELCOME && step !== SignUpStep.SUCCESS && (
        <div className="absolute top-0 right-0 p-6 hidden md:block">
           <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest border border-gray-800 px-3 py-1 rounded-full text-gray-500">
             <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
             Founding Member Application
           </div>
        </div>
      )}

      {/* Enhanced Progress Bar */}
      {step !== SignUpStep.WELCOME && step !== SignUpStep.SUCCESS && (
        <div className="fixed top-0 left-0 right-0 h-16 z-50 pointer-events-none flex flex-col justify-end">
           {/* Step Labels */}
           <div className="container mx-auto max-w-5xl px-6 md:px-12 flex justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-gray-500 pb-2">
              <span className={step >= 1 ? 'text-white' : ''}>01 Identity</span>
              <span className={step >= 2 ? 'text-white' : ''}>02 Pursuits</span>
              <span className={step >= 3 ? 'text-white' : ''}>03 Manifesto</span>
           </div>
          
           {/* Bar Track */}
           <div className="w-full h-1 bg-gray-900">
              <div 
                className="h-full bg-white transition-all duration-700 ease-in-out relative"
                style={{ width: `${(step / 3) * 100}%` }}
              >
                {/* Glow effect on the leading edge */}
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-r from-transparent to-white/50 blur-sm"></div>
              </div>
           </div>
        </div>
      )}

      {step === SignUpStep.WELCOME && renderWelcome()}
      {step === SignUpStep.DETAILS && renderDetails()}
      {step === SignUpStep.INTERESTS && renderInterests()}
      {step === SignUpStep.BIO && renderBio()}
      {step === SignUpStep.SUCCESS && renderSuccess()}
    </div>
  );
};