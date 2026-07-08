import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Procedure } from './components/Procedure';
import { Stats } from './components/Stats';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { ContactAndBooking } from './components/ContactAndBooking';
import { MyBookings } from './components/MyBookings';
import { Footer } from './components/Footer';
import { Appointment } from './types';

export default function App() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isBookingsOpen, setIsBookingsOpen] = useState(false);

  // Load appointments from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('global_dental_appointments');
    if (saved) {
      try {
        setAppointments(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse appointments:", err);
      }
    }
  }, []);

  // Save to localStorage when appointments state updates
  const saveAppointments = (updated: Appointment[]) => {
    setAppointments(updated);
    localStorage.setItem('global_dental_appointments', JSON.stringify(updated));
  };

  const handleAddAppointment = (newAppt: Appointment) => {
    const updated = [newAppt, ...appointments];
    saveAppointments(updated);
  };

  const handleCancelAppointment = (id: string) => {
    const updated = appointments.filter(appt => appt.id !== id);
    saveAppointments(updated);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col antialiased text-slate-800">
      
      {/* Premium Header */}
      <Header
        onOpenBookings={() => setIsBookingsOpen(true)}
        bookingCount={appointments.length}
      />

      {/* Main Sections */}
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Procedure />
        <Stats />
        <Testimonials />
        <FAQ />
        <ContactAndBooking onAddAppointment={handleAddAppointment} />
      </main>

      {/* Premium Footer */}
      <Footer />

      {/* Slide-over local Visits Manager Drawer */}
      <MyBookings
        isOpen={isBookingsOpen}
        onClose={() => setIsBookingsOpen(false)}
        appointments={appointments}
        onCancelAppointment={handleCancelAppointment}
      />

    </div>
  );
}
