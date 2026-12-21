const $=id=>document.getElementById(id);
const records={
  "computer": {
    "label": "Telemetry workstation",
    "short": "Flagship backend project",
    "title": "Vehicle Telemetry & Sensor Fusion Backend",
    "kind": "FLAGSHIP / BACKEND ENGINEERING",
    "tags": [
      "Python 3.11",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "WebSockets",
      "SQLAlchemy",
      "Alembic",
      "Docker",
      "pytest",
      "GitHub Actions"
    ],
    "body": "A real-time backend for ingesting radar, ToF and GPS data from devices, persisting historical readings, maintaining live state and exposing authenticated APIs. It is the project that best represents my backend engineering focus.",
    "bullets": [
      "Asynchronous REST endpoints for device management, filtered history and fused events, with pagination.",
      "Persistent readings in PostgreSQL and a Redis latest-reading cache with a five-minute expiry.",
      "Device API-key authentication and user JWT access, plus key rotation and login rate limiting.",
      "Server-side radar/ToF fusion within a two-second time window, flagging discrepancies greater than 0.5 m.",
      "Docker Compose environment, Alembic migrations, pytest unit and integration tests, and GitHub Actions checks for tests, migrations and image builds."
    ],
    "note": "Local development stack. The repository includes implementation, architecture documentation and test sources."
  },
  "logbook": {
    "label": "Data logbook",
    "short": "Python and SQL data analysis",
    "title": "EV Charging Station Data Pipeline",
    "kind": "PROJECT / BACKEND & DATA",
    "tags": [
      "Python",
      "SQL",
      "SQLite",
      "JSON"
    ],
    "body": "A small, real-data SQL project built from the ChargeX station dataset. It loads 207 curated charging station records across seven Indian states into SQLite and uses relational queries to investigate coverage and data quality.",
    "bullets": [
      "Python standard-library loader builds a relational database from JSON.",
      "Five SQL queries cover state and connector counts, city counts, missing-field checks and a region join.",
      "The repository records 204 DC-fast and 3 AC-slow entries, with zero missing values in the audited fields."
    ],
    "diagram": [
      "JSON dataset",
      "Python loader",
      "SQLite queries"
    ]
  },
  "robot": {
    "label": "Delivery robot",
    "short": "Patent-linked connected robotics",
    "title": "KLNavBot / Campus Delivery Robot",
    "kind": "PROJECT / CLOUD-CONNECTED EMBEDDED SYSTEMS",
    "tags": [
      "ESP32",
      "GPS",
      "Firebase Realtime Database",
      "IoT"
    ],
    "body": "A connected autonomous delivery robot project integrating ESP32 control, GPS tracking, ultrasonic obstacle detection and a Firebase-backed monitoring dashboard. The related sensor-fusion navigation work is associated with a published patent application.",
    "bullets": [
      "Streaming robot position, state and obstacle status through Firebase.",
      "Remote command and telemetry paths, with dashboard route visualization.",
      "The repository describes MPU6050-ready sensor fusion architecture. The related patent application documents the broader sensor-fusion work."
    ],
    "diagram": [
      "ESP32 + sensors",
      "Firebase",
      "Web dashboard"
    ]
  },
  "sentinel": {
    "label": "CAN development boards",
    "short": "CAN gateway simulator",
    "title": "Sentinel ECU",
    "kind": "CAPSTONE / SOFTWARE & EMBEDDED SECURITY",
    "tags": [
      "Node.js",
      "CAN",
      "Anomaly detection",
      "Real-time simulation",
      "GitHub Actions"
    ],
    "body": "A CAN security gateway research project with a published browser simulator. Its software laboratory models two CAN segments, rule-based filtering, a learned anomaly detector, a separate safety task and an evidence dashboard.",
    "bullets": [
      "Models a gateway that forwards normal frames and filters suspicious traffic.",
      "Separates cybersecurity decisions from the safety response and recovery workflow.",
      "Supports controlled scenario simulation, trace import/export and a 12-case validation suite.",
      "The live simulator is software-based. Hardware architecture uses STM32, FreeRTOS and Raspberry Pi concepts."
    ],
    "diagram": [
      "CAN A",
      "Gateway rules",
      "CAN B"
    ]
  },
  "scope": {
    "label": "Oscilloscope",
    "short": "EV collision warning",
    "title": "EV Collision Warning System",
    "kind": "PROJECT / EMBEDDED & SENSOR SYSTEMS",
    "tags": [
      "Raspberry Pi 5",
      "ESP32",
      "HB100",
      "ToF",
      "Python",
      "Random Forest"
    ],
    "body": "A collision-risk warning prototype combining radar and ToF sensing, edge acquisition and signal processing. A Raspberry Pi 5 pipeline estimates speed, fuses observations and grades collision risk.",
    "bullets": [
      "ESP32 ADC acquisition and filtering with serial telemetry.",
      "FFT-based relative speed estimation, time-to-collision calculation and Random Forest classification.",
      "Haptic warning through a vibration motor."
    ],
    "diagram": [
      "Radar + ToF",
      "Risk pipeline",
      "Haptic alert"
    ]
  },
  "patent": {
    "label": "Patent document",
    "short": "Published patent application · Co-inventor",
    "title": "Sensor Fusion: Campus Delivery Robot",
    "kind": "SELECTED ACHIEVEMENT / MAY 2026",
    "tags": [
      "Published patent application",
      "Co-inventor"
    ],
    "body": "Co-inventor on the published Indian patent application for sensor fusion in a campus delivery robot. This is a key achievement connecting my software and hardware work to a documented engineering invention.",
    "bullets": [
      "Application no. 202641059349",
      "Publication: May 2026"
    ],
    "note": "Published patent application; grant status is not claimed."
  },
  "railway": {
    "label": "Railway field note",
    "short": "Electrical maintenance exposure",
    "title": "South Central Railway",
    "kind": "EXPERIENCE / VIJAYAWADA · 2024",
    "tags": [
      "Electrical maintenance",
      "Switchgear",
      "Traction",
      "Distribution"
    ],
    "body": "Industrial training and site exposure with the Electrical Department, South Central Railway, Vijayawada.",
    "bullets": [
      "Observed preventive maintenance, inspection and switchgear testing procedures.",
      "Gained exposure to 25 kV AC traction and low-voltage distribution infrastructure.",
      "Observed safety procedures and coordinated fault checks."
    ]
  },
  "about": {
    "label": "Field notes",
    "short": "Education, skills and credentials",
    "title": "Malluri Sai Raghu",
    "kind": "ABOUT / EDUCATION",
    "tags": [
      "Backend engineering",
      "Embedded systems"
    ],
    "body": "Electrical & Electronics Engineering student focused on backend software, with practical experience connecting sensors and embedded devices to applications.",
    "timeline": [
      [
        "2024–2027",
        "B.Tech, Electrical & Electronics Engineering · KL University · CGPA 8.72/10"
      ],
      [
        "2021–2024",
        "Diploma, Electrical & Electronics Engineering · KHIT · CGPA 7.89/10"
      ],
      [
        "2021",
        "Secondary School Certificate · JMJ EM High School · GPA 10/10"
      ]
    ],
    "bullets": [
      "Backend: Python, SQL, FastAPI, REST APIs, WebSockets, PostgreSQL, Redis, SQLAlchemy, Alembic.",
      "Engineering tools: Git, Docker, GitHub Actions, Linux, pytest.",
      "Secondary skills: C, Embedded C, ESP32, STM32, Raspberry Pi, CAN, UART, SPI, I²C, RTOS.",
      "Certifications: AWS Certified Cloud Practitioner, Autodesk Fusion 360, IBM Computer Vision and Keras, AI for Autonomous Vehicles and Robotics, IIoT Programming & Automation L2."
    ]
  },
  "overview": {
    "label": "Quick portfolio",
    "short": "Backend engineering profile",
    "title": "Malluri Sai Raghu",
    "kind": "BACKEND ENGINEERING / EMBEDDED SYSTEMS",
    "tags": [
      "Python",
      "FastAPI",
      "SQL",
      "PostgreSQL",
      "Redis",
      "Docker"
    ],
    "body": "I build backend systems that turn device data into useful, reliable information. My electrical engineering and embedded background gives me a practical understanding of how real-world data is generated, processed and used. I am focused on backend developer and software engineering opportunities, with embedded systems as a complementary specialization."
  },
  "cloud": {
    "label": "Cloud certification",
    "short": "AWS Certified Cloud Practitioner",
    "title": "AWS Certified Cloud Practitioner",
    "kind": "SELECTED ACHIEVEMENT / NOVEMBER 2026",
    "tags": [
      "AWS",
      "Cloud fundamentals"
    ],
    "body": "AWS Certified Cloud Practitioner, earned November 5, 2026. Valid through November 5, 2029."
  },
  "brake": {
    "label": "BrakeWitness",
    "short": "Data integrity and event verification",
    "title": "BrakeWitness",
    "kind": "PROJECT / SOFTWARE SECURITY SIMULATION",
    "tags": [
      "JavaScript",
      "Web Crypto API",
      "SHA-256",
      "HMAC"
    ],
    "body": "A browser-based braking-event evidence simulator that demonstrates hash-chained records and authenticated checkpoints. It compares normal, obstacle, phantom braking and tampering scenarios.",
    "bullets": [
      "Seals event records in a SHA-256 hash chain.",
      "Uses HMAC authentication for records and checkpoints.",
      "Demonstrates detection of modified event logs in a controlled simulation."
    ]
  }
};
