export default function Home() {
  return (
    <main style={{ fontFamily: 'Arial, sans-serif', lineHeight: '1.6', padding: '20px', background: '#f4f4f9' }}>
      
      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#333' }}>Shoaib - Full Stack Developer</h1>
        <p style={{ color: '#555', fontSize: '18px' }}>Building modern and responsive web applications</p>
      </header>

      {/* About Section */}
      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ color: '#222' }}>About Me</h2>
        <p>I am Shoaib, a passionate Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies. I love turning ideas into reality through clean and efficient code.</p>
      </section>

      {/* Skills Section */}
      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ color: '#222' }}>Skills</h2>
        <ul>
          <li>JavaScript / TypeScript</li>
          <li>React & Next.js</li>
          <li>Node.js & Express</li>
          <li>Database: MongoDB / MySQL</li>
          <li>HTML, CSS, Tailwind (if needed)</li>
        </ul>
      </section>

      {/* Projects Section */}
      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ color: '#222' }}>Projects</h2>
        <ul>
          <li>Portfolio Website - React & Next.js</li>
          <li>E-commerce Platform - Full Stack</li>
          <li>Task Management App - Node.js & MongoDB</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ color: '#222' }}>Contact Me</h2>
        <p>Email: shoaib@example.com</p>
        <p>Phone: +92-300-1234567</p>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '20px 0', borderTop: '1px solid #ccc', color: '#777' }}>
        © 2025 Shoaib. All rights reserved.
      </footer>

    </main>
  );
}
