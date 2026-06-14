import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  // FIX: Initialize useRef with null to satisfy TypeScript
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // FIX: Added type for event 'e'
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  // FIX: Added type for event 'e'
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Kamashwara",
          from_email: form.email,
          to_email: import.meta.env.VITE_APP_EMAILJS_RECIEVER,
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error("Full EmailJS Error:", JSON.stringify(error, null, 2));
          console.error("Error keys:", Object.keys(error));
          alert(`Something went wrong. Check console for details.`);
        }
      );
  };

  return (
    <div
      className={`xl:mt-12 flex lg:flex-row flex-col-reverse gap-8 lg:gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] min-w-0 bg-black-100 p-4 sm:p-6 md:p-8 rounded-2xl w-full'
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className='mt-8 sm:mt-12 flex flex-col gap-6 sm:gap-8'
        >
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder="What's your good name?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium input-glow'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Email</span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder="What's your web address?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium input-glow'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Message</span>
            <textarea
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='What you want to say?'
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium input-glow'
            />
          </label>

          <button
            type='submit'
            className='bg-tertiary py-3 px-8 rounded-xl outline-none w-full sm:w-fit text-white font-bold shadow-md shadow-primary btn-gradient min-h-[44px]'
          >
            {loading ? "Sending..." : "Send"}
          </button>

          {/* WhatsApp Button */}
          <div className="mt-4 border-t border-gray-700 pt-6">
            <p className="text-white font-medium mb-4 text-[16px]">Or chat directly on WhatsApp:</p>
            <a
              href="https://wa.me/919444108614"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1ebd59] py-3 px-6 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#25D366]/30"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c1.001.572 2.135.893 3.322.893 3.179 0 5.767-2.587 5.767-5.766.001-3.187-2.575-5.77-5.767-5.776zm6.866 5.766c0 3.792-3.085 6.877-6.877 6.877a6.845 6.845 0 0 1-3.527-.976L4 19l1.171-4.276a6.859 6.859 0 0 1-.958-3.538c.002-3.793 3.09-6.877 6.877-6.877 3.793 0 6.877 3.085 6.877 6.877z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>

        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='flex-1 w-full min-h-[280px] sm:min-h-[350px] md:min-h-[450px] lg:min-h-[500px] h-[300px] sm:h-[350px] md:h-[500px]'
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");