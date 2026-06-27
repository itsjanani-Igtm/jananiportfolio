/**
 * CENTRAL DATA STORE FOR JANANI V. PORTFOLIO
 * ----------------------------------------------------
 * You can easily edit the text, categories, dates, and images here.
 * If you add images to the folders (e.g., assets/certificates/my_certificate.png), 
 * just change the 'image' path below to match your filename.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Janani V",
    title: "ECE Student | Sona College of Technology",
    cgpa: "8.9",
    tagline: "Passionate about Electronics, Communication Systems, and Emerging Technologies.",
    about: "I am an Electronics and Communication Engineering student at Sona College of Technology, holding a solid foundation in digital logic, circuit design, and telecommunications. Driven by high curiosity and technical passion, I actively explore embedded systems, Internet of Things (IoT), and modern signal processors. I am committed to continuous learning, engineering innovation, and solving complex real-world challenges through technology.",
    email: "janani.ece@sonatech.ac.in",
    phone: "",
    linkedin: "https://www.linkedin.com/in/janani-v-1685b5328?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/janani-ece",
    location: "Salem, Tamil Nadu, India"
  },
  
  education: [
    {
      institution: "Sona College of Technology",
      degree: "B.E. in Electronics and Communication Engineering",
      period: "2024 - 2028",
      details: "Pursuing engineering degree with a focus on core electronic architectures, high-frequency communication pathways, and digital signal analysis. Active member of ECE Technical Association.",
      status: "CGPA: 8.9 / 10.0"
    },
    {
      institution: "Jothi Matriculation Higher Secondary School",
      degree: "Higher Secondary Certificate (HSC) & SSLC",
      period: "Completed 2022",
      details: "Solid academic foundation with outstanding performance in Mathematics, Physics, and Computer Science streams.",
      status: "Distinction Graduate"
    }
  ],

  skills: [
    {
      name: "Python",
      level: 90,
      category: "technical",
      icon: "terminal",
      details: "Object-oriented programming, data structures, scripting, and integration logic."
    },
    {
      name: "SQL",
      level: 85,
      category: "technical",
      icon: "database",
      details: "Relational database management, querying, schema design, and data manipulation."
    },
    {
      name: "C Programming",
      level: 85,
      category: "technical",
      icon: "code",
      details: "Embedded systems logic, structure algorithms, memory-mapped I/O controls, modular hardware programming."
    },
    {
      name: "Good Communicator",
      level: 95,
      category: "professional",
      icon: "users",
      details: "Excellent verbal and written communication skills, leading team collaborations and presentations."
    }
  ],

  achievements: [
    {
      title: "Semester 2 Topper",
      subtitle: "Sona College of Technology",
      description: "Achieved the top academic rank (Class Topper) during the second semester of ECE engineering program.",
      icon: "award"
    },
    {
      title: "Speakers Forum Winner",
      subtitle: "Sona Student Speakers Forum",
      description: "Won First Prize in the Sona Student Speakers Forum, demonstrating outstanding presentation, speech, and communication capabilities.",
      icon: "award"
    },
    {
      title: "NPTEL Certifications & IoT",
      subtitle: "NPTEL / Self-Learning",
      description: "Completed NPTEL Design Thinking course and currently advancing skills in Internet of Things (IoT) technologies.",
      icon: "shield"
    },
    {
      title: "Peer Tutor",
      subtitle: "Sona ECE Peer Mentorship",
      description: "Selected as a Peer Tutor to mentor fellow classmates in complex digital logic circuits and ECE coursework.",
      icon: "book"
    },
    {
      title: "National Symposium Participant",
      subtitle: "Technical Symposium",
      description: "Successfully participated in the National Level Technical Symposium, presenting innovative systems research.",
      icon: "zap"
    }
  ],

  projects: [
    {
      title: "Smart Safety Kit for Vehicles",
      image: "assets/projects/safety_kit.png",
      description: "Designed and engineered an integrated smart safety kit for vehicles that monitors driver alertness, detects potential collisions using sensors, and broadcasts real-time safety telemetry and warnings.",
      tech: ["Microcontroller", "Sensors Array", "RF Telemetry", "C Programming"],
      github: "#",
      demo: "#"
    }
  ],

  certificates: [
    {
      id: "cert_acad_excellence",
      title: "Academic Excellence Award - 29th Annual Day",
      category: "Academic Achievements",
      issuer: "Sona College of Technology",
      date: "Apr 2026",
      image: "assets/certificates/cert_acad_excellence.jpg",
      description: "Honored with the Academic Excellence Award during the 29th Annual Day Celebrations in recognition of outstanding academic merits in the Department of Electronics and Communication Engineering (ECE) for the year 2025-26."
    },
    {
      id: "cert_tn_impact",
      title: "TN-IMPACT 2026 - Student Volunteer Appreciation",
      category: "Technical Events",
      issuer: "TANCAM / TIDCO / Dassault Systemes",
      date: "Feb 2026",
      image: "assets/certificates/cert_tn_impact.jpg",
      description: "Awarded Certificate of Appreciation for dedicated service and active involvement as a Student Volunteer for the Tamil Nadu Industry Modernization through Problem-solving and Advanced Creative Tech (TN-IMPACT 2026), conducted by Tamil Nadu Centre of Excellence for Advanced Manufacturing (TANCAM) in association with Sona College of Technology."
    },
    {
      id: "cert_nasscom_dataproc",
      title: "Data Processing and Visualisation",
      category: "Workshops",
      issuer: "FutureSkills Prime / Nasscom IT-ITeS SSC",
      date: "Feb 2026",
      image: "assets/certificates/cert_nasscom_dataproc.jpg",
      description: "Successfully completed the professional skilling program in Data Processing and Visualisation, aligned with Competency Standards developed by IT-ITeS Sector Skills Council, under the MeitY-Nasscom digital skilling initiative."
    },
    {
      id: "cert_cmr_hackfest",
      title: "CMR HACKFEST 3.0 - Participation Certificate",
      category: "Technical Events",
      issuer: "CMR College of Engineering & Technology",
      date: "Jan 2026",
      image: "assets/certificates/cert_cmr_hackfest.jpg",
      description: "Successfully participated with Team 'Safex' at the 36-Hours National Level Hackathon (CMR HACKFEST 3.0), focused on engineering solutions and emerging system architectures."
    },
    {
      id: "cert_speakers_forum",
      title: "Sona Student Speakers Forum - First Prize",
      category: "Academic Achievements",
      issuer: "Sona College of Technology",
      date: "Odd Sem 2025",
      image: "assets/certificates/cert_speakers_forum.jpg",
      description: "Awarded the Certificate of Appreciation for winning First Prize in Sona Student Speakers Forum, demonstrating superior articulation and presentation of tech-engineering matrices."
    },
    {
      id: "cert_nptel_embedded",
      title: "NPTEL - Microprocessors & Interfacing",
      category: "NPTEL",
      issuer: "IIT Madras / NPTEL",
      date: "Oct 2024",
      image: "",
      description: "Comprehensive study of microprocessors architectures, bus topologies, and external register interfacing."
    },
    {
      id: "cert_peer_teaching",
      title: "Official Peer Educator Certificate",
      category: "Peer Teaching",
      issuer: "Sona Department of ECE",
      date: "Dec 2024",
      image: "",
      description: "Formally recognized as a Peer Educator for Digital Electronics, assisting peers in practical circuit labs."
    },
    {
      id: "cert_intern_embedded",
      title: "Hardware Design Intern Certificate",
      category: "Internship",
      issuer: "Core Circuits Pvt Ltd",
      date: "May 2025",
      image: "",
      description: "Completed 4-week intensive internship focusing on schematic designs, copper trace layouts, and microchip routing."
    }
  ],

  events: [
    {
      id: "event_1",
      title: "Smart India Hackathon Expo",
      category: "Technical Events",
      image: "assets/events/event1.jpg",
      description: "Demonstrating our IoT circuit node to the jury pane."
    },
    {
      id: "event_2",
      title: "ECE Technical Symposium Coordinating Team",
      category: "Workshops",
      image: "assets/events/event2.jpg",
      description: "Managing registrations and stage control grids."
    },
    {
      id: "event_3",
      title: "STM32 Register-Level Interfacing Seminar",
      category: "Workshops",
      image: "assets/events/event3.jpg",
      description: "Gathering after a heavy lab training course with peers."
    },
    {
      id: "event_4",
      title: "Peer-Learning Mentorship Cohort",
      category: "Peer Teaching",
      image: "assets/events/event4.jpg",
      description: "Leading classroom circuit analysis and logic gate tutoring sessions."
    },
    {
      id: "event_5",
      title: "NPTEL Project Presentation Day",
      category: "Academic Achievements",
      image: "assets/events/event5.jpg",
      description: "Receiving appreciation from Dean ECE for smart grids showcase."
    },
    {
      id: "event_6",
      title: "PCB Soldering Lab Bootcamp",
      category: "Workshops",
      image: "assets/events/event6.jpg",
      description: "Soldering transceivers to test experimental boards."
    }
  ]
};
