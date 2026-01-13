import { MdEmail } from "react-icons/md";
import { FaGithub, FaLinkedin, FaFileAlt,FaWhatsapp } from "react-icons/fa";
function Contact() {
  return (
    <section
      id="contact"
      className="px-6 py-8 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto text-center">

        {/* Section Header */}
        <h2 className="text-3xl font-bold">Contact</h2>
            {/* CTA */}
        <div className="mt-6 text-center">
          <h3 className="text-2xl font-semibold mb-4">
            Let’s build meaningful, real-world solutions together.
          </h3>
          <p className="text-zinc-400 max-w-xl mx-auto mb-6">
            I’m always open to discussing new projects, creative ideas,
            or opportunities to collaborate.
          </p>
          <a
            href="#contact"
            className="inline-block px-6 rounded-xl
                       bg-primary text-black font-medium
                       hover:opacity-90 transition"  >
            Get in Touch
          </a>
        </div>
 {/* Contact Links */}
        <div className="flex flex-col sm:flex-row justify-center gap-6">

  <a
    href="mailto:maheshkhatri2058@gmail.com"
    className="flex items-center gap-2 px-6 py-3
               border border-zinc-800 rounded-lg text-sm
               hover:border-primary hover:text-white transition"
  >
    <MdEmail className="text-lg" />
    Email
  </a>

  <a
    href="https://github.com/maheshkhatri2058"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 px-6 py-3
               border border-zinc-800 rounded-lg text-sm
               hover:border-primary hover:text-white transition"
  >
    <FaGithub className="text-lg" />
    GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/mahesh-khatri-82295622a/"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 px-6 py-3
               border border-zinc-800 rounded-lg text-sm
               hover:border-primary hover:text-white transition"
  >
    <FaLinkedin className="text-lg" />
    LinkedIn
  </a>
  <a
  href="https://wa.me/916362624397"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-6 py-3
             border border-zinc-800 rounded-lg text-sm
             hover:border-green-500 hover:text-green-500 transition"
>
  <FaWhatsapp className="text-lg" />
  WhatsApp
</a>

</div>

      </div>
    </section>
  );
}

export default Contact;
