# 🎓 Smart Campus Automation System (SCAS)

A full-stack, multi-tier campus management platform that demonstrates real-world integration of **Node.js**, **Java Servlets**, **React**, **AngularJS**, **Bootstrap**, and **jQuery** — all working together as a unified system.

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Running the Project](#-running-the-project)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Frontend Modules](#-frontend-modules)

---

## 🌐 Overview

Smart Campus Automation System (SCAS) is a comprehensive campus management platform built to streamline student services and administrative workflows. The system features a **role-based dashboard** that adapts its interface dynamically based on whether the logged-in user is a **Student**, **Faculty**, or **Admin**.

The project intentionally demonstrates a **multi-tier, polyglot architecture** — combining multiple backend technologies, databases, and frontend frameworks — making it ideal as a portfolio and academic project viva demonstration.

---

## ✨ Features

| Module | Description | Tech Used |
|---|---|---|
| 🔐 **Authentication System** | JWT-based login & registration with role-based access control (Student / Faculty / Admin) | Node.js, MongoDB, JWT, bcrypt |
| 👨‍🎓 **Student Management** | CRUD operations for student records; real-time data binding | AngularJS, Node.js REST API, MongoDB |
| 🗳️ **Campus Voting System** | Live polling for campus events and elections with real-time vote counts | React, Node.js, MongoDB |
| 📋 **Leave Management** | Students submit leave requests; faculty/admin can view and manage them | React, Node.js, MongoDB |
| 🍽️ **Food Court / Canteen** | Browse food menu, add items to cart (localStorage), and checkout (POST order) | Bootstrap, Vanilla JS, Node.js, MongoDB |
| 📢 **Complaint Portal** | Submit and track campus complaints with real-time status | jQuery, Ajax, Node.js, MongoDB |
| ⭐ **Feedback & Ratings** | Star-rating system for campus services | jQuery, Node.js, MongoDB |
| 📅 **Event Management** | Create and browse upcoming campus events | Node.js REST API, MongoDB |
| 🏠 **Room Booking** | Book campus rooms/halls with availability checks | Node.js REST API, MongoDB |
| 🔍 **Lost & Found** | Report and search for lost/found items on campus | Node.js REST API, MongoDB |
| 📱 **Mobile Registration (Java)** | Register student mobile numbers via Java Servlet + MySQL (legacy tier demo) | Java Servlets, JSP, MySQL, Tomcat |
| 🏫 **Student Registration (Java)** | Secondary student registration via Java Servlet + MySQL | Java Servlets, JSP, MySQL, Tomcat |
| 📊 **Role-Based Dashboard** | Dynamic dashboard UI that shows/hides modules based on user role from JWT payload | Vanilla JS, HTML5, localStorage |

---

## 🛠️ Technology Stack

### Backend

| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | ≥ 16.x | Primary API server runtime |
| **Express.js** | ^4.18.2 | REST API framework for Node.js |
| **Mongoose** | ^7.6.3 | MongoDB ODM for schema definition and queries |
| **bcryptjs** | ^2.4.3 | Password hashing |
| **jsonwebtoken (JWT)** | ^9.0.2 | Stateless authentication tokens |
| **EJS** | ^3.1.9 | Server-side templating engine for dashboard views |
| **CORS** | ^2.8.5 | Cross-Origin Resource Sharing for API access |
| **body-parser** | ^1.20.2 | Request body parsing middleware |
| **Java (JDK 8+)** | 8+ | Legacy backend tier via Servlets & JSP |
| **Apache Tomcat** | (via XAMPP) | Java Servlet container (port 8080) |
| **MySQL Connector/J** | 8.1.0 | JDBC driver for Java → MySQL connectivity |

### Frontend

| Technology | Purpose |
|---|---|
| **React.js** | Voting App (port 3001) & Leave Management App (port 3002) — component-based micro-frontends |
| **AngularJS (1.x)** | Student Management module with `$http` two-way data binding |
| **Bootstrap 5** | Food Court / Canteen UI with responsive navbar and shopping cart |
| **jQuery** | Complaint portal and star-rating system using `$.ajax()` |
| **Vanilla HTML5/CSS3/JS** | Main dashboard (`index.html`), Login, Register, Profile pages |

### Databases

| Database | Used By | Data Stored |
|---|---|---|
| **MongoDB** | Node.js / Express | Students, Users, Orders, Votes, Complaints, Leaves, Events, Rooms, Bookings, Lost & Found |
| **MySQL** | Java Servlets (via XAMPP) | Mobile registrations, secondary student records |

### DevOps / Tooling

| Tool | Purpose |
|---|---|
| **concurrently** | Run all Node + React servers in a single terminal |
| **nodemon** | Hot-reload Node.js server during development |
| **XAMPP** | Local Apache/MySQL/Tomcat environment for Java tier |
| **run_all.bat** | One-click Windows startup script for all services |
| **deploy_java.bat** | Automates Java servlet compilation and Tomcat deployment |

---

## 📁 Project Structure

```
SmartCampusAutomation/
│
├── 📄 package.json               # Root: concurrently scripts to start all services
├── 📄 run_all.bat                # Windows: One-click launcher for all services
├── 📄 run_all.sh                 # Linux/Mac: One-click launcher for all services
├── 📄 deploy_java.bat            # Compiles & deploys Java Servlets to Tomcat
├── 📄 Integration_Instructions.md
│
├── 📂 backend-node/              # Node.js + Express REST API (Port 3000)
│   ├── server.js
│   ├── package.json
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Register / Login logic
│   │   ├── studentController.js
│   │   ├── foodController.js
│   │   └── voteController.js
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT verification middleware
│   ├── models/                   # Mongoose schemas
│   │   ├── User.js
│   │   ├── Student.js
│   │   ├── Order.js
│   │   ├── Vote.js
│   │   ├── Complaint.js
│   │   ├── Leave.js
│   │   ├── Event.js
│   │   ├── Room.js
│   │   ├── Booking.js
│   │   └── LostFoundItem.js
│   ├── routes/                   # Express routers
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── foodRoutes.js
│   │   ├── voteRoutes.js
│   │   ├── complaintRoutes.js
│   │   ├── leaveRoutes.js
│   │   ├── eventRoutes.js
│   │   ├── roomRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── lostFoundRoutes.js
│   └── views/                    # EJS templates
│       ├── index.ejs             # Server-rendered dashboard
│       └── menu.ejs              # Server-rendered food menu
│
├── 📂 backend-java/              # Java Servlet + JSP Backend (Port 8080 via Tomcat)
│   ├── src/com/smartcampus/
│   │   ├── DBConnection.java     # MySQL JDBC connection helper
│   │   ├── StudentServlet.java   # Handles /student form submissions
│   │   └── MobileServlet.java    # Handles /mobile form submissions
│   ├── web/
│   │   ├── register.html
│   │   └── WEB-INF/
│   │       ├── web.xml           # Servlet mappings
│   │       ├── classes/          # Compiled .class files (generated)
│   │       └── lib/              # mysql-connector-j.jar
│   └── beans/
│
├── 📂 frontend/
│   ├── html/                     # Main static HTML pages (Dashboard entry point)
│   │   ├── index.html            # 🏠 Master Dashboard
│   │   ├── login.html
│   │   ├── register.html
│   │   └── profile.html
│   ├── angular/                  # AngularJS Student Management
│   │   ├── app.js
│   │   ├── student-controller.js
│   │   └── student.html
│   ├── bootstrap/                # Bootstrap Food Court
│   │   └── navbar.html
│   ├── jquery/                   # jQuery Complaint & Rating Module
│   │   ├── rating.html
│   │   └── rating.js
│   ├── react/
│   │   ├── voting-app/           # React Voting App (Port 3001)
│   │   └── leave-app/            # React Leave Management App (Port 3002)
│   ├── css/
│   ├── js/
│   └── assets/
│
├── 📂 database/
│   ├── mongodb/
│   │   ├── schema-design.json    # MongoDB collection designs
│   │   └── sample-data.json
│   └── mysql/
│       ├── student_table.sql     # MySQL student table DDL
│       ├── mobile_table.sql      # MySQL mobile table DDL
│       └── queries.sql
│
└── 📂 docs/
    ├── diagrams/
    └── ppt/
```

---

## 🏗️ Architecture

```
                          ┌─────────────────────────────┐
                          │   Browser (Client Layer)    │
                          │                             │
                          │  HTML Dashboard (Port N/A)  │
                          │  React Voting  (Port 3001)  │
                          │  React Leave   (Port 3002)  │
                          │  AngularJS  │  Bootstrap    │
                          │  jQuery     │  Vanilla JS   │
                          └──────────────┬──────────────┘
                                         │ HTTP / Fetch / Ajax
              ┌──────────────────────────┼──────────────────────────┐
              ▼                          ▼                           ▼
  ┌───────────────────┐      ┌───────────────────┐      ┌────────────────────┐
  │  Node.js/Express  │      │  Apache Tomcat    │      │   React Dev Server │
  │   (Port 3000)     │      │   (Port 8080)     │      │  (Ports 3001/3002) │
  │                   │      │                   │      │  (serves React UI) │
  │  REST API         │      │  Java Servlets    │      └────────────────────┘
  │  JWT Auth         │      │  JSP Pages        │
  │  EJS Rendering    │      │                   │
  └────────┬──────────┘      └────────┬──────────┘
           │                          │
           ▼                          ▼
  ┌────────────────┐        ┌──────────────────┐
  │   MongoDB      │        │     MySQL        │
  │  (Port 27017)  │        │  (via XAMPP)     │
  │                │        │                  │
  │ Users, Students│        │ mobiles table    │
  │ Orders, Votes  │        │ students table   │
  │ Complaints...  │        └──────────────────┘
  └────────────────┘
```

---

## ✅ Prerequisites

Before running the project, ensure you have the following installed:

| Requirement | Version | Download |
|---|---|---|
| **Node.js & npm** | ≥ 16.x | https://nodejs.org |
| **MongoDB** | ≥ 5.x (Community) | https://www.mongodb.com/try/download/community |
| **XAMPP** | Latest | https://www.apachefriends.org (includes Tomcat & MySQL) |
| **Java JDK** | ≥ 8 | https://www.oracle.com/java/technologies/downloads/ |
| **Git** | Any | https://git-scm.com |

> **Note:** Make sure `java`, `javac`, and `node` are accessible from your system PATH.

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/SmartCampusAutomation.git
cd SmartCampusAutomation
```

### 2. Install All Node.js Dependencies

This single command installs dependencies for the root, backend-node, voting-app, and leave-app:

```bash
npm install
```

### 3. Configure MongoDB

Make sure MongoDB is running locally on the default port `27017`. The Node.js backend connects automatically via `backend-node/config/db.js`. No extra configuration is needed for local development.

### 4. Configure MySQL (for Java Servlet Tier)

1. Open **XAMPP Control Panel** and start **MySQL**.
2. Open **phpMyAdmin** at `http://localhost/phpmyadmin`.
3. Create a database named `smartcampus`.
4. Import the SQL files:

```sql
-- Run these in phpMyAdmin or MySQL CLI:
SOURCE database/mysql/student_table.sql;
SOURCE database/mysql/mobile_table.sql;
```

### 5. Deploy Java Servlets to Tomcat

1. Start **Tomcat** from XAMPP Control Panel.
2. Run the deployment script:

```bash
deploy_java.bat
```

This script will:
- Create the required WEB-INF directory structure
- Download the MySQL JDBC driver automatically
- Compile `StudentServlet.java` and `MobileServlet.java`
- Copy everything to `C:\xampp\tomcat\webapps\SmartCampusJava\`

---

## 🚀 Running the Project

### Option A — One-Click Launch (Recommended for Windows)

```bash
run_all.bat
```

This script automatically starts:
1. ✅ MongoDB service
2. ✅ Node.js backend (Port 3000)
3. ✅ React Voting App (Port 3001)
4. ✅ React Leave App (Port 3002)
5. ✅ Opens the master dashboard in browser

> ⚠️ **Java tier must be started manually** from the XAMPP Control Panel (Tomcat + MySQL).

---

### Option B — Manual Launch (Terminal by Terminal)

**Terminal 1 — Start MongoDB:**
```bash
mongod
```

**Terminal 2 — Start Node.js Backend:**
```bash
cd backend-node
npm install
npm start
# Development mode with hot-reload:
npm run dev
```

**Terminal 3 — Start React Voting App:**
```bash
cd frontend/react/voting-app
npm install
set PORT=3001 && npm start     # Windows
PORT=3001 npm start            # Mac/Linux
```

**Terminal 4 — Start React Leave App:**
```bash
cd frontend/react/leave-app
npm install
set PORT=3002 && npm start     # Windows
PORT=3002 npm start            # Mac/Linux
```

**Open the Dashboard:**
```
Open: frontend/html/index.html  (double-click or open in browser)
```

---

### Option C — npm Concurrently (Root Package)

```bash
# From the project root:
npm run start-all         # Starts Node + React Voting + React Leave simultaneously

# Or individually:
npm run start-node        # Node.js backend only
npm run start-voting      # React Voting App (3001) only
npm run start-leave       # React Leave App (3002) only
```

---

## 🌐 Service URLs

| Service | URL | Description |
|---|---|---|
| **Node.js API Server** | `http://localhost:3000` | Main REST API + EJS Dashboard |
| **EJS Dashboard** | `http://localhost:3000/` | Server-rendered dashboard view |
| **EJS Food Menu** | `http://localhost:3000/menu` | Server-rendered food menu |
| **React Voting App** | `http://localhost:3001` | Campus voting micro-frontend |
| **React Leave App** | `http://localhost:3002` | Leave management micro-frontend |
| **Java Servlet App** | `http://localhost:8080/SmartCampusJava/` | Java tier entry point |
| **Java Registration** | `http://localhost:8080/SmartCampusJava/register.html` | Mobile/Student registration |
| **MongoDB** | `mongodb://localhost:27017` | Database connection string |
| **Static HTML Dashboard** | `frontend/html/index.html` | Main client-side dashboard |

---

## 📡 API Endpoints

All Node.js API endpoints are prefixed with `http://localhost:3000`.

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user (Student/Admin) | ❌ |
| `POST` | `/api/auth/login` | Login and receive JWT token | ❌ |

### Students (`/api/students`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/students` | Get all students |
| `POST` | `/api/students` | Add a new student |

### Food Court (`/api/food`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/food/menu` | Get the canteen menu |
| `POST` | `/api/food/orders` | Place a food order |

### Voting (`/api/votes`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/votes` | Get all polls |
| `POST` | `/api/votes` | Cast a vote |

### Leave Management (`/api/leaves`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/leaves` | Get all leave requests |
| `POST` | `/api/leaves` | Submit a leave request |

### Complaints (`/api/complaints`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/complaints` | Get all complaints |
| `POST` | `/api/complaints` | Submit a complaint |

### Events (`/api/events`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/events` | Get all campus events |
| `POST` | `/api/events` | Create a new event |

### Rooms & Bookings (`/api/rooms`, `/api/bookings`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/rooms` | Get available rooms |
| `POST` | `/api/bookings` | Book a room |
| `GET` | `/api/bookings` | Get all bookings |

### Lost & Found (`/api/lost-found`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/lost-found` | Get all lost/found items |
| `POST` | `/api/lost-found` | Report a lost/found item |

---

## 🗄️ Database Schema

### MongoDB Collections (via Mongoose)

| Collection | Key Fields |
|---|---|
| `users` | `name`, `email`, `password (hashed)`, `role (student/admin/faculty)` |
| `students` | `name`, `rollNo`, `branch`, `year`, `email` |
| `orders` | `items[]`, `totalAmount`, `studentId`, `status` |
| `votes` | `pollTitle`, `options[]`, `votedBy[]` |
| `complaints` | `title`, `description`, `category`, `status`, `studentId` |
| `leaves` | `studentName`, `reason`, `fromDate`, `toDate`, `status` |
| `events` | `title`, `description`, `date`, `venue`, `organizer` |
| `rooms` | `roomNo`, `capacity`, `type`, `isAvailable` |
| `bookings` | `roomId`, `userId`, `date`, `timeSlot`, `purpose` |
| `lostfounditems` | `itemName`, `description`, `location`, `type (lost/found)`, `contactInfo` |

### MySQL Tables (Java Tier)

```sql
-- Mobile Registration Table
CREATE TABLE mobiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_name VARCHAR(100),
  mobile_number VARCHAR(15),
  brand VARCHAR(50),
  model VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Student Table
CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  roll_no VARCHAR(20),
  branch VARCHAR(50),
  year INT
);
```

---

## 🖼️ Frontend Modules

| Module | File Path | Technology |
|---|---|---|
| Master Dashboard | `frontend/html/index.html` | Vanilla HTML5/CSS3/JS |
| Login Page | `frontend/html/login.html` | Vanilla HTML5/JS + JWT |
| Register Page | `frontend/html/register.html` | Vanilla HTML5/JS |
| Student Profile | `frontend/html/profile.html` | Vanilla HTML5/JS |
| Student Management | `frontend/angular/student.html` | AngularJS 1.x |
| Food Court / Canteen | `frontend/bootstrap/navbar.html` | Bootstrap 5 + Vanilla JS |
| Complaints & Ratings | `frontend/jquery/rating.html` | jQuery + Ajax |
| Voting Application | `frontend/react/voting-app/` | React.js (hooks) |
| Leave Application | `frontend/react/leave-app/` | React.js (hooks) |

---

## 👥 User Roles

| Role | Access |
|---|---|
| **Student** | View dashboard, submit complaints/leave, vote, order food, lost & found |
| **Faculty** | View and manage leave requests, view student complaints |
| **Admin** | Full access — manage students, events, rooms, bookings; view all modules |

> Role-based UI is controlled dynamically by reading the `role` field from the **JWT token** stored in `localStorage`. Admin/Faculty-only panels are hidden for regular students.

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add some AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **ISC License** — see the `package.json` for details.

---

<div align="center">
  <strong>🎓 Smart Campus Automation System</strong><br/>
  Built with ❤️ using Node.js · React · AngularJS · Bootstrap · jQuery · Java Servlets · MongoDB · MySQL
</div>
