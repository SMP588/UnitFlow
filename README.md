
# UnitFlow — Unit Converter with Test Suite

## Project Overview

UnitFlow is a responsive, browser-based unit conversion application developed for CMPS 570 — Software Architecture at Bay Atlantic University.

The main architectural focus is testability. The application separates the conversion logic from the user interface, allowing mathematical operations to be tested independently.

## Features

- Six unit conversion categories.
- Instant conversion while typing.
- Unit swapping.
- Input validation and error handling.
- Conversion history with up to 20 saved entries.
- Browser-based persistent storage.
- Responsive user interface.
- Automated unit tests.

## Technologies and Tools

- HTML5
- CSS3
- JavaScript ES Modules
- Node.js built-in test runner
- Python HTTP Server
- Visual Studio Code
- Git and GitHub
- ChatGPT (AI-assisted implementation, documentation and testing support)

## Software Architecture

UnitFlow follows a modular, client-side architecture. The presentation layer uses HTML and CSS, while the application controller (app.mjs) manages user interactions and delegates mathematical operations to the independent conversion engine (converter.mjs). Conversion history is stored using browser localStorage. This separation improves testability and maintainability without requiring a backend server or external database.

## Project Structure

- index.html: Application interface.
- style.css: Visual design and responsive layout.
- src/app.mjs: Application controller.
- src/converter.mjs: Conversion engine.
- tests/converter.test.mjs: Automated unit tests.
- docs/: Architecture diagrams and documentation.
- docs/evidence/: Application and testing screenshots.

## How to Run Locally

Open a terminal in the project directory and run:

    python -m http.server 8000

Open the following address in your browser:

http://localhost:8000

## Automated Testing

Run the automated tests using Node.js:

    node --test --experimental-test-coverage tests/converter.test.mjs

### Test Results

- Total tests: 27
- Passed: 27
- Failed: 0
- Line coverage: 100%
- Branch coverage: 100%
- Function coverage: 100%

The conversion engine exceeded the required coverage target of 80%.

Coverage applies to the conversion module, not the entire application.

![Test Results](docs/evidence/UnitFlow_Test_Results.png)

## Architecture Decision Records (ADRs)

The following records document the key architectural decisions made during the development of UnitFlow.

- [ADR-001: Separation of the Conversion Engine](docs/adr/ADR-001.md)
- [ADR-002: Automated Node.js Testing](docs/adr/ADR-002.md)
- [ADR-003: Client-Side Storage and Static Hosting](docs/adr/ADR-003.md)

## Architecture Diagrams

### Context Diagram

![Context Diagram](docs/01_Context.png)

### Component Diagram

![Component Diagram](docs/02_Component.png)

### Deployment Diagram — Local and Production Environments

![Deployment Diagram](docs/03_Deployment.png)

## Application Preview

![UnitFlow Interface](docs/evidence/UnitFlow_Interface.png)

## Deployment

UnitFlow is successfully deployed on GitHub Pages using the main branch and root directory.

- **Live Application:** https://smp588.github.io/UnitFlow/
- **GitHub Repository:** https://github.com/SMP588/UnitFlow
- **Hosting Platform:** GitHub Pages
- **Deployment Status:** Successfully deployed
- **Protocol:** HTTPS

### Deployment Evidence

![UnitFlow Deployment](docs/evidence/UnitFlow_Deployment.png)

## Academic Information

- University: Bay Atlantic University
- Course: CMPS 570 — Software Architecture
- Instructor: Dr. Tsige Tessema
- Student: Santiago Mejia
- Project: 10 — Unit Converter with Test Suite
- Main Quality Attribute: Testability
- Semester: Fall 2026
