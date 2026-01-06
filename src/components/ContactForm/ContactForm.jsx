import { useState } from 'react';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    }, 1000);
  };

  return (
    <div className="bg-white shadow-lg p-8 relative">
      <div className="contact-wrapper">
        <div className="contact-items">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Get in touch!</h3>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-clt">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                  className="w-full p-4 border border-gray-200 rounded text-base font-inherit transition-colors bg-pink-50/50 focus:outline-none focus:border-blue-400 focus:bg-white"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-clt">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  required
                  className="w-full p-4 border border-gray-200 rounded text-base font-inherit transition-colors bg-pink-50/50 focus:outline-none focus:border-blue-400 focus:bg-white"
                />
              </div>
              <div className="form-clt">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                  className="w-full p-4 border border-gray-200 rounded text-base font-inherit transition-colors bg-pink-50/50 focus:outline-none focus:border-blue-400 focus:bg-white"
                />
              </div>
            </div>
            <div className="form-clt">
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="write message . ."
                rows={6}
                required
                className="w-full p-4 border border-gray-200 rounded text-base font-inherit transition-colors bg-pink-50/50 resize-y min-h-[150px] focus:outline-none focus:border-blue-400 focus:bg-white"
              />
            </div>
            {submitStatus === 'success' && (
              <div className="p-4 bg-green-100 text-green-800 rounded border border-green-200">
                Thank you! Your message has been sent successfully.
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="p-4 bg-red-100 text-red-800 rounded border border-red-200">
                Something went wrong. Please try again.
              </div>
            )}
            <div className="md:w-7/12">
              <button
                type="submit"
                disabled={isSubmitting}
                className="theme-btn bg-blue-400 hover:bg-blue-500 text-white font-semibold py-4 px-8 rounded transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send message'}
                <i className="fas fa-long-arrow-right"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

