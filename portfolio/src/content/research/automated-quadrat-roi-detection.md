---
title: "An AI-based Approach for Automated Region-of-Interest Detection and Cropping in Underwater Coral Reef Quadrat Imagery"
abstract: "This study presents a YOLO-based approach for automatically detecting and extracting standardized quadrat regions from underwater coral reef imagery. By automating region-of-interest identification and cropping, the approach aims to reduce manual preprocessing and provide consistent image inputs for subsequent coral segmentation and cover estimation."
status: "published"
authors:
  [
    "Gerald Catina",
    "Jannie Fleur Villar Orano",
    "Denissa Taneo Doron",
    "Rinvee Escobidal Betonio",
    "Jefferson Serano Itaok",
    "Jonas Arcken Malaki Salac",
    "Jerome Jack Oben Napala",
  ]
tech:
  [
    "Python",
    "YOLO",
    "Deep Learning",
    "Computer Vision",
    "Object Detection",
    "Image Processing",
  ]
featured: true
---

## Abstract

Automated estimation of live coral cover relies heavily on consistent image preprocessing, particularly the correct identification and extraction of standardized survey areas such as 1×1-meter quadrats. However, manual cropping of quadrat regions from underwater images is time-consuming, labor-intensive, and prone to inconsistency due to variations in camera angle, distance, and image quality.

To address these challenges, this study presents an AI-based approach for automated region-of-interest (ROI) cropping in underwater coral reef imagery. The proposed method utilizes a YOLO-based object detection model trained to detect and segment quadrat boundaries, enabling the automatic isolation of the target survey area from raw underwater images.

The model was trained using annotated quadrat images and enhanced through data augmentation techniques to improve robustness to variations in image geometry, including rotation, scaling, and perspective. Experimental results demonstrate that the model effectively identifies quadrat regions across diverse image scenarios, significantly reducing the need for manual preprocessing.

Automated ROI cropping contributes to more consistent image inputs for subsequent segmentation and coral cover estimation tasks, improving workflow efficiency and supporting scalable reef monitoring efforts. This approach provides a practical preprocessing solution for coral reef assessment systems and aligns with global efforts toward sustainable marine ecosystem monitoring under Sustainable Development Goal 14: Life Below Water.

## 1. Research Background

Coral reefs are among the most important marine ecosystems, providing habitats for diverse marine organisms and supporting ecological balance, coastal protection, and marine biodiversity. Monitoring coral reef conditions is therefore essential for understanding ecosystem health and supporting conservation initiatives.

One approach to assessing reef conditions is the estimation of live coral cover using underwater imagery. Standardized quadrat photography, particularly images captured within 1×1-meter survey areas, provides a visual basis for examining coral composition and estimating the proportion of living coral within a defined region.

However, before image segmentation and coral cover estimation can be performed, the relevant quadrat region must first be identified and extracted from the original underwater photograph.

This preprocessing step can become challenging when dealing with large collections of underwater images. Variations in camera positioning, viewing angle, distance, perspective, lighting, and image quality can make manual identification and cropping difficult to standardize.

These challenges highlight the need for an automated approach that can consistently identify quadrat boundaries and extract the corresponding regions from underwater images.

This research explores the application of deep learning and computer vision to automate this preprocessing task through YOLO-based region detection and cropping.

## 2. Research Problem

Manual identification and extraction of quadrat regions introduce additional processing time and may result in inconsistencies across image datasets.

The main challenges addressed by this study include:

- **Variations in Image Geometry:** Underwater images may contain rotated, tilted, or perspective-distorted quadrats.
- **Inconsistent Image Acquisition:** Differences in camera distance and positioning can affect the appearance and dimensions of quadrat boundaries.
- **Manual Preprocessing Requirements:** Identifying and cropping quadrat regions individually can become labor-intensive when processing numerous images.
- **Inconsistent Input Regions:** Differences in manual cropping may affect the consistency of images used for subsequent coral segmentation and cover estimation.

The study investigates whether a YOLO-based model can automate quadrat identification and extraction to address these preprocessing challenges.

## 3. Research Objectives

The general objective of this study is to develop an AI-based approach for automated region-of-interest detection and cropping in underwater coral reef quadrat imagery.

Specifically, the study aims to:

- Develop a YOLO-based model capable of identifying quadrat regions in underwater coral reef images.
- Automate the detection and localization of quadrat boundaries.
- Extract standardized quadrat regions from raw underwater images.
- Apply data augmentation techniques to improve model robustness against variations in image geometry.
- Reduce the dependence on manual identification and cropping of quadrat regions.
- Provide a consistent image preprocessing approach that can support subsequent coral segmentation and cover estimation tasks.

## 4. Methodological Approach

### 4.1. Dataset Preparation and Annotation

Underwater coral reef images containing quadrat regions are collected and prepared for model development.

The images are annotated to identify the relevant quadrat boundaries, providing the training information required by the YOLO-based model.

Proper annotation is important because the model learns to recognize the visual characteristics and spatial boundaries of the target quadrat regions from the labeled examples.

### 4.2. Data Preprocessing and Augmentation

The collected images undergo preprocessing and augmentation to improve the diversity of the training data.

Underwater images may exhibit substantial variations in orientation, scale, and perspective. Data augmentation helps expose the model to these variations during training.

The augmentation techniques include:

- **Rotation:** Introduces changes in image orientation to improve recognition of differently positioned quadrats.
- **Scaling:** Simulates variations in the apparent size of quadrats caused by differences in camera distance.
- **Perspective-related transformations:** Introduces geometric variations that resemble changes in camera angle and viewing perspective.

These transformations help improve the model's ability to identify quadrat regions under different image acquisition conditions.

### 4.3. YOLO-Based Quadrat Detection

A YOLO-based deep learning model is trained using the annotated underwater quadrat images.

The model learns visual features associated with quadrat boundaries and uses these features to identify and localize the target survey region.

By learning from different image orientations, scales, and geometric variations, the model aims to recognize quadrat regions even when they do not appear in a perfectly aligned position.

### 4.4. Automated Region-of-Interest Extraction

Following quadrat detection, the identified region is used to isolate the target survey area from the original underwater image.

The cropping process focuses on extracting the relevant quadrat region while excluding unnecessary surrounding image areas.

The resulting cropped image serves as a more standardized input for subsequent image analysis tasks.

### 4.5. Integration with Coral Segmentation and Cover Estimation

The extracted quadrat images can be used as inputs for subsequent coral image segmentation and live coral cover estimation.

This establishes automated quadrat detection and cropping as an initial preprocessing stage in a broader computer vision workflow for coral reef assessment.

The separation of quadrat identification from subsequent segmentation tasks allows the preprocessing stage to focus specifically on locating and standardizing the survey region before coral classification or segmentation is performed.

## 5. Key Contributions

The study contributes to the application of artificial intelligence in underwater image processing through the following:

- **Automated Quadrat Identification:** Applies YOLO-based detection to identify quadrat regions in underwater coral reef images.
- **Automated ROI Cropping:** Provides an approach for extracting relevant survey regions from raw underwater photographs.
- **Geometric Variation Handling:** Uses data augmentation to expose the model to variations in orientation, scale, and perspective.
- **Standardized Image Preprocessing:** Helps produce more consistent image inputs for subsequent coral analysis.
- **Support for Automated Reef Monitoring:** Establishes a preprocessing approach that can be incorporated into broader coral segmentation and cover estimation workflows.

## 6. Results and Discussion

The experimental results demonstrate that the YOLO-based model can effectively identify quadrat regions across diverse underwater image scenarios.

The use of data augmentation helps address variations in image geometry, allowing the model to handle differences in quadrat orientation, scale, and perspective.

Automating the detection and cropping process reduces the need to manually identify and extract each quadrat region. This provides a more consistent preprocessing workflow and helps prepare underwater images for subsequent coral analysis.

The findings highlight the potential of object detection models in addressing preprocessing challenges in marine computer vision applications.

**Research Evaluation**

<!-- Add your actual experimental metrics here, such as precision, recall, mAP50, mAP50-95, and inference time, if reported in the paper. -->

| Evaluation Metric | Result              |
| ----------------- | ------------------- |
| Precision         | <!-- Add result --> |
| Recall            | <!-- Add result --> |
| mAP@50            | <!-- Add result --> |
| mAP@50-95         | <!-- Add result --> |

<!-- If these metrics were not included in the published study, remove this table rather than presenting incomplete results. -->

## 7. Research Significance

The study demonstrates how deep learning can help address the preprocessing challenges associated with underwater coral reef image analysis.

By automating quadrat detection and cropping, the approach provides a practical way to reduce manual image preparation and improve consistency in the input data used for subsequent coral cover estimation.

The research also highlights the potential of integrating object detection into marine conservation workflows, where large collections of underwater images may need to be processed for monitoring and assessment.

### 7.1. Application in Coral Reef Monitoring

Automated ROI detection can support researchers and marine conservation practitioners by simplifying the preparation of underwater quadrat images.

It can serve as a preprocessing component in larger systems designed for coral identification, image segmentation, and live coral cover estimation.

### 7.2. Sustainable Development Goals

**SDG 14 – Life Below Water**

This research aligns with Sustainable Development Goal 14, particularly the broader objective of conserving and sustainably using marine resources.

By exploring automated image processing techniques for coral reef assessment, the study contributes to the development of technology-assisted approaches for marine ecosystem observation and monitoring.

## 8. Limitations and Future Directions

Although the proposed approach demonstrates the potential of automated quadrat detection, several considerations remain important for its application in different underwater environments.

- Detection performance may vary depending on image quality, lighting, water visibility, and quadrat appearance.
- Significant perspective distortion may affect the accuracy of quadrat boundary identification and extraction.
- The diversity and representativeness of the training dataset influence the model's ability to generalize to unseen underwater images.
- Further evaluation using additional underwater image datasets may help assess the model's robustness across different reef environments.
- Future improvements may explore more advanced geometric correction and perspective transformation techniques to produce more standardized quadrat outputs.

## 9. Publication Information

<!-- Complete these details using the actual indexed publication record. -->

- **Publication Status:** Published / Indexed
- **Publication Venue:** ISMSI '26: Proceedings of the 2026 10th International Conference on Intelligent Systems, Metaheuristics & Swarm Intelligence
- **Publication Year:** 25 September 2026
- **DOI:** <!-- DOI -->
- **Publication URL:** https://dl.acm.org/doi/full/10.1145/3820820.3820857
- **Authors:** Denissa Taneo Doron, Rinvee Escobidal Betonio, Gerald Catina, Jefferson Serrano Itaok, Jonas Arcken Malaki Salac, Jannie Fleur Villar Orano, Jerome Jack Oben Napala

## 10. Gallery

<!-- Suggested research figures:

1. Sample original underwater coral reef images.
2. Annotated quadrat boundaries used for model training.
3. YOLO-based quadrat detection results.
4. Examples of quadrat images under different orientations and perspectives.
5. Automated ROI cropping results.
6. Comparison between original underwater images and extracted quadrat regions.
7. Examples of cropped outputs prepared for subsequent coral segmentation.
-->

## References

<!-- Add the actual references cited in the published research, if you want to display them on your portfolio. -->

## Links

<!-- Add the official publication link, DOI, repository, and related project demonstration. -->
