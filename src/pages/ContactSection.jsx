import { FaPhone, FaEnvelope, FaFacebook, FaInstagram, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section className=" py-16" id="contact">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-white text-center mb-4">Contact & Consultation</h2>
        <p className="text-center text-gray-200 mb-12">We’re here to help! Reach out for personalized tree care advice or to schedule a consultation.</p>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div className="bg-base-100 p-8 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold text-green-700 mb-4">Send Us a Message</h3>
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full bg-base-100 p-3 border border-gray-300 rounded-lg" />
              <input type="email" placeholder="Your Email" className="w-full bg-base-100 p-3 border border-gray-300 rounded-lg" />
              <textarea placeholder="Your Message" rows="5" className="w-full bg-base-100 p-3 border border-gray-300 rounded-lg"></textarea>
              <button type="submit" className="btn btn-primary text-white px-6 py-3 rounded-lg hover:bg-green-800">
                Send Message
              </button>
            </form>
          </div>

          {/* Info & Map */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="bg-base-100 p-6 rounded-2xl shadow-md">
              <h4 className="text-lg font-bold text-green-700 mb-4">Contact Information</h4>
              <div className="flex items-center mb-3 text-gray-500">
                <FaPhone className="mr-2 text-green-700" /> <span>+880 1234 567 890</span>
              </div>
              <div className="flex items-center mb-3 text-gray-500">
                <FaEnvelope className="mr-2 text-green-700" /> <span>info@greenheaven.com</span>
              </div>
              <div className="flex items-center mb-3 text-gray-500">
                <FaFacebook className="mr-2 text-green-700" /> <span>/greenheaven</span>
              </div>
              <div className="flex items-center mb-3 text-gray-500">
                <FaInstagram className="mr-2 text-green-700" /> <span>@greenheaven.trees</span>
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-base-100 p-6 rounded-2xl shadow-md">
              <h4 className="text-lg font-bold text-green-700 mb-4">Office Hours</h4>
              <div className="flex items-center text-gray-500">
                <FaClock className="mr-2 text-green-700" />
                <span className="text-gray-500">Sun–Thu: 9:00 AM – 6:00 PM</span>
              </div>
              <div className="text-gray-500 pl-6">Friday–Saturday: Closed</div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-md">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902101531716!2d90.39112761536345!3d23.750876894700204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b85bdc0f19f1%3A0x16b8de881dcff0e2!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sbd!4v1685540646105!5m2!1sen!2sbd"
                width="100%"
                height="250"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
