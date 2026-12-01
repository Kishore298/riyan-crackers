import React, { useState } from 'react';
import {
  Flame,
  Calendar,
  CreditCard,
  CheckCircle2,
  FileText,
  RotateCcw,
  Truck,
  Phone,
  MapPin,
  MessageCircle,
  Sparkles,
  Image as ImageIcon,
  ShoppingBag,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageLightbox from '../components/home/ImageLightbox';

// Update exact start date, last date to join, and payment details here once finalized.
const SCHEME_SCHEDULE = {
  en: {
    startDate: 'To be announced (10-Month Cycle)',
    lastDateToJoin: 'Open for current batch — Limited slots',
    paymentModes: 'Cash at Shop, UPI (GPay / PhonePe / Paytm), or Bank Transfer',
    howToJoin:
      'Pick your preferred monthly plan below and call or WhatsApp +91 7550 112 122, or visit our Virugambakkam store to enroll and pay your first installment.',
  },
  ta: {
    startDate: 'விரைவில் அறிவிக்கப்படும் (10 மாதத் திட்டம்)',
    lastDateToJoin: 'தற்போதைய தொகுப்பிற்கு சேர்க்கை நடைபெறுகிறது — குறிப்பிட்ட இடங்கள் மட்டுமே',
    paymentModes: 'கடையில் ரொக்கம், UPI (GPay / PhonePe / Paytm), அல்லது வங்கிப் பரிமாற்றம்',
    howToJoin:
      'கீழே உள்ள உங்கள் விருப்பமான திட்டத்தைத் தேர்ந்தெடுத்து +91 7550 112 122 என்ற எண்ணிற்கு அழைக்கவும் அல்லது WhatsApp செய்யவும்; அல்லது எங்கள் விருகம்பாக்கம் கடைக்கு நேரில் வந்து பதிவு செய்து முதல் மாதத் தவணையைச் செலுத்தவும்.',
  },
};

const CONTENT = {
  en: {
    badge: '10-Month Festive Savings',
    title: 'Diwali Savings Scheme – Riyan Crackers',
    subtitle: 'Bonus Included + Free Door Delivery*',
    footnote: '*On successful completion of all 10 months.',
    intro:
      'Save a little every month and light up your Diwali with crackers worth more than what you paid. Choose the plan that suits you:',
    popularLabel: 'Most Popular',
    monthlyLabel: 'Monthly Payment',
    durationLabel: 'Duration',
    totalSavingsLabel: 'Total Savings',
    bonusLabel: 'Bonus',
    finalValueLabel: 'Final Crackers Value',
    tablePlanHeader: 'Plan Details',
    plans: [
      {
        name: 'Plan 1',
        monthly: '₹450',
        duration: '10 Months',
        totalSavings: '₹4,500',
        bonus: '₹500',
        finalValue: '₹5,000',
      },
      {
        name: 'Plan 2',
        monthly: '₹750',
        duration: '10 Months',
        totalSavings: '₹7,500',
        bonus: '₹750',
        finalValue: '₹8,250',
        featured: true,
      },
      {
        name: 'Plan 3',
        monthly: '₹1,050',
        duration: '10 Months',
        totalSavings: '₹10,500',
        bonus: '₹1,050',
        finalValue: '₹11,550',
      },
    ],
    scheduleHeading: 'How to Join & Schedule',
    startDateLabel: 'Scheme Start Date',
    lastDateLabel: 'Last Date to Join',
    paymentModesLabel: 'Accepted Payment Methods',
    howToJoinLabel: 'How to Join',
    termsHeading: 'Terms & Conditions',
    terms: [
      'The offer is valid for 10 months only.',
      'Monthly installments must be paid as per the selected plan.',
      'The bonus will be provided only after successful completion of 10 months.',
      'No advance payment. No extra charges.',
    ],
    cancellationHeading: 'Cancellation Policy',
    cancellationBody:
      'If a customer discontinues the scheme before completing 10 months, the paid amount will not be refunded in cash. Instead, crackers equivalent to the amount paid will be provided.',
    deliveryHeading: 'Door Delivery Policy',
    deliveryBody:
      'Customers who close or discontinue the scheme before completing the full 10-month period are not eligible for free door delivery.',
    contactHeading: 'Contact Us',
    callLabel: 'Call: +91 7550 112 122',
    companyName: 'Riyan Group of Companies',
    address: '11/61, Second Street, Kumaran Nagar, Virugambakkam, Chennai – 92.',
    gstLabel: 'GST No:',
    gstNo: '33ALQPR1121G3Z8',
    tagline: 'Light Up Your Celebration with Riyan Crackers!',
    whatsappBtn: 'Join / Enquire on WhatsApp',
    whatsappText: 'Hi! I would like to join the Riyan Crackers Diwali Savings Scheme. Please share enrollment details.',
  },
  ta: {
    badge: '10 மாத தீபாவளி சேமிப்பு',
    title: 'தீபாவளி சேமிப்புத் திட்டம் – ரியான் கிராக்கர்ஸ்',
    subtitle: 'போனஸ் உடன் + இலவச வீட்டு டெலிவரி*',
    footnote: '*10 மாதங்களையும் வெற்றிகரமாக முடிக்கும்போது.',
    intro:
      'ஒவ்வொரு மாதமும் சிறிது சிறிதாகச் சேமித்து, நீங்கள் செலுத்தியதை விட அதிக மதிப்புள்ள பட்டாசுகளுடன் உங்கள் தீபாவளியைக் கொண்டாடுங்கள். உங்களுக்குப் பொருத்தமான திட்டத்தைத் தேர்ந்தெடுங்கள்:',
    popularLabel: 'பிரபலமான திட்டம்',
    monthlyLabel: 'மாதத் தவணை',
    durationLabel: 'காலம்',
    totalSavingsLabel: 'மொத்த சேமிப்பு',
    bonusLabel: 'போனஸ்',
    finalValueLabel: 'பட்டாசுகளின் இறுதி மதிப்பு',
    tablePlanHeader: 'திட்ட விவரம்',
    plans: [
      {
        name: 'திட்டம் 1',
        monthly: '₹450',
        duration: '10 மாதங்கள்',
        totalSavings: '₹4,500',
        bonus: '₹500',
        finalValue: '₹5,000',
      },
      {
        name: 'திட்டம் 2',
        monthly: '₹750',
        duration: '10 மாதங்கள்',
        totalSavings: '₹7,500',
        bonus: '₹750',
        finalValue: '₹8,250',
        featured: true,
      },
      {
        name: 'திட்டம் 3',
        monthly: '₹1,050',
        duration: '10 மாதங்கள்',
        totalSavings: '₹10,500',
        bonus: '₹1,050',
        finalValue: '₹11,550',
      },
    ],
    scheduleHeading: 'சேரும் முறை & கால அட்டவணை',
    startDateLabel: 'திட்டம் தொடங்கும் தேதி',
    lastDateLabel: 'சேர கடைசி தேதி',
    paymentModesLabel: 'செலுத்தும் முறைகள்',
    howToJoinLabel: 'சேர்வது எப்படி?',
    termsHeading: 'விதிமுறைகள் & நிபந்தனைகள்',
    terms: [
      'இந்தச் சலுகை 10 மாதங்களுக்கு மட்டுமே செல்லுபடியாகும்.',
      'தேர்ந்தெடுத்த திட்டத்தின்படி மாதத் தவணைகளைச் செலுத்த வேண்டும்.',
      '10 மாதங்களை வெற்றிகரமாக முடித்த பிறகு மட்டுமே போனஸ் வழங்கப்படும்.',
      'முன்பணம் இல்லை. கூடுதல் கட்டணங்கள் இல்லை.',
    ],
    cancellationHeading: 'ரத்து செய்யும் கொள்கை',
    cancellationBody:
      'வாடிக்கையாளர் 10 மாதங்கள் முடிவதற்கு முன்பே திட்டத்தைத் தொடராமல் நிறுத்தினால், அவர் செலுத்திய தொகை பணமாகத் திருப்பித் தரப்படாது. அதற்குப் பதிலாக, செலுத்திய தொகைக்கு சமமான மதிப்புள்ள பட்டாசுகள் வழங்கப்படும்.',
    deliveryHeading: 'வீட்டு டெலிவரி கொள்கை',
    deliveryBody:
      '10 மாத காலத்தை முழுமையாக முடிக்காமல் திட்டத்தை முடித்துக்கொள்ளும் அல்லது நிறுத்தும் வாடிக்கையாளர்கள் இலவச வீட்டு டெலிவரிக்குத் தகுதியற்றவர்கள்.',
    contactHeading: 'தொடர்புக்கு',
    callLabel: 'அழைக்க: +91 7550 112 122',
    companyName: 'ரியான் குரூப் ஆஃப் கம்பெனிஸ்',
    address: '11/61, இரண்டாவது தெரு, குமரன் நகர், விருகம்பாக்கம், சென்னை – 92.',
    gstLabel: 'GST எண்:',
    gstNo: '33ALQPR1121G3Z8',
    tagline: 'ரியான் கிராக்கர்ஸுடன் உங்கள் கொண்டாட்டத்தை ஒளிரச் செய்யுங்கள்!',
    whatsappBtn: 'WhatsApp-ல் இணைய / விசாரிக்க',
    whatsappText: 'வணக்கம்! நான் ரியான் கிராக்கர்ஸ் தீபாவளி சேமிப்புத் திட்டத்தில் சேர விரும்புகிறேன். விவரங்களைப் பகிரவும்.',
  },
};

const SchemeLanguageSection = ({ lang, onOpenPoster }) => {
  const c = CONTENT[lang];
  const schedule = SCHEME_SCHEDULE[lang];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div
        className="rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #F97316 0%, #EA580C 50%, #C2410C 100%)',
        }}
      >
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Flame size={14} className="fill-white" />
            <span>{c.badge}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight mb-2">
            {c.title}
          </h1>
          <p className="text-lg sm:text-xl font-bold text-orange-100">
            {c.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-orange-100/90 mt-1">
            {c.footnote}
          </p>
          <p className="mt-4 text-sm sm:text-base text-white/95 leading-relaxed">
            {c.intro}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="tel:+917550112122"
              className="inline-flex items-center gap-2 bg-white text-primary font-bold px-5 py-2.5 rounded-xl shadow-md hover:bg-orange-50 transition-all text-sm"
            >
              <Phone size={16} />
              <span>{c.callLabel}</span>
            </a>
            <button
              type="button"
              onClick={onOpenPoster}
              className="inline-flex items-center gap-2 bg-black/20 hover:bg-black/30 text-white font-semibold px-4 py-2.5 rounded-xl border border-white/30 transition-all text-sm"
            >
              <ImageIcon size={16} />
              <span>{lang === 'ta' ? 'அதிகாரப்பூர்வ போஸ்டரைப் பார்க்க' : 'View Poster Image'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {c.plans.map((plan) => (
          <div
            key={plan.name}
            className={`card p-6 flex flex-col relative transition-all duration-200 hover:shadow-card-hover ${
              plan.featured
                ? 'border-2 border-primary ring-4 ring-primary/10'
                : 'border border-border'
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm inline-flex items-center gap-1">
                <Sparkles size={12} /> {c.popularLabel}
              </span>
            )}

            <div className="text-center pb-5 border-b border-border">
              <h2 className="text-lg font-extrabold text-text-primary uppercase tracking-wide">
                {plan.name}
              </h2>
              <div className="mt-3">
                <span className="text-4xl font-black text-primary">{plan.monthly}</span>
                <span className="text-xs text-text-secondary block mt-1">{c.monthlyLabel}</span>
              </div>
            </div>

            <div className="py-5 space-y-3 text-sm flex-1">
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">{c.durationLabel}</span>
                <span className="font-semibold text-text-primary">{plan.duration}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">{c.totalSavingsLabel}</span>
                <span className="font-semibold text-text-primary">{plan.totalSavings}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">{c.bonusLabel}</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary-lighter text-primary">
                  + {plan.bonus}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-border bg-orange-50/60 -mx-6 -mb-6 px-6 py-4 rounded-b-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary block">
                {c.finalValueLabel}
              </span>
              <span className="text-2xl font-black text-primary mt-0.5 block">
                {plan.finalValue}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-orange-50 border-b border-orange-100">
                <th className="px-4 sm:px-6 py-3.5 text-xs sm:text-sm font-bold text-text-primary uppercase tracking-wider">
                  {c.tablePlanHeader}
                </th>
                {c.plans.map((plan) => (
                  <th
                    key={plan.name}
                    className="px-4 sm:px-6 py-3.5 text-xs sm:text-sm font-bold text-primary uppercase tracking-wider text-center"
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              <tr>
                <td className="px-4 sm:px-6 py-3.5 font-medium text-text-secondary">{c.monthlyLabel}</td>
                {c.plans.map((p) => (
                  <td key={p.name} className="px-4 sm:px-6 py-3.5 text-center font-semibold text-text-primary">{p.monthly}</td>
                ))}
              </tr>
              <tr>
                <td className="px-4 sm:px-6 py-3.5 font-medium text-text-secondary">{c.durationLabel}</td>
                {c.plans.map((p) => (
                  <td key={p.name} className="px-4 sm:px-6 py-3.5 text-center font-medium text-text-primary">{p.duration}</td>
                ))}
              </tr>
              <tr>
                <td className="px-4 sm:px-6 py-3.5 font-medium text-text-secondary">{c.totalSavingsLabel}</td>
                {c.plans.map((p) => (
                  <td key={p.name} className="px-4 sm:px-6 py-3.5 text-center font-semibold text-text-primary">{p.totalSavings}</td>
                ))}
              </tr>
              <tr>
                <td className="px-4 sm:px-6 py-3.5 font-medium text-text-secondary">{c.bonusLabel}</td>
                {c.plans.map((p) => (
                  <td key={p.name} className="px-4 sm:px-6 py-3.5 text-center font-bold text-success">{p.bonus}</td>
                ))}
              </tr>
              <tr className="bg-primary-lighter/60">
                <td className="px-4 sm:px-6 py-4 font-bold text-text-primary">{c.finalValueLabel}</td>
                {c.plans.map((p) => (
                  <td key={p.name} className="px-4 sm:px-6 py-4 text-center font-black text-base text-primary">{p.finalValue}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* How to Join & Schedule */}
      <div className="card p-6 sm:p-8 border-l-4 border-l-primary">
        <h3 className="text-xl font-bold text-text-primary mb-5 flex items-center gap-2">
          <Calendar size={20} className="text-primary" />
          <span>{c.scheduleHeading}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div className="bg-orange-50/60 border border-orange-100 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">{c.startDateLabel}</p>
            <p className="text-sm font-semibold text-text-primary">{schedule.startDate}</p>
          </div>
          <div className="bg-orange-50/60 border border-orange-100 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">{c.lastDateLabel}</p>
            <p className="text-sm font-semibold text-text-primary">{schedule.lastDateToJoin}</p>
          </div>
          <div className="bg-orange-50/60 border border-orange-100 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1 flex items-center gap-1">
              <CreditCard size={13} /> {c.paymentModesLabel}
            </p>
            <p className="text-sm font-semibold text-text-primary">{schedule.paymentModes}</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 border border-border">
          <p className="text-xs font-bold uppercase tracking-wider text-text-primary mb-1">{c.howToJoinLabel}</p>
          <p className="text-sm text-text-secondary leading-relaxed">{schedule.howToJoin}</p>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="card p-6 sm:p-8">
        <h3 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
          <FileText size={20} className="text-primary" />
          <span>{c.termsHeading}</span>
        </h3>
        <ol className="space-y-3">
          {c.terms.map((term, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-text-secondary leading-relaxed">
              <CheckCircle2 size={18} className="text-primary flex-shrink-0 mt-0.5" />
              <span>
                <strong className="text-text-primary">{idx + 1}.</strong> {term}
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* Cancellation & Door Delivery Policies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-bold text-text-primary mb-3 flex items-center gap-2">
            <RotateCcw size={18} className="text-primary" />
            <span>{c.cancellationHeading}</span>
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">{c.cancellationBody}</p>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-bold text-text-primary mb-3 flex items-center gap-2">
            <Truck size={18} className="text-primary" />
            <span>{c.deliveryHeading}</span>
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">{c.deliveryBody}</p>
        </div>
      </div>

      {/* Contact Us Card */}
      <div className="card p-6 sm:p-8 bg-gradient-to-br from-white to-orange-50/50 border border-orange-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-text-primary">{c.contactHeading}</h3>
            <p className="text-base font-bold text-primary flex items-center gap-2">
              <Phone size={18} />
              <a href="tel:+917550112122" className="hover:underline">
                {c.callLabel}
              </a>
            </p>
            <p className="text-sm font-bold text-text-primary">{c.companyName}</p>
            <p className="text-sm text-text-secondary flex items-start gap-2">
              <MapPin size={16} className="text-primary flex-shrink-0 mt-0.5" />
              <span>{c.address}</span>
            </p>
            <p className="text-sm text-text-secondary">
              <strong className="text-text-primary">{c.gstLabel}</strong> {c.gstNo}
            </p>
            <p className="text-sm font-semibold italic text-primary pt-1">{c.tagline}</p>
          </div>

          <div className="flex flex-col gap-3 sm:min-w-[240px]">
            <a
              href={`https://wa.me/917550112122?text=${encodeURIComponent(c.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-3 rounded-xl shadow-md transition-all text-sm"
            >
              <MessageCircle size={18} />
              <span>{c.whatsappBtn}</span>
            </a>
            <Link
              to="/"
              className="btn-outline flex items-center justify-center gap-2 text-sm py-2.5"
            >
              <ShoppingBag size={16} />
              <span>{lang === 'ta' ? 'பட்டாசுகளைப் பார்க்க' : 'Browse Crackers Shop'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const DiwaliSavingsSchemePage = () => {
  const [languageMode, setLanguageMode] = useState('en');
  const [posterOpen, setPosterOpen] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Language Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="inline-flex items-center bg-white border border-border rounded-xl p-1 shadow-sm">
          {[
            { id: 'en', label: 'English' },
            { id: 'ta', label: 'தமிழ் (Tamil)' },
            { id: 'both', label: 'Both / இரண்டும்' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setLanguageMode(tab.id)}
              className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                languageMode === tab.id
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPosterOpen(true)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ImageIcon size={16} />
          <span>View Original Poster</span>
        </button>
      </div>

      {/* Content */}
      {languageMode === 'both' ? (
        <div className="space-y-14">
          <SchemeLanguageSection lang="en" onOpenPoster={() => setPosterOpen(true)} />
          <div className="border-t-2 border-dashed border-orange-200" />
          <SchemeLanguageSection lang="ta" onOpenPoster={() => setPosterOpen(true)} />
        </div>
      ) : (
        <SchemeLanguageSection lang={languageMode} onOpenPoster={() => setPosterOpen(true)} />
      )}

      {posterOpen && (
        <ImageLightbox
          imageUrl="/diwali-savings-scheme.jpeg"
          alt="Diwali Savings Scheme – Riyan Crackers Poster"
          onClose={() => setPosterOpen(false)}
        />
      )}
    </div>
  );
};

export default DiwaliSavingsSchemePage;
