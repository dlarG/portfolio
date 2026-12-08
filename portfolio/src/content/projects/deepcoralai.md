---
title: "DeepCoralAI"
summary: "A deep learning-based system for analyzing coral reef images and estimating coral cover through computer vision and image segmentation."
category: "research"
tech:
  [
    "Python",
    "React",
    "Flask",
    "YOLOv11",
    "U-Net",
    "PostgreSQL",
    "PostGIS",
    "Docker",
  ]
featured: true
---

## Overview

DeepCoralAI is a computer vision project focused on the analysis of coral reef images to support coral cover estimation and marine ecosystem monitoring. It uses deep learning techniques to identify and segment coral regions from underwater images, helping transform image data into information that can support reef assessment.

## Problem

Manual coral cover assessment can be time-consuming and may involve repetitive image interpretation. An automated approach can help researchers process reef images more efficiently and consistently.

## Objectives

- Develop a computer vision workflow for coral reef image analysis.
- Detect and identify relevant regions in coral image data.
- Segment coral regions to support coral cover estimation.
- Provide a system for viewing and managing image analysis results.

## My Contribution

I worked as the lead programmer, contributing to the development and integration of the system's web application, backend, database, and deep learning workflow.

## Technical Implementation

The project combines object detection and image segmentation in a multi-stage workflow:

1. **Object Detection:** YOLOv11 is used to detect relevant regions in coral reef images.
2. **Image Transformation:** Detected regions are processed and transformed into a standardized format for further analysis.
3. **Image Segmentation:** U-Net is used to segment coral regions at the pixel level.
4. **Data Management:** PostgreSQL and PostGIS support the storage and management of project data.
5. **Web Application:** A React frontend communicates with a Flask backend to provide the system interface and processing workflow.

## Technologies Used

- **Frontend:** React
- **Backend:** Flask, Python
- **Object Detection:** YOLOv11
- **Image Segmentation:** U-Net
- **Database:** PostgreSQL, PostGIS
- **Deployment and Environment:** Docker

## Research and Results

The project explored the use of deep learning for coral image analysis. During evaluation, the segmentation model achieved a Mean IoU of 0.498 and a Dice coefficient of 0.648.

## Impact

DeepCoralAI demonstrates how computer vision and deep learning can be applied to marine conservation research. It provides a foundation for developing more efficient image-based coral monitoring and assessment workflows.

## Gallery

<!-- Add system screenshots, sample input images, detection results, and segmentation outputs here. -->

## Links

<!-- Add repository, publication, or demonstration links when available. -->
