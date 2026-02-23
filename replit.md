# AI-Powered Financial Management System

## Overview
A complete autonomous financial management platform built with Next.js and a Python AI Agent.
Features include Clerk authentication, receipt scanning with Gemini AI, and autonomous financial insights.

## Project Structure
- `/`: Next.js frontend and server actions.
- `/ai-agent`: Python FastAPI backend for financial analysis and autonomous agents.
- `/prisma`: Database schema and migrations.

## Setup
- **Frontend**: Runs on port 5000. Uses Clerk for auth and Gemini for OCR.
- **AI Agent**: Runs on port 8000. Uses Anthropic and Gemini for financial logic.
- **Database**: Connected to Supabase via DATABASE_URL.

## Recent Changes
- Configured Replit environment with all necessary secrets.
- Improved receipt scanning prompt for better accuracy.
- Set up dual-workflow for Next.js and AI Agent.
- Installed all Python dependencies for the AI Agent.
