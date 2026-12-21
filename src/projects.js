export const projects = {
  computer: ['Vehicle telemetry backend', 'Python · FastAPI · PostgreSQL · Redis', 'pulse'],
  logbook: ['EV charging data pipeline', 'Python · SQLite · 207 stations', 'book'],
  brake: ['BrakeWitness', 'JavaScript · Event log verification', 'folder'],
  robot: ['Campus delivery robot', 'ESP32 · GPS · Firebase · 3D model', 'bot'],
  sentinel: ['Sentinel ECU', 'CAN gateway · Browser simulator', 'chip'],
  scope: ['EV collision warning', 'Raspberry Pi · Radar · Python', 'pulse']
};
export const extras = {
  about: ['About me', 'pc'],
  projects: ['Projects', 'folder'],
  contact: ['Contact', 'mail'],
  hire: ['Project brief', 'mail'],
  notes: ['Field notes', 'book'],
  services: ['Services', 'chip'],
  demo: ['Telemetry demo', 'pulse'],
  patent: ['Patent application', 'star'],
  railway: ['Railway training', 'book'],
  cloud: ['AWS certification', 'star']
};
export const areas = ['Backend APIs', 'Data pipelines', 'Connected devices'];
export const descriptions = [
  'I build Python APIs for web and mobile apps. I can add sign-in, connect PostgreSQL, and hand over documented endpoints with tests and a Docker setup.',
  'I write Python loaders and SQL queries to turn raw JSON or CSV files into a database you can check, filter and report on.',
  'I connect sensors and controllers to a backend. I can define the message format, record readings and build a dashboard for the latest device state.'
];

export const records = {
  "computer": {
    "repo": "https://github.com/sairaghu401-cloud/Vehicle-Telemetry-Sensor-Fusion-Backend",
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
    "body": "I built a Python service to collect radar, GPS and time-of-flight readings. A dashboard can request the latest reading from Redis while PostgreSQL keeps the history for later analysis.",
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
    "repo": "https://github.com/sairaghu401-cloud/ev-charging-sql",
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
    "body": "I loaded 207 charging stations across seven Indian states into SQLite. I wrote five queries to check what was missing and compare coverage by region, city and connector type.",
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
    "repo": "https://github.com/sairaghu401-cloud/KLNavBot",
    "label": "Delivery robot",
    "short": "Patent-linked connected robotics",
    "title": "Campus delivery robot",
    "kind": "PROJECT / CLOUD-CONNECTED EMBEDDED SYSTEMS",
    "tags": [
      "ESP32",
      "GPS",
      "Firebase Realtime Database",
      "IoT"
    ],
    "body": "Our campus delivery robot used an ESP32 to report GPS position and obstacle status through Firebase. The dashboard showed where the robot was and let the operator send commands.",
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
    "repo": "https://github.com/sairaghu401-cloud/sentinel-ecu",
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
    "repo": "https://github.com/sairaghu401-cloud/EV-Collision-Warning-System",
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
    "body": "I’m a co-inventor on a published Indian patent application for the campus delivery robot’s sensor-fusion navigation system.",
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
    "body": "I trained with the Electrical Department of South Central Railway in Vijayawada in 2024.",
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
    "repo": "https://github.com/sairaghu401-cloud/BrakeWitness-Web",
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
