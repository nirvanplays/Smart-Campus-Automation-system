# Smart Campus Automation - Unified Integration Guide

This guide details how the entire Smart Campus Automation System connects and runs cooperatively across all technology stacks. This is perfect for reviewing before a project viva or demo!

## 1. System Overview

The system consists of three main backend environments and multiple frontends:
1. **Node.js + Express Backend** (Runs on port `3000`)
   - Uses MongoDB for `Students`, `Users`, `Orders`, `Votes`, and `Complaints`.
2. **Java Servlets & JSP Backend** (Runs on port `8080` via Tomcat)
   - Uses MySQL for `Mobile` rules and secondary `Student` tracking.
3. **React Applications** (Runs on ports `3001` and `3002` via Webpack Dev Server)
   - Handles isolated Voting and Leave application micro-frontends.

---

## 2. Navigating the Unified Dashboard

The main entry point for the user is `frontend/html/index.html`.

- **Authentication System**:
  - The user accesses `login.html` which sends a `POST` to `http://localhost:3000/api/auth/login`.
  - Node.js verifies the credentials against the MongoDB User collection.
  - A JWT token and User Object (containing their `role`) are returned and stored in the browser's `localStorage`.
  - `main.js` reads this role via `updateAuthUI()`. It dynamically hides the "Login" button, displays the "Logout" button, and shows Admin-only cards (like the Angular Student Management module and Java Servlet links).

---

## 3. How Modules Connect

### A. Angular Student Module & jQuery Ratings 
- **Location**: `frontend/angular/student.html` & `frontend/jquery/rating.html`
- **Integration**:
  - Angular uses `$http.get()` and `$http.post()` pointing to `http://localhost:3000/api/students`.
  - Every time an action happens, the Express Node Server parses the payload via `body-parser` and persists it to the localized MongoDB through Mongoose.
  - The jQuery module operates similarly using `$.ajax()` to `http://localhost:3000/api/complaints`.

### B. Bootstrap Food Court (Shopping Cart Demo)
- **Location**: `frontend/bootstrap/navbar.html`
- **Integration**:
  - `cart.js` relies strictly on Vanilla JS with `localStorage` to create a session-based shopping cart experience.
  - When the user hits "Checkout", the JS invokes a `fetch()` call to `POST` the entire array to `http://localhost:3000/api/food/orders`.

### C. The React Apps (Task 11 & 12)
- **Location**: `frontend/react/voting-app` & `frontend/react/leave-app`
- **Integration**:
  - Since React features Webpack natively, these are distinct apps running on their own ports. 
  - The dashboard hyperlinks target these distinct ports to create an Iframe/Micro-frontend feel.
  - Inside `voting-app/src/App.js`, standard React Hooks (`useEffect`, `useState`) initiate a `fetch` loop pulling live polls from the Node.js server. The state dynamically syncs DOM elements.

### D. Java Servlet & JSP Legacy Endpoints
- **Location**: `xampp/tomcat/webapps/SmartCampusJava/register.html`
- **Integration**:
  - We retain Java Servlets as entirely separate endpoints to demonstrate multi-tier architecture.
  - HTML forms strictly use standard HTTP `POST` action verbs directed at the Tomcat server (`action="mobile"`).
  - Inside the Tomcat container, `MobileServlet.java` extracts parameters via `HttpServletRequest`, executes a prepared SQL statement leveraging `DBConnection.java`, and inserts it into a completely local `MySQL` table (`smartcampus.mobiles`).

---

## 4. How to Demo / Run

To present all integrations smoothly:

1. **Start Databases**:
   - Start MongoDB service locally.
   - Start MySQL using XAMPP control panel.
2. **Start Backend Servers**:
   - Open a terminal in `backend-node` and run: `npm start`
   - Copy `backend-java/web` into Tomcat's `webapps/SmartCampusJava` (along with compiled `.class` files in `WEB-INF/classes` and the MySQL driver) and Start Tomcat.
3. **Start React Servers**:
   - Terminal 2: `cd frontend/react/voting-app && npm run start`
   - Terminal 3: `cd frontend/react/leave-app && npm run start`
4. **Present the Flow**:
   - Open `frontend/html/index.html` in your browser.
   - Create an Admin account at `register.html` (Make sure to select "Admin").
   - Complete Login and marvel at the dynamically updated dashboard revealing the Faculty/Admin panels automatically!
