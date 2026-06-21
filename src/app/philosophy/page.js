import { HelpCircle, CheckCircle2, Info, Sparkles } from "lucide-react";

export default function Philosophy() {
  const myths = [
    {
      id: 1,
      myth: "Extracting upper teeth or molars damages your eyesight.",
      fact: "Tooth roots and eyes have entirely different nerve paths. Extracting an upper tooth has absolutely no impact on your vision."
    },
    {
      id: 2,
      myth: "Magic wooden sticks or chanting mantras can cure tooth pain.",
      fact: "Tooth decay is a physical bacterial infection. It cannot be cured by chants and requires proper medical cleaning and filling or root canal therapy."
    },
    {
      id: 3,
      myth: "Dental scaling/cleaning wears down enamel, creates gaps, and makes teeth loose.",
      fact: "Scaling only removes hardened, harmful tartar deposits. The gaps felt afterward are just the empty spaces where plaque was previously accumulated, letting your gums heal."
    },
    {
      id: 4,
      myth: "If your gums bleed, you should stop brushing your teeth.",
      fact: "Gums bleed due to plaque buildup (inflammation). You should continue brushing gently with a soft toothbrush to clean plaque and visit a dentist for scaling."
    },
    {
      id: 5,
      myth: "Children's milk teeth will fall out anyway, so they do not require any treatment.",
      fact: "Milk teeth guide permanent teeth into place and are key for chewing/speech. Untreated cavities can damage the underlying permanent teeth buds."
    },
    {
      id: 6,
      myth: "Decayed or painful teeth should simply be extracted (pulled out).",
      fact: "Preserving your natural teeth is always best. Root canal treatments (RCT) can save severely decayed teeth, avoiding the complications of missing teeth."
    },
    {
      id: 7,
      myth: "Crooked or misaligned teeth are natural and do not require treatment.",
      fact: "Crooked teeth are harder to clean, leading to decay and gum diseases. Orthodontic treatments (braces/aligners) restore aesthetics and proper bite function."
    },
    {
      id: 8,
      myth: "Filling a decayed tooth with cement permanently prevents future decay.",
      fact: "While dental fillings restore a tooth, the rest of the tooth structure can still decay if proper oral hygiene (brushing, flossing) is not maintained."
    },
    {
      id: 9,
      myth: "Once you get dentures made, they will last for a lifetime.",
      fact: "The jawbone shape changes naturally over time. Dentures usually need adjustment, refitting, or replacement every 5 to 7 years."
    },
    {
      id: 10,
      myth: "Dental treatments are always extremely painful.",
      fact: "Modern local anesthetics and advanced tools make procedures like root canals and extractions virtually pain-free."
    },
    {
      id: 11,
      myth: "You should avoid all dental treatments during pregnancy.",
      fact: "Dental checkups are safe and highly recommended during pregnancy to prevent infections. Safe treatments can be performed, especially during the second trimester."
    },
    {
      id: 12,
      myth: "If a decayed tooth does not hurt, a Root Canal Treatment (RCT) is not required.",
      fact: "A tooth's nerve might be dead (non-vital) and no longer feel pain, but the bacterial infection can still spread to the jawbone, requiring RCT to save the tooth."
    },
    {
      id: 13,
      myth: "Wisdom teeth must always be extracted, regardless of whether they cause problems.",
      fact: "Wisdom teeth only need extraction if they are impacted, decayed, or pushing against adjacent teeth. Healthy, fully erupted wisdom teeth do not need removal."
    },
    {
      id: 14,
      myth: "Bad breath is normal and does not require medical attention.",
      fact: "Persistent bad breath (halitosis) is a sign of gum disease, dry mouth, or bacterial buildup, which requires professional scaling and treatment."
    },
    {
      id: 15,
      myth: "Proper cleaning of teeth requires a hard toothbrush and forceful scrubbing.",
      fact: "Hard brushes and aggressive scrubbing wear away protective enamel and recede gums. A soft toothbrush and gentle circular motions are the safest way to clean teeth."
    }
  ];

  return (
    <div className="py-16 space-y-20">
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="text-brand-600 font-bold text-sm tracking-wider uppercase block">
          Our Philosophy
        </span>
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight">
          Dental Myths vs. Facts
        </h1>
        <p className="text-slate-600 max-w-3xl mx-auto text-base sm:text-lg">
          At Savita Dental Care, we believe that education is the foundation of excellent oral health. Below are the 15 most common dental misconceptions and the scientific truths behind them, helping you make informed decisions about your teeth.
        </p>
        <div className="inline-flex items-center space-x-2 bg-brand-50 border border-brand-100 text-brand-700 px-4 py-2 rounded-xl text-sm max-w-lg mx-auto text-left">
          <Info className="w-5 h-5 text-brand-500 shrink-0" />
          <span>Hover over any card (or tap on mobile) to flip it and reveal the scientific truth.</span>
        </div>
      </section>

      {/* Myths Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {myths.map((item) => (
            <div key={item.id} className="myth-card h-72 w-full cursor-pointer group">
              <div className="myth-card-inner relative w-full h-full duration-500 rounded-3xl shadow-sm border border-slate-200">
                
                {/* Front of Card (Myth) */}
                <div className="myth-card-front absolute inset-0 w-full h-full bg-white rounded-3xl p-8 flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-red-50/50 rounded-bl-full flex items-center justify-end pr-4 pt-4">
                    <HelpCircle className="w-8 h-8 text-red-400 opacity-60" />
                  </div>
                  
                  <div className="space-y-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-red-500 bg-red-50 px-3.5 py-1 rounded-full inline-block">
                      Myth #{item.id}
                    </span>
                    <p className="font-heading font-bold text-lg text-slate-800 leading-snug pt-2">
                      &ldquo;{item.myth}&rdquo;
                    </p>
                  </div>
                  
                  <span className="text-xs font-semibold text-brand-600 group-hover:text-brand-500 flex items-center">
                    <span>Reveal Fact</span>
                    <Sparkles className="w-3.5 h-3.5 ml-1 animate-pulse" />
                  </span>
                </div>

                {/* Back of Card (Fact) */}
                <div className="myth-card-back absolute inset-0 w-full h-full bg-gradient-to-br from-brand-900 to-brand-950 text-white rounded-3xl p-8 flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 rounded-bl-full flex items-center justify-end pr-4 pt-4">
                    <CheckCircle2 className="w-8 h-8 text-secondary-500 opacity-70" />
                  </div>

                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary-500 bg-brand-500/20 px-3.5 py-1 rounded-full inline-block">
                      Medical Fact
                    </span>
                    <p className="text-sm sm:text-base text-brand-100 leading-relaxed font-light pt-2">
                      {item.fact}
                    </p>
                  </div>

                  <span className="text-xs font-medium text-brand-300">
                    Savita Dental Care Approved
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-brand-50 to-teal-50 border border-brand-100 rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <h2 className="font-heading font-extrabold text-2xl text-slate-900">
            A Healthy Smile Begins With Proper Awareness
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Many patients delay dental care because of fear stemming from these exact myths. Don't let misconceptions compromise your oral hygiene. If you have any concerns or dental pain, seek professional counsel.
          </p>
        </div>
      </section>
    </div>
  );
}
