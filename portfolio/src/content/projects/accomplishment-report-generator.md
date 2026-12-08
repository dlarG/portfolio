---
title: "AI-Assisted Monthly Accomplishment Report Generator"
summary: "A local LLM-assisted application that helps generate structured faculty accomplishment reports from activity summaries and supporting evidence."
category: "independent"
tech:
  ["React", "Vite", "Tailwind CSS", "FastAPI", "Python", "Ollama", "Qwen3.5"]
featured: true
---

## Overview

The AI-Assisted Monthly Accomplishment Report Generator is a web application designed to assist faculty members in preparing their periodic accomplishment reports.

It uses a locally hosted Large Language Model (LLM) to transform activity summaries into structured report entries based on a predefined reporting format. The system is intended to reduce repetitive writing and help organize faculty activities into a more consistent format.

## Problem

Preparing periodic accomplishment reports requires faculty members to document their activities, organize descriptions, and follow a specific institutional template.

This process can become repetitive, particularly when reports cover multiple activities and require supporting documentation. Converting informal activity notes into clear, professional accomplishment statements can also take additional time.

## Objectives

- Assist faculty members in preparing accomplishment reports.
- Transform activity summaries into structured report entries.
- Follow a predefined institutional report format.
- Explore the practical use of locally hosted LLMs in administrative workflows.
- Reduce repetitive report-writing tasks.

## My Contribution

I developed the application as a personal learning and development project, handling the frontend, backend, LLM integration, and report-generation workflow.

## Key Features

- **Activity Summary Input:** Accepts faculty activity descriptions as the primary input for report generation.
- **AI-Assisted Writing:** Uses an LLM to transform activity notes into clearer and more structured accomplishment statements.
- **Report Formatting:** Organizes generated content according to the intended institutional report format.
- **Supporting Evidence:** Supports the inclusion of screenshots and other documentation as report evidence.
- **Knowledge Base:** Designed to incorporate previous reports and reference materials to help guide report generation.
- **Local LLM Integration:** Uses Ollama to run the language model locally rather than relying on a hosted LLM API.

## Technical Implementation

The application follows a frontend-backend architecture:

1. **Frontend:** React, Vite, and Tailwind CSS provide the user interface for entering activities and reviewing generated reports.
2. **Backend:** FastAPI handles application logic and communication with the language model.
3. **Language Model:** Ollama runs the Qwen3.5 model locally for AI-assisted text generation.
4. **Knowledge Base:** Reference materials and previous reports are intended to provide contextual guidance for report generation.

## Technologies Used

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** FastAPI, Python
- **LLM Runtime:** Ollama
- **Language Model:** Qwen3.5

## Development Focus

This project also serves as an exploration of practical LLM integration, prompt engineering, and knowledge-assisted text generation. It investigates how locally hosted language models can be used to support routine administrative tasks.

## Gallery

<!-- Add screenshots of the input form, generated report, evidence layout, and application interface. -->

## Links

<!-- Add repository or demonstration link when available. -->
