export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamically map Lucide icons
  category: 'General' | 'Cosmetic' | 'Surgical' | 'Pediatric' | 'Orthodontics';
  duration: string;
  benefits: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  content: string;
  date: string;
  treatment: string;
  avatarUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Treatments' | 'Appointments' | 'Emergency';
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  description: string;
  iconName: string;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  education: string;
  image: string;
  availableDays: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  email?: string;
  serviceId: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}
