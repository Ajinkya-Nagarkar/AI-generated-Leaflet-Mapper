# 🧠🗺️ AI-Generated Leaflet Mapper

<p align="center">
  <em>
    An AI-assisted web mapping prototype generated using DYAD + a local LLM (Ollama),
    and refined through human-in-the-loop debugging.
  </em>
</p>

<p align="center">
  <img src="screenshots/running_app-1.png" width="75%" alt="Running Leaflet App Screenshot">
</p>

---

## ✨ Overview

This project demonstrates how **AI-assisted development tools** can be used to rapidly generate functional frontend applications for spatial visualization.

Using **DYAD** connected to a **locally hosted LLM via Ollama**, an initial Leaflet-based mapping app was generated from natural-language instructions and then **manually refined** to ensure correctness and usability.

The result is a lightweight, browser-based tool that plots geographic coordinates interactively on a map.

---

## 🤖 AI-Assisted Development Workflow

<p align="center">
  <img src="screenshots/dyad-environment.gif" width="80%" alt="DYAD Environment">
</p>

The development process followed a **human-in-the-loop AI workflow**:

1. A natural-language description of the app was provided to **DYAD**
2. DYAD used a local LLM (via **Ollama**, e.g., Gemma) to generate:
   - HTML
   - CSS
   - JavaScript
3. The generated code was reviewed and **manually corrected** to:
   - Fix coordinate input handling
   - Correct map update and marker placement logic
   - Improve structural clarity

This repo focuses on **evaluating, adapting, and fixing AI-generated code**, not blind generation.

---

## 🗺️ Application Features

<p align="center">
  <img src="screenshots/running_app-2.png" width="75%" alt="Map Marker Example">
</p>

- 🌍 Interactive map rendered using **Leaflet**
- ✏️ Manual latitude / longitude input
- 📍 Dynamic marker placement
- ⚡ Fully client-side (no backend, no database)
- 🧪 Prototype-style, fast to run and inspect

---

## 🛠️ Human-in-the-Loop Refinements

<p align="center">
  <img src="screenshots/generated_code.jpeg" width="80%" alt="AI Generated Code">
</p>

While the AI-generated output provided a strong starting point, several issues required manual intervention:

- Incorrect handling of latitude vs longitude inputs
- Event listeners that did not update the map state correctly
- Minor structural and readability improvements in JavaScript

These refinements highlight the importance of **developer judgment when working with LLM-generated code**.

---

## 🧰 Tech Stack

| Category | Tools |
|------|------|
| AI Tooling | DYAD |
| LLM Runtime | Ollama |
| Model | Gemma (2B) |
| Mapping | Leaflet |
| Frontend | HTML, CSS, JavaScript |

---

## 🚀 Running the App Locally

No build tools or server required.

```bash
git clone https://github.com/Ajinkya-Nagarkar/AI-generated-Leaflet-Mapper.git
```

Then simply open:
```bash
app/index.html
```
Enter latitude and longitude values to visualize them on the map.