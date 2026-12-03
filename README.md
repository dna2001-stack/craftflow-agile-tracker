# CraftFlow Agile Tracker

[![Full-Stack CI](https://github.com/dna2001-stack/craftflow-agile-tracker/actions/workflows/ci.yml/badge.svg)](https://github.com/dna2001-stack/craftflow-agile-tracker/actions/workflows/ci.yml)

A full-stack **Agile User Story & Bug Tracker** built with **Java 21 + Spring Boot**, **React + Bootstrap**, **H2 SQL**, **OpenAPI/Swagger**, **Docker**, and **GitHub Actions CI**.

## Architecture
- **`backend/`** — Domain-structured Spring Boot REST API (`stories/`, `bugs/`, `shared/`) with DTO validation, `@RestControllerAdvice` error handling, Mockito unit tests, `MockMvc` integration tests, Spotless formatting, and JaCoCo coverage.
- **`frontend/`** — Light-mode React 18 + Bootstrap 5 UI with Vite dev proxy and React Testing Library (`vitest`) component tests.
- **`docker-compose.yml`** — Containerizes both services (`backend` on `:8080`, `frontend` Nginx on `:3000` proxying `/api/*`).

## Quickstart

### Option 1: Docker Compose (One Command)
```powershell
docker compose up --build
```
- UI: `http://localhost:3000`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

### Option 2: Run Tests Locally
```powershell
# Backend (11 tests: Mockito + MockMvc + Spotless + JaCoCo)
cd backend
.\mvnw.cmd -B verify

# Frontend (3 React Testing Library tests + production build)
cd ..\frontend
npm test
npm run build
```
