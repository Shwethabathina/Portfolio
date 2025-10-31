import React, { Suspense, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF, Stars, Text } from "@react-three/drei";
import * as THREE from "three";

// 3D Model
function GauntletModel({ onFullZoom }) {
  const { scene } = useGLTF("/gauntlet.glb");
  const ref = useRef();
  const { camera } = useThree();
  const [zoomed, setZoomed] = useState(false);

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.1;
  });

  useFrame(() => {
    const distance = camera.position.distanceTo(new THREE.Vector3(0, 0, 0));
    if (distance <= 4 && !zoomed) {
      setZoomed(true);
      onFullZoom(true);
    } else if (distance > 4 && zoomed) {
      setZoomed(false);
      onFullZoom(false);
    }
  });

  return <primitive ref={ref} object={scene} scale={3} position={[0, -2, 0]} />;
}

// Title Text
function TitleText({ visible }) {
  if (!visible) return null;
  return (
    <Text position={[0, 5, 0]} fontSize={1} anchorX="center" anchorY="middle" color="#FF69B4">
      Zoom in to explore my portfolio
      <meshStandardMaterial color="#FF69B4" emissive="#FF69B4" emissiveIntensity={2} />
    </Text>
  );
}

// Portfolio Buttons
function PortfolioButtons({ visible, onSelect }) {
  if (!visible) return null;

  const buttons = [
    "About",
    "Experience",
    "Skills",
    "Resume",
    "Projects",
    "Certifications",
    "Connect with Me",
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: "5%",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "30px",
        zIndex: 20,
        pointerEvents: "auto",
      }}
    >
      {buttons.map((label) => (
        <button
          key={label}
          onClick={() => onSelect(label)}
          style={{
            padding: "10px 22px",
            borderRadius: "30px",
            border: "none",
            background: "rgba(10, 10, 10, 0.98)",
            color: "#FF69B4",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
            boxShadow: "0 0 10px #FF69B4",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "scale(1.1)";
            e.target.style.boxShadow = "0 0 15px #FF1493";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)";
            e.target.style.boxShadow = "0 0 10px #FF69B4";
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

// Info Panel
function InfoPanel({ selected, visible }) {
  if (!selected || !visible) return null;

  const projects = [
    "The Bot is on Fire",
    "Space Rats",
    "Localization, Utility, ML, and You",
    "Face Recognition Attendance System",
    "Phishing Aware: Neuro-Fuzzy Anti-Phishing",
    "Feminine Impunity – Women Safety App",
    "Steganography Using LSB",
    "SmartChat: ChatGPT Integration in WhatsApp",
    "Calories Burnt Prediction (Machine Learning)",
    "Enhancing Road Safety (CNN)",
  ];

  const contentMap = {
    About: (
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          gap: "40px",
          maxWidth: "800px",
          color: "#FF69B4",
        }}
      >
        <div>
          <img
            src="/shwe.jpg"
            alt="Shweatha BM"
            style={{
              width: 180,
              height: 180,
              borderRadius: "50%",
              border: "3px solid #FF69B4",
            }}
          />
        </div>
        <div style={{ flex: 1, fontSize: "16px", lineHeight: "1.6" }}>
          <h2>About Me</h2>
          <p>
            I’m a graduate student in Computer Science, passionate about the intersection of
            Artificial Intelligence and Cybersecurity. My goal is to build intelligent, secure,
            and robust digital systems that solve real-world problems, leveraging my skills in
            Python, Java, TensorFlow, and React.js.
          </p>

          <h2>Education</h2>
          <p>
            <strong>Rutgers University – New Brunswick, NJ</strong>
            <br />
            Master of Science in Computer Science | Jan 2025 – Present
            <br />
            GPA: 3.83/4.0
          </p>
          <p>
            <strong>R.M.D. Engineering College – Chennai, India</strong>
            <br />
            Bachelor of Engineering in Computer Science | Nov 2020 – Jun 2024
            <br />
            GPA: 9.24/10
          </p>
        </div>
      </div>
    ),

    Experience: (
      <div
        style={{
          fontSize: "16px",
          color: "#FF69B4",
          lineHeight: "1.6",
          textAlign: "left",
          maxWidth: "800px",
        }}
      >
        <h2>Experience</h2>
        <p>
          <strong>Rutgers Democracy Lab, Eagleton Institute of Politics</strong>
          <br />
          <em>Website Developer</em>
          <br />
          New Brunswick, NJ | Sept 2025 – Present
          <br />• Developing and maintaining Drupal-based websites using HTML, CSS, JavaScript, and
          MySQL to support university research initiatives.
          <br />• Improved UI/UX and implemented responsive, user-friendly features.
        </p>

        <p>
          <strong>Rutgers University</strong>
          <br />
          <em>TA – Grader, CS213 Software Methodology</em>
          <br />• Assisted in creating instructional materials and assignments for the Java Software
          Methodology course.
          <br />• Graded undergraduate projects to evaluate understanding and application of
          programming concepts.
        </p>

        <p>
          <strong>Edu-Ideal Academy</strong>
          <br />
          <em>Computer Science Trainer</em>
          <br />• Tutored students in programming, OOP, and data structures & algorithms.
          <br />• Designed interactive exercises and projects to strengthen problem-solving skills.
        </p>

        <p>
          <strong>The Website Makers</strong>
          <br />
          <em>Web Development Intern</em>
          <br />• Built responsive e-commerce websites using React.js, Node.js, and REST APIs.
          <br />• Implemented dynamic components and database integration for scalable applications.
        </p>
      </div>
    ),

    Skills: (
  <div style={{ fontSize: "16px", color: "#FF69B4", lineHeight: "1.6", textAlign: "left", maxWidth: "800px" }}>
    <h2>Skills</h2>
    <p><strong>Programming Languages:</strong> Python, C, C++, Java, SQL, HTML/CSS</p>
    <p><strong>Frameworks & Libraries:</strong> TensorFlow, PyTorch, OpenCV, Scikit-learn, Spring Boot, Bootstrap</p>
    <p><strong>Web & App Development:</strong> React.js, Node.js, REST APIs, Android Studio</p>
    <p><strong>Data Analysis & Visualization:</strong> Pandas, NumPy, Matplotlib, Seaborn, Tableau, Power BI</p>
    <p><strong>Cloud & DevOps:</strong> AWS, GCP, Git</p>
    <p><strong>Tools & Platforms:</strong> MySQL, Figma, Drupal, Adobe Creative Suite, IntelliJ IDEA, PyCharm, Eclipse, Jupyter Notebooks</p>
  </div>
),


       Resume: (
      <div style={{ textAlign: "center" }}>
        <h2>My Resume</h2>
        <iframe
          src="/Shweatha_Resume.pdf"
          title="Shweatha Resume"
          style={{
            width: "100%",
            height: "500px",
            border: "2px solid #FF69B4",
            borderRadius: "10px",
            boxShadow: "0 0 15px #FF69B4",
          }}
        ></iframe>
        <p style={{ marginTop: "10px" }}>
          <a
            href="/Shweatha_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#FF69B4",
              textDecoration: "underline",
              fontWeight: "bold",
            }}
          >
            View Full PDF
          </a>
        </p>
      </div>
    ),


    Projects: (
  <div
    style={{
      display: "flex",
      gap: "20px",
      padding: "10px",
      justifyContent: "flex-start",
      alignItems: "flex-start",
      maxWidth: "100%",
      overflowX: "scroll", // allow scroll but hide scrollbar
      msOverflowStyle: "none", // IE 10+
      scrollbarWidth: "none", // Firefox
    }}
    ref={(el) => {
      if (el) {
        el.style.overflow = "hidden"; // hide scrollbar in Chrome/Safari
        setTimeout(() => (el.style.overflowX = "auto"), 0); // re-enable horizontal scroll
      }
    }}
  >
    {[
      {
        title: "The Bot is on Fire",
        desc: "Developed AI bots with BFS and Dijkstra-based fire risk prediction to navigate a dynamic fire-prone spaceship, optimizing pathfinding and survival under uncertainty.",
        link: "https://github.com/Shwethabathina/AI_PROJECT-Fire-and-Bot",
      },
      {
        title: "Space Rats",
        desc: "Implemented belief-based and utility-driven bots using probabilistic reasoning and sensor feedback to locate and catch a moving target in a dynamic 30×30 grid environment.",
        link: "https://github.com/Shwethabathina/AI_PROJECT-SpaceRats",
      },
      {
        title: "Localization, Utility, ML, and You",
        desc: "Implemented a belief-set framework with neural cost estimators enabling a robot to localize on a 30×30 maze grid using silent move feedback, enhancing efficiency through learned lookahead strategies.",
        link: "https://github.com/Shwethabathina/AI_PROJECT-Localization-Utility-ML-and-You",
      },
      {
        title: "Face Recognition Attendance System",
        desc: "Created an advanced system utilising Python for real-time database management and facial recognition, revolutionising student attendance tracking with seamless integration of biometric technology.",
        link: "https://github.com/Shwethabathina/face-recognition-based-attendance-system-using-realtime-db",
      },
      {
        title: "Phishing Aware: Neuro-Fuzzy Anti-Phishing",
        desc: "Implemented a neuro-fuzzy approach in Java to bolster cybersecurity on fog networks for e-commerce platforms, mitigating phishing risks through advanced technological strategies.",
        link: "https://github.com/Shwethabathina/Phishing-Aware-Neuro-Fuzzy-Anti-Phishing-System-",
      },
      {
        title: "Calories Burnt Prediction (Machine Learning)",
        desc: "Developed a machine learning model for predicting calories burned using Python, demonstrating proficiency in predictive modeling and data analysis techniques.",
        link: "https://github.com/Shwethabathina/Calories-Burnt-Prediction"
      },
       {
        title: "Enhancing Supply Chain Management Efficiency through 4PL Integratiocn: Leveraging Recent Technological Advancements",
        desc: "Published in the INCET International Conference proceedings (Scopus-indexed)",
        link:  "https://www.researchgate.net/publication/382605039_Enhancing_Supply_Chain_Management_Efficiency_Through_4PL_Integration_Leveraging_Recent_Technological_Advancement",
      },
      
      {
        title: "Feminine Impunity – Women Safety App",
        desc: "Developed the Feminine Impunity woman safety application to enhance security measures for women, with real-time location tracking, emergency alerts, and AI-based threat detection.",
      },
      {
        title: "Steganography Using LSB",
        desc: "Hid data within digital images using the Least Significant Bit (LSB) technique, ensuring covert communication while preserving image integrity.",
      },
      {
        title: "SmartChat: ChatGPT Integration in WhatsApp",
        desc: "Integrated ChatGPT into WhatsApp to enhance conversational experiences with AI capabilities for intuitive and responsive interactions within the messaging platform.",
      },
     
      ].map((proj, index) => (
      <div
        key={index}
        style={{
          minWidth: "300px",
          maxWidth: "300px",
          height: "200px",
          background: "rgba(223, 209, 209, 0.1)",
          borderRadius: "15px",
          boxShadow: "0 0 10px #FF69B4",
          padding: "15px",
          color: "#ebdbdbff",
          textAlign: "center",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <strong style={{ fontSize: "16px", marginBottom: "10px" }}>{proj.title}</strong>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <span>{proj.desc}</span>
        </div>

        {proj.link && (
          <a
            href={proj.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginTop: "10px",
              textDecoration: "none",
              background: "#FF69B4",
              color: "#fff",
              padding: "6px 12px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: "bold",
              transition: "background 0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#ff85c1")}
            onMouseOut={(e) => (e.target.style.background = "#FF69B4")}
          >
            Visit
          </a>
        )}
      </div>
    ))}
  </div>
),

Certifications: (
  <div
    style={{
      textAlign: "center",
      color: "#FF69B4",
      padding: "30px 20px",
      maxHeight: "70vh",
      overflowY: "scroll",
      overflowX: "hidden",
      scrollbarWidth: "none", // Firefox
      msOverflowStyle: "none", // IE 10+
    }}
  >
    <h2 style={{ marginBottom: "30px" }}>Certifications</h2>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)", // 2 items per row
        gap: "25px",
        justifyItems: "center",
      }}
    >
      {[
        { title: "Google Analytics Certification", img: "/Certifications/GoogleAnalytics.png" },
        { title: "Google Cloud Certification", img: "/Certifications/GoogleCloud.png" },
        { title: "Wipro Java Fullstack Certification", img: "/Certifications/wipro.png" },
        { title: "Guvi Python Certification", img: "/Certifications/Guvipython.png" },
        { title: "Java Certification", img: "/Certifications/Java.png" },
        { title: "JDBC Certification", img: "/Certifications/JDBC.png" },
        { title: "C++ Certification", img: "/Certifications/cpp.png" },
        { title: "NPTEL Certification - Design and Analysis", img: "/Certifications/Nptel.png" },
        { title: "NPTEL CertificatION - DBMS", img: "/Certifications/NPTEL1.png" },
      
        
      ].map((cert, index) => (
        <div
          key={index}
          style={{
            width: "220px",
            height: "250px",
            borderRadius: "15px",
            overflow: "hidden",
            boxShadow: "0 0 15px #FF69B4",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            transition: "transform 0.3s, box-shadow 0.3s",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 0 25px #ff85c1";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 0 15px #FF69B4";
          }}
          onClick={() => window.open(cert.img, "_blank")}
        >
          <img
            src={cert.img}
            alt={cert.title}
            style={{ width: "100%", height: "180px", objectFit: "cover" }}
          />
          <p style={{ fontSize: "14px", color: "#fff", margin: "10px 0", textAlign: "center" }}>
            {cert.title}
          </p>
        </div>
      ))}
    </div>

    {/* Hide scrollbar for Webkit browsers */}
    <style>
      {`
        div::-webkit-scrollbar {
          display: none;
        }
      `}
    </style>
  </div>
),


"Connect with Me": (
      <div style={{ fontSize: "16px", color: "#FF69B4", lineHeight: "1.6" }}>
        <h2>Connect with Me</h2>
        <p>
          I’d love to collaborate or discuss AI & Cybersecurity. Reach me at:{" "}
          <a
            href="mailto:sb2808@scarletmail.rutgers.edu"
            style={{ color: "#FF69B4", textDecoration: "underline" }}
          >
            sb2808@scarletmail.rutgers.edu
          </a>
        </p>
      </div>
    ),
  };

  return (
    <div
      style={{
        position: "absolute",
        top: "58%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: "rgba(0,0,0,0.3)",
        padding: "30px 40px",
        borderRadius: "15px",
        color: "#FF69B4",
        fontSize: "16px",
        textAlign: "center",
        boxShadow: "0 0 25px #FF69B4",
        maxWidth: "900px",
        maxHeight: "80vh",
        overflowY: "auto",
        zIndex: 15,
      }}
    >
      {contentMap[selected]}
    </div>
  );
}

// Social Links Panel
function SocialLinks({ visible }) {
  if (!visible) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: "40%",
        right: "4%",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
        zIndex: 20,
        alignItems: "center",
      }}
    >
      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/shweatha-bathina-6a796b266"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="#ff69b4"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          style={{ filter: "drop-shadow(0 0 8px #ff69b4)" }}
        >
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 
          2.239 5 5 5h14c2.761 0 5-2.239 
          5-5v-14c0-2.761-2.239-5-5-5zm-11.5 
          19h-3v-10h3v10zm-1.5-11.268c-.966 
          0-1.75-.79-1.75-1.764s.784-1.764 
          1.75-1.764 1.75.79 1.75 
          1.764-.784 1.764-1.75 
          1.764zm13.5 11.268h-3v-5.604c0-1.337-.025-3.06-1.865-3.06-1.868 
          0-2.155 1.46-2.155 2.966v5.698h-3v-10h2.879v1.367h.041c.401-.761 
          1.379-1.561 2.841-1.561 3.039 
          0 3.6 2.002 3.6 4.604v5.59z" />
        </svg>
      </a>

      {/* GitHub */}
      <a
        href="https://github.com/Shwethabathina"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="#ff69b4"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          style={{ filter: "drop-shadow(0 0 8px #ff69b4)" }}
        >
          <path d="M12 0a12 12 0 00-3.793 23.398c.6.111.82-.26.82-.577 
          0-.285-.01-1.04-.016-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.75.083-.735.083-.735 
          1.205.085 1.84 1.238 1.84 1.238 1.07 1.834 2.807 1.304 
          3.492.997.108-.787.418-1.305.76-1.605-2.665-.304-5.467-1.332-5.467-5.93 
          0-1.31.47-2.382 1.236-3.221-.124-.303-.536-1.523.117-3.176 
          0 0 1.008-.322 3.3 1.23a11.5 11.5 0 016.006 0c2.29-1.552 
          3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 
          3.176.77.839 1.235 1.911 1.235 3.221 0 
          4.61-2.807 5.624-5.479 5.921.43.372.823 
          1.103.823 2.222 0 1.604-.015 2.898-.015 
          3.293 0 .32.217.694.825.576A12.003 12.003 0 
          0012 0z" />
        </svg>
      </a>
    </div>
  );
}

// Main Component
export default function Gauntlet() {
  const [selected, setSelected] = useState("About");
  const [buttonsVisible, setButtonsVisible] = useState(false);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundColor: "black",
        position: "relative",
      }}
    >
      <Canvas camera={{ position: [0, 2, 15], fov: 50 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={0} />
         <pointLight position={[-5, 5, 5]} intensity={1} color="#FF69B4" />
        <Stars radius={100} depth={50} count={5000} factor={3.5} saturation={0} fade />
        <Suspense fallback={null}>
          <GauntletModel onFullZoom={setButtonsVisible} />
          <TitleText visible={!buttonsVisible} />
        </Suspense>
        <OrbitControls enableZoom enableRotate />
      </Canvas>

      <PortfolioButtons visible={buttonsVisible} onSelect={setSelected} />
      <InfoPanel selected={selected} visible={buttonsVisible} />
      <SocialLinks visible={buttonsVisible} />
    </div>
  );
}  