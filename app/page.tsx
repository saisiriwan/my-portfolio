import React from 'react';
import { Mail, Phone, Linkedin, Github, ExternalLink } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-slate-900 py-10 px-4 sm:px-6 lg:px-8 font-sans print:bg-white print:py-0">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden print:shadow-none print:rounded-none">
        
        {/* Header Section */}
        <header className="bg-slate-900 text-white py-10 px-8 sm:px-12 print:bg-white print:text-black print:pb-4 print:pt-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">
            Siriwan Phoksanit <span className="text-xl font-medium text-slate-400 print:text-slate-600">(Sai)</span>
          </h1>
          
          <div className="flex flex-wrap gap-4 text-sm sm:text-base text-slate-300 print:text-slate-700">
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>094-127-2227</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={18} />
              <a href="mailto:siriwanphoksanit22@gmail.com" className="hover:text-white print:hover:text-black transition-colors">siriwanphoksanit22@gmail.com</a>
            </div>
            <div className="flex items-center gap-2">
              <Linkedin size={18} />
              <a href="https://linkedin.com/in/siriwan-phoksanit-75489b336" target="_blank" rel="noreferrer" className="hover:text-white print:hover:text-black transition-colors">LinkedIn</a>
            </div>
            <div className="flex items-center gap-2">
              <Github size={18} />
              <a href="https://github.com/saisiriwan" target="_blank" rel="noreferrer" className="hover:text-white print:hover:text-black transition-colors">GitHub/saisiriwan</a>
            </div>
          </div>
        </header>

        {/* Content Section */}
        <div className="px-8 sm:px-12 py-8 space-y-8">
          
          {/* Summary */}
          <section>
            <p className="text-slate-700 leading-relaxed text-lg">
              Mostly focused on <strong>Golang, TypeScript, and React</strong>, specializing in scalable Microservices and Full-stack architecture.
            </p>
          </section>

          <hr className="border-gray-200" />

          {/* Education */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">EDUCATION</h2>
            <div className="mb-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-1">
                <h3 className="text-lg font-bold text-slate-900">Silpakorn University (Sanamchan Campus)</h3>
                <span className="text-slate-600 font-medium">June 2022 - March 2026</span>
              </div>
              <p className="text-slate-700 font-medium mb-1">Bachelor of Science (Information Technology)</p>
              <p className="text-slate-600 text-sm mb-3">
                <span className="font-semibold text-slate-800">Relevant Coursework:</span> Server-side & Client-side Web Programming, DevOps & Cloud Engineering, Web Services & Microservices, System Analysis & Design.
              </p>
              
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 print:bg-transparent print:border-none print:p-0">
                <h4 className="font-semibold text-slate-800 mb-2">Selected Projects:</h4>
                <ul className="list-disc list-outside ml-5 space-y-2 text-slate-700 text-sm">
                  <li>
                    <strong className="text-slate-900">Employee Welfare System:</strong> Translated user requirements into a responsive frontend interface using React (JavaScript), bridging the gap between client needs and technical implementation.
                  </li>
                  <li>
                    <strong className="text-slate-900">E-Commerce Clothing Platform:</strong> Mastered API Security and Microservices Authentication by implementing Keycloak with Golang for secure token management. Acquired skills in System Logging and data exchange via RESTful APIs (JSON) to monitor request traffic and user behavior.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">SKILLS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="mb-2 text-slate-700"><span className="font-bold text-slate-900">Programming Languages:</span> Golang, JavaScript, TypeScript, SQL, Java, Python, C, PHP</p>
                <p className="mb-2 text-slate-700"><span className="font-bold text-slate-900">Web Development:</span> HTML5, CSS3, JavaScript(ES6+), React, TypeScript</p>
                <p className="mb-2 text-slate-700"><span className="font-bold text-slate-900">Frameworks & Libraries:</span> React, Next.js, Go Fiber, Node.js, Flutter, Vue, Tailwind CSS</p>
              </div>
              <div>
                <p className="mb-2 text-slate-700"><span className="font-bold text-slate-900">Database Management:</span> MySQL, PostgreSQL, MongoDB, Oracle</p>
                <p className="mb-2 text-slate-700"><span className="font-bold text-slate-900">DevOps & Tools:</span> Docker, Git, Linux Command Line, Postman</p>
                <p className="mb-2 text-slate-700"><span className="font-bold text-slate-900">Other Skills:</span> Problem-solving, teamwork, adaptability, project management, Self-Learning</p>
                <p className="text-slate-700"><span className="font-bold text-slate-900">Languages:</span> English (B2)</p>
              </div>
            </div>
          </section>

          {/* Work Experiences */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">WORK EXPERIENCES</h2>
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-1">
                <h3 className="text-lg font-bold text-slate-900">Bangkok Web Solution Co., Ltd.</h3>
                <span className="text-slate-600 font-medium">April 2025 – June 2025</span>
              </div>
              <p className="text-blue-600 font-semibold mb-2">Frontend Developer Intern</p>
              <p className="text-slate-700 text-sm mb-3">
                Collaborated with a team of interns and acquired industry best practices under the close mentorship of a Senior.
              </p>
              <ul className="list-disc list-outside ml-5 space-y-2 text-slate-700 text-sm">
                <li><strong className="text-slate-900">Secretariat of the Senate Project</strong> – Designed a User-Centric interface for the data retrieval system, simplifying complex information to ensure accessibility and ease of use for users.</li>
                <li><strong className="text-slate-900">Udon Thani Airport Project</strong> – Responsible for translating UI designs into a fully functional website using HTML, CSS, and JavaScript, ensuring a completely responsive display across all devices.</li>
                <li><strong className="text-slate-900">Code Standardization</strong> – Collaborated with Senior Developers to implement Modular Architecture using PHP functions (includes), organizing code into Clean Code structures for long-term maintainability.</li>
                <li><strong className="text-slate-900">Hybrid Mobile Integration</strong> – Integrated a web view using Flutter, demonstrating versatility in mobile application development.</li>
              </ul>
            </div>
          </section>

          {/* Senior Project */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">SENIOR PROJECT</h2>
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Fitness Trainer’s Client Tracking and Progress Management Platform</h3>
              <p className="text-slate-500 text-sm font-medium mb-3">(Individual Project)</p>
              <ul className="list-disc list-outside ml-5 space-y-2 text-slate-700 text-sm">
                <li><strong className="text-slate-900">Coding & Development:</strong> Architected a scalable backend using Golang, handling complex business logic for trainer-client management.</li>
                <li><strong className="text-slate-900">Database Design:</strong> Designed a normalized Relational Database schema in PostgreSQL to efficiently manage 100+ simulated user records.</li>
                <li><strong className="text-slate-900">Quality Assurance:</strong> Implemented rigorous Unit Testing to ensure system reliability and was free from bugs.</li>
              </ul>
            </div>
          </section>

          {/* Extracurricular Activities */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">EXTRACURRICULAR ACTIVITIES</h2>
            <div>
              <p className="font-semibold text-slate-800 mb-2">Teaching Assistant across 3 core technical courses:</p>
              <ul className="list-disc list-outside ml-5 space-y-2 text-slate-700 text-sm">
                <li><strong className="text-slate-900">Web Technology:</strong> Mentored students in best practices for Responsive Web Design and HTML5/CSS3.</li>
                <li><strong className="text-slate-900">Digital Platform & Infrastructure:</strong> Facilitated labs on Linux CLI, Git branching strategies, and Docker.</li>
                <li><strong className="text-slate-900">Computer Programming Skills II (Java):</strong> Tutored 80+ students on OOP principles, debugging techniques, and complex algorithms.</li>
              </ul>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}