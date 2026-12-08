---
title: "RC Column Plan Screening Prototype"
summary: "A web-based prototype that extracts reinforced concrete column information from structural drawings using OCR and performs preliminary screening based on selected NSCP 2015 provisions."
category: "independent"
tech: ["React", "FastAPI", "Python", "PaddleOCR", "SQLite", "PDF Processing"]
featured: true
---

## Overview

The RC Column Plan Screening Prototype is a web-based application designed to assist in the preliminary assessment of reinforced concrete (RC) columns using information extracted from structural engineering drawings.

The system uses Optical Character Recognition (OCR) to extract relevant column information from structural plan documents and applies predefined engineering checks based on selected provisions of the National Structural Code of the Philippines (NSCP) 2015.

Instead of requiring users to manually inspect every column schedule and input its properties individually, the prototype provides a workflow for identifying column information from multiple drawing views, consolidating extracted data, and evaluating the available information against predefined screening criteria.

The application was developed as a technical prototype to explore how OCR and automated rule-based evaluation can support the initial review of structural drawings.

## Problem Statement

Structural drawings contain important information about reinforced concrete columns, including their identifiers, dimensions, longitudinal reinforcement, transverse reinforcement, and tie spacing.

Extracting and reviewing these details can be time-consuming, particularly when the information is distributed across different drawing views, such as column location plans, schedules, and detailed reinforcement drawings.

Some drawings are digitally generated PDFs, while others may be scanned documents. This creates additional challenges for automated information extraction because of differences in text quality, formatting, layout, and drawing resolution.

The prototype addresses these challenges by combining OCR-based extraction, structured field parsing, multi-view information consolidation, and preliminary engineering checks into a single workflow.

## Objectives

- Develop a web-based application for processing structural drawing documents.
- Extract relevant reinforced concrete column information using OCR.
- Support the processing of digital and scanned PDF drawings.
- Identify and organize column properties from different drawing views.
- Consolidate extracted information while handling conflicting or missing values.
- Perform preliminary column screening based on selected NSCP 2015 provisions.
- Provide users with an organized interface for reviewing extracted information and screening results.
- Maintain user accounts and processing history for previously analyzed documents.

## System Workflow

The application follows a multi-stage processing workflow, from document upload to preliminary screening.

### 1. Document Upload and Processing

Users upload structural drawing documents in PDF format. The application processes the document and prepares its contents for text extraction.

The prototype supports two types of PDF documents:

- **Digitally generated PDFs:** Documents that contain an embedded text layer, allowing text to be extracted directly when available.
- **Scanned PDFs:** Documents that contain page images and require OCR processing to recognize their text.

### 2. OCR-Based Text Extraction

PaddleOCR is used to recognize text from drawing documents.

The OCR process identifies text regions and produces recognized text along with confidence scores associated with its recognition results.

The extracted information may include:

- Column identifiers or marks (e.g., C-1, C-2).
- Column dimensions (width and depth).
- Longitudinal reinforcement details.
- Transverse reinforcement or tie details.
- Tie spacing and confinement-zone information.

OCR results are not treated as final engineering data. They are passed through additional parsing and validation stages to organize the recognized text into structured column properties.

### 3. Field Parsing and Information Extraction

A field parser processes the recognized text and attempts to identify relevant column properties using predefined parsing rules and patterns.

The parser handles different representations of column information, including column marks, dimensions, reinforcement notation, and tie-spacing descriptions.

The extracted fields include:

| Field             | Description                                       |
| ----------------- | ------------------------------------------------- |
| Column Mark       | Identifies the column, such as C-1 or C1          |
| Dimensions        | Width and depth of the reinforced concrete column |
| Longitudinal Bars | Number and size of longitudinal reinforcing bars  |
| Tie Details       | Reinforcement details for transverse ties         |
| Tie Spacing       | Spacing between transverse                        |
