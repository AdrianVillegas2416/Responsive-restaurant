import { useState, useEffect } from 'react';

const ReservationModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({
    name: '', phone: '', date: '', time: '', party_size: '2', notes: ''
  });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch('http://localhost:3001/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, party_size: Number(form.party_size) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setStatus('success');
      setForm({ name: '', phone: '', date: '', time: '', party_size: '2', notes: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message);
    }
  };

  const handleClose = () => {
    setStatus('idle');
    setErrorMsg('');
    onClose();
  };

  if (!isOpen) return null;

  // Minimum date = today
  const today = new Date().toISOString().split('T')[0];

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-nobu-black/85 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-nobu-dark border border-nobu-gold/25 shadow-2xl shadow-nobu-gold/10 animate-[fadeUp_0.3s_ease]">
        {/* Gold top accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-nobu-gold to-transparent" />

        {/* Header */}
        <div className="text-center pt-10 pb-6 px-8 border-b border-nobu-grey/30">
          <p className="text-nobu-gold text-[1.1rem] tracking-[0.3em] uppercase font-light mb-2">
            Golden Era Restaurant
          </p>
          <h2 className="text-[2.8rem] font-serif text-nobu-cream">Reserve a Table</h2>
        </div>

        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-nobu-cream/40 hover:text-nobu-gold transition-colors text-[2rem] leading-none"
        >
          ×
        </button>

        <div className="px-8 py-8">
          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="text-nobu-gold text-[4rem] mb-4">✦</div>
              <h3 className="text-[2.2rem] font-serif text-nobu-cream mb-3">Reservation Received!</h3>
              <p className="text-[1.3rem] text-nobu-cream/60 font-light mb-2">
                Thank you, <span className="text-nobu-gold">{form.name || 'valued guest'}</span>.
              </p>
              <p className="text-[1.3rem] text-nobu-cream/60 font-light mb-8">
                We'll confirm your booking at <b className="text-nobu-cream">{form.phone}</b>.
              </p>
              <button
                onClick={handleClose}
                className="px-10 py-3 bg-nobu-gold text-nobu-black text-[1.2rem] tracking-widest uppercase font-medium hover:bg-nobu-light-gold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-nobu-gold/30"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name */}
              <div>
                <label className="block text-[1.2rem] text-nobu-cream/60 uppercase tracking-widest mb-2 font-light">
                  Full Name <span className="text-nobu-gold">*</span>
                </label>
                <input
                  type="text" name="name" required
                  value={form.name} onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-nobu-black border border-nobu-grey/50 text-nobu-cream text-[1.4rem] font-light px-4 py-3 outline-none focus:border-nobu-gold/60 transition-colors placeholder:text-nobu-cream/20"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[1.2rem] text-nobu-cream/60 uppercase tracking-widest mb-2 font-light">
                  Contact Number <span className="text-nobu-gold">*</span>
                </label>
                <input
                  type="tel" name="phone" required
                  value={form.phone} onChange={handleChange}
                  placeholder="506-000-0000"
                  className="w-full bg-nobu-black border border-nobu-grey/50 text-nobu-cream text-[1.4rem] font-light px-4 py-3 outline-none focus:border-nobu-gold/60 transition-colors placeholder:text-nobu-cream/20"
                />
              </div>

              {/* Date + Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[1.2rem] text-nobu-cream/60 uppercase tracking-widest mb-2 font-light">
                    Date <span className="text-nobu-gold">*</span>
                  </label>
                  <input
                    type="date" name="date" required min={today}
                    value={form.date} onChange={handleChange}
                    className="w-full bg-nobu-black border border-nobu-grey/50 text-nobu-cream text-[1.4rem] font-light px-4 py-3 outline-none focus:border-nobu-gold/60 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[1.2rem] text-nobu-cream/60 uppercase tracking-widest mb-2 font-light">
                    Time <span className="text-nobu-gold">*</span>
                  </label>
                  <select
                    name="time" required
                    value={form.time} onChange={handleChange}
                    className="w-full bg-nobu-black border border-nobu-grey/50 text-nobu-cream text-[1.4rem] font-light px-4 py-3 outline-none focus:border-nobu-gold/60 transition-colors"
                  >
                    <option value="">Select</option>
                    {['4:00 PM','4:30 PM','5:00 PM','5:30 PM','6:00 PM','6:30 PM',
                      '7:00 PM','7:30 PM','8:00 PM','11:00 AM','11:30 AM',
                      '12:00 PM','12:30 PM','1:00 PM','1:30 PM','2:00 PM',
                      '2:30 PM','3:00 PM','3:30 PM'].sort().map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Party size */}
              <div>
                <label className="block text-[1.2rem] text-nobu-cream/60 uppercase tracking-widest mb-2 font-light">
                  Party Size
                </label>
                <select
                  name="party_size"
                  value={form.party_size} onChange={handleChange}
                  className="w-full bg-nobu-black border border-nobu-grey/50 text-nobu-cream text-[1.4rem] font-light px-4 py-3 outline-none focus:border-nobu-gold/60 transition-colors"
                >
                  {[1,2,3,4,5,6,7,8].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
                  ))}
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-[1.2rem] text-nobu-cream/60 uppercase tracking-widest mb-2 font-light">
                  Notes <span className="text-nobu-cream/30">(optional)</span>
                </label>
                <textarea
                  name="notes" rows={2}
                  value={form.notes} onChange={handleChange}
                  placeholder="Allergies, special requests..."
                  className="w-full bg-nobu-black border border-nobu-grey/50 text-nobu-cream text-[1.4rem] font-light px-4 py-3 outline-none focus:border-nobu-gold/60 transition-colors placeholder:text-nobu-cream/20 resize-none"
                />
              </div>

              {/* Error */}
              {status === 'error' && (
                <p className="text-red-400 text-[1.2rem]">⚠ {errorMsg}</p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="mt-2 w-full py-4 bg-nobu-gold text-nobu-black text-[1.3rem] tracking-widest uppercase font-medium transition-all duration-300 hover:bg-nobu-light-gold hover:-translate-y-1 hover:shadow-xl hover:shadow-nobu-gold/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Submitting...' : 'Confirm Reservation'}
              </button>

              <p className="text-center text-[1.1rem] text-nobu-cream/30 font-light -mt-2">
                Or call us: <a href="tel:5065326886" className="text-nobu-gold hover:text-nobu-light-gold transition-colors">506-532-6886</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservationModal;
