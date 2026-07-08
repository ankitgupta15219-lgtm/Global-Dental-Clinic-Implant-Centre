import { Service, Testimonial, FAQItem, StatItem, Doctor } from './types';

export const CLINIC_INFO = {
  name: "Global Dental Clinic & Implant Centre",
  phone: "+91 73880 78261",
  rawPhone: "7388078261",
  email: "info@globaldentalranchi.com",
  address: "1st floor, RS Tower, Circular Rd, Lalpur, Ranchi, Jharkhand 834001",
  addressShort: "Circular Rd, Lalpur, Ranchi",
  gRating: "4.8",
  reviewCount: "339",
  workingHours: [
    { days: "Monday - Saturday", hours: "10:00 AM - 8:30 PM" },
    { days: "Sunday", hours: "10:30 AM - 2:30 PM" }
  ],
  whatsappLink: "https://wa.me/917388078261?text=Hi,%20I'd%20like%20to%20book%20a%20dental%20appointment%20at%20Global%20Dental%20Clinic."
};

export const SERVICES: Service[] = [
  {
    id: "implants",
    title: "Dental Implants",
    description: "Premium single/multiple tooth replacements with medical-grade titanium implants for natural-looking, permanent results.",
    iconName: "ShieldAlert", // Dynamically replaced with standard Lucide component, but we will write a helper to render appropriate icons.
    category: "Surgical",
    duration: "60 - 90 mins",
    benefits: ["Restores full chewing functionality", "Prevents bone loss in the jaw", "Matches surrounding teeth perfectly", "Lifetime durability with proper care"]
  },
  {
    id: "rct",
    title: "Root Canal Treatment",
    description: "Advanced painless micro-endodontics to save infected teeth, using automated rotary technology for high precision and comfort.",
    iconName: "Flame",
    category: "Surgical",
    duration: "45 - 60 mins",
    benefits: ["Relieves severe toothaches and pain", "Preserves natural tooth structure", "Prevents spread of infection", "Painless, single-sitting options"]
  },
  {
    id: "smile-design",
    title: "Smile Design & Veneers",
    description: "Fully customized digital smile layouts utilizing premium porcelain/composite veneers to transform shape, color, and alignment.",
    iconName: "Sparkles",
    category: "Cosmetic",
    duration: "120 mins",
    benefits: ["Corrects chipped, stained, or uneven teeth", "Natural translucent aesthetic appearance", "Boosts self-confidence dramatically", "Stain-resistant premium materials"]
  },
  {
    id: "braces",
    title: "Braces & Aligners",
    description: "Modern invisible clear aligners and orthodontic braces to straighten teeth, close gaps, and correct complex bite alignments.",
    iconName: "Workflow",
    category: "Orthodontics",
    duration: "45 mins",
    benefits: ["Discreet and comfortable clear aligners", "Corrects bite alignment issues", "Easier oral hygiene maintenance", "Suitable for all age groups"]
  },
  {
    id: "general",
    title: "General Dentistry",
    description: "Comprehensive oral health checkups, scaling, digital x-rays, and tooth-colored composite restorations (fillings).",
    iconName: "HeartPulse",
    category: "General",
    duration: "30 mins",
    benefits: ["Detects early dental decay and issues", "Prevents progression of oral diseases", "Restores original biting structure", "Maintains clean and healthy gums"]
  },
  {
    id: "cleaning",
    title: "Teeth Cleaning & Scaling",
    description: "Professional ultrasonic scaling and polishing to remove plaque, tartar buildup, and tough deep surface stains.",
    iconName: "Sparkles",
    category: "General",
    duration: "30 - 45 mins",
    benefits: ["Eliminates bad breath (halitosis)", "Prevents bleeding gums and gingivitis", "Brighter and cleaner tooth surfaces", "Maintains strong periodontal health"]
  },
  {
    id: "extraction",
    title: "Tooth Extraction",
    description: "Safe, painless extractions, including complex wisdom tooth surgical removals under sterile protocols.",
    iconName: "Activity",
    category: "Surgical",
    duration: "30 - 60 mins",
    benefits: ["Instantly relieves pain from damaged teeth", "Avoids overcrowding or misalignments", "sterile, risk-free micro-procedures", "Guided healing and quick recovery guidance"]
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description: "Advanced whitening treatments and cosmetic bonding to restore natural luster and premium facial harmony.",
    iconName: "Paintbrush",
    category: "Cosmetic",
    duration: "60 mins",
    benefits: ["Up to 8 shades lighter in one session", "Removes tea, coffee, and tobacco stains", "Safe, clinically supervised procedures", "Long-lasting results with custom trays"]
  },
  {
    id: "gum-treatment",
    title: "Gum Treatment (Periodontics)",
    description: "Deep laser root planing, curettage, and periodontal therapies to address bleeding gums and loose teeth.",
    iconName: "Smile",
    category: "Surgical",
    duration: "45 mins",
    benefits: ["Stops chronic gum bleeding & swelling", "Prevents advanced mobile tooth loss", "Eliminates harmful systemic oral bacteria", "Restores strong foundation for teeth"]
  },
  {
    id: "pediatric",
    title: "Pediatric Dentistry",
    description: "Extremely friendly, gentle, and positive dental care for children, including decay prevention fluoride, sealants, and fillings.",
    iconName: "Baby",
    category: "Pediatric",
    duration: "30 mins",
    benefits: ["Builds early positive dental experiences", "Protects young permanent teeth", "Teaches correct brushing techniques", "Special child-centric painless tools"]
  },
  {
    id: "crowns",
    title: "Crowns & Bridges",
    description: "High-strength metal-free Zirconia and E-max ceramic crowns to reinforce weak, cracked, or root-canal-treated teeth.",
    iconName: "Award",
    category: "Cosmetic",
    duration: "45 mins",
    benefits: ["Restores original chewing strength", "Protects root-canal-treated teeth", "Natural tooth-colored premium appearance", "Highly biocompatible materials"]
  },
  {
    id: "emergency",
    title: "Emergency Dental Care",
    description: "Immediate priority appointment scheduling for acute toothaches, dental traumas, fractures, or bleeding.",
    iconName: "PhoneCall",
    category: "General",
    duration: "Flexible",
    benefits: ["Instant professional pain management", "Same-day urgent emergency procedures", "Direct cell support for urgent cases", "Prevents further dental structural damage"]
  }
];

export const TEAM_DOCTORS: Doctor[] = [
  {
    id: "dr-rajesh",
    name: "Dr. Rajesh Kumar",
    role: "Director & Chief Implantologist",
    specialty: "Dental Implants & Prosthodontics",
    experience: "14+ Years",
    education: "MDS (Prosthodontics & Implantology), Fellow ICOI (USA)",
    image: "https://picsum.photos/seed/doctor1/300/350",
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  },
  {
    id: "dr-neha",
    name: "Dr. Neha Sharma",
    role: "Senior Consultant Endodontist",
    specialty: "Root Canal Treatment & Cosmetic Dentistry",
    experience: "10+ Years",
    education: "MDS (Conservative Dentistry & Endodontics)",
    image: "https://picsum.photos/seed/doctor2/300/350",
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  },
  {
    id: "dr-amit",
    name: "Dr. Amit Gupta",
    role: "Visiting Specialist Orthodontist",
    specialty: "Invisalign & Clear Aligners",
    experience: "12+ Years",
    education: "MDS (Orthodontics & Dentofacial Orthopedics)",
    image: "https://picsum.photos/seed/doctor3/300/350",
    availableDays: ["Tuesday", "Thursday", "Saturday"]
  },
  {
    id: "dr-priya",
    name: "Dr. Priya Singh",
    role: "Consultant Pediatric Dentist",
    specialty: "Child Dental Care & Preventive Dentistry",
    experience: "8+ Years",
    education: "MDS (Pediatric & Preventive Dentistry)",
    image: "https://picsum.photos/seed/doctor4/300/350",
    availableDays: ["Monday", "Wednesday", "Friday", "Sunday"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Aman Shrivastava",
    role: "Local Business Owner",
    rating: 5,
    content: "Got my dental implants done by Dr. Rajesh Kumar. The entire process was painless and highly professional. The clinic is ultra-hygienic, and the staff is very supportive. Highly recommend Global Dental for implants in Ranchi!",
    date: "2 weeks ago",
    treatment: "Dental Implants",
    avatarUrl: "https://picsum.photos/seed/user1/100/100"
  },
  {
    id: "test-2",
    name: "Sneha Oraon",
    role: "IT Professional",
    rating: 5,
    content: "Excellent experience for Root Canal Treatment. I was terrified of dental needles, but Dr. Neha made me feel so comfortable. The treatment was absolutely painless and completed in just two sessions. The RS Tower location is also very accessible.",
    date: "1 month ago",
    treatment: "Root Canal Treatment",
    avatarUrl: "https://picsum.photos/seed/user2/100/100"
  },
  {
    id: "test-3",
    name: "Rajesh Mahto",
    role: "Government Employee",
    rating: 5,
    content: "I took my daughter here for a toothache. Dr. Priya is fantastic with kids. She kept talking to my child and finished the cavity filling without any crying or fuss. This is truly the best family dental clinic in Lalpur.",
    date: "3 weeks ago",
    treatment: "Pediatric Dentistry",
    avatarUrl: "https://picsum.photos/seed/user3/100/100"
  },
  {
    id: "test-4",
    name: "Rinki Pathak",
    role: "Academician",
    rating: 5,
    content: "The smile correction treatment with clear aligners was amazing. Very detailed digital scan was done, and the pricing was super transparent compared to corporate clinics. Google ratings are totally justified! Five stars.",
    date: "2 months ago",
    treatment: "Clear Aligners",
    avatarUrl: "https://picsum.photos/seed/user4/100/100"
  }
];

export const STATS: StatItem[] = [
  {
    id: "stat-reviews",
    value: "339+",
    label: "Google Reviews",
    description: "Highly rated 4.8/5 on Google Reviews",
    iconName: "Star"
  },
  {
    id: "stat-patients",
    value: "10,000+",
    label: "Happy Patients",
    description: "Smiles restored across Jharkhand",
    iconName: "Users"
  },
  {
    id: "stat-years",
    value: "10+",
    label: "Years of Trust",
    description: "Serving Ranchi with modern dental tech",
    iconName: "ShieldCheck"
  },
  {
    id: "stat-satisfaction",
    value: "98.7%",
    label: "Satisfaction Rate",
    description: "Based on our post-treatment surveys",
    iconName: "Sparkles"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Is dental treatment painful?",
    answer: "No! At Global Dental Clinic, we utilize advanced computerized local anesthetics, painless injection techniques, and rotary devices to ensure your procedures (like Root Canal or Extractions) are virtually pain-free.",
    category: "Treatments"
  },
  {
    id: "faq-2",
    question: "How do I book an appointment?",
    answer: "You can book easily using our interactive online scheduler above, by calling +91 73880 78261 directly, or by sending a quick message on our WhatsApp support line.",
    category: "Appointments"
  },
  {
    id: "faq-3",
    question: "Do you provide advanced implant treatment?",
    answer: "Yes, we specialize in advanced single-tooth, multi-tooth, and Full Mouth (All-on-4 / All-on-6) dental implants. Dr. Rajesh Kumar is a MDS Implantologist with fellowship training from the ICOI (USA).",
    category: "Treatments"
  },
  {
    id: "faq-4",
    question: "Are emergency visits available?",
    answer: "Absolutely. We keep emergency slots open daily to accommodate immediate issues like severe toothaches, root pain, broken crowns, or dental trauma. Please call us directly for immediate routing.",
    category: "Emergency"
  },
  {
    id: "faq-5",
    question: "What payment methods are accepted?",
    answer: "We accept all major credit/debit cards, UPI payments (GPay, PhonePe, Paytm), cash, and direct bank transfers. We also offer interest-free easy EMI schemes for premium implants and aligners.",
    category: "General"
  },
  {
    id: "faq-6",
    question: "How long does a typical implant treatment take?",
    answer: "The active placement of the implant takes about 30 to 45 minutes per implant. After a healing period of 2 to 3 months (where the implant fuses with the bone), the premium custom porcelain/zirconia crown is mounted.",
    category: "Treatments"
  }
];

export const TREATMENT_JOURNEY = [
  {
    step: "01",
    title: "Detailed Consultation",
    description: "We perform a thorough digital examination of your oral cavity, taking intraoral scans or x-rays as required."
  },
  {
    step: "02",
    title: "Precision Diagnosis",
    description: "Our specialists analyze the findings to identify root causes of the pain or cosmetic dental issues."
  },
  {
    step: "03",
    title: "Personalized Treatment Plan",
    description: "You receive a custom plan detailing procedure phases, alternative options, clear timeline, and final cost."
  },
  {
    step: "04",
    title: "Comfort-First Procedure",
    description: "We carry out the therapy utilizing advanced sterilizations, modern tech, and painless local anesthetics."
  },
  {
    step: "05",
    title: "Follow-up & Preventative Care",
    description: "We guide you through the recovery protocols and schedule periodic checks to ensure lasting comfort."
  }
];
