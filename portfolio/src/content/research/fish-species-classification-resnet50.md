---
title: "Leveraging ResNet-50 for Automated Image-Based Fish Species Classification"
abstract: "This study explores the use of ResNet-50 for automated classification of 75 fish species using image data from FishBase. Through image preprocessing, data augmentation, and deep learning, the model achieved 87.79% validation accuracy, demonstrating the potential of computer vision for fish species identification."
status: "published"
authors:
  [
    "Gerald Catina",
    "Jiesyl Mosot Mamites",
    "Jannie Fleur Villar Orano",
    "Gil Gabornes Dialogo",
    "Jonah Flor Orano Maaghop",
    "Rene Canega Radaza",
  ]
tech:
  [
    "Python",
    "ResNet-50",
    "Deep Learning",
    "Computer Vision",
    "Image Classification",
    "FishBase",
  ]
featured: true
---

## Abstract

The identification of fish species through visual inspection can be challenging, particularly when dealing with a large number of species that exhibit similar physical characteristics. Manual identification requires specialized knowledge and can become time-consuming when processing extensive collections of fish images.

This study explores the application of deep learning for automated fish species classification using ResNet-50, a convolutional neural network architecture. The model was developed to classify images belonging to 75 different fish species using image data obtained from the FishBase dataset.

The methodology involved image preprocessing techniques, including resizing, normalization, and background adjustments, to prepare the images for model training. Data augmentation techniques such as rotation, flipping, and color jitter were also applied to increase training data variability and improve the model's ability to recognize fish under different visual conditions.

Experimental evaluation produced a validation accuracy of 87.79%, with a precision of 87.56% and recall of 86.36%. The results demonstrate the potential of ResNet-50 for automated fish species recognition while highlighting challenges involving underrepresented species and visually similar classes.

The study contributes to the application of artificial intelligence and computer vision in aquatic biodiversity research, with potential applications in fisheries, aquaculture, and automated fish identification systems.

## 1. Research Background

Fish species identification plays an important role in aquatic biodiversity monitoring, fisheries management, and marine ecosystem research. Accurate identification helps researchers understand species distribution, monitor biodiversity, and support the sustainable management of aquatic resources.

Traditional fish identification often relies on physical characteristics such as body shape, coloration, fin structure, scale patterns, and other morphological features.

However, identifying fish species can be challenging when different species share similar visual characteristics. Variations in lighting, image orientation, background conditions, and image quality can also affect the identification process.

With advances in artificial intelligence, particularly deep learning and computer vision, image-based classification has become a promising approach for automating visual recognition tasks.

Convolutional neural networks (CNNs) can automatically learn relevant visual features from images, reducing the need to manually define characteristics for every species.

This research investigates the use of ResNet-50 to classify fish species from image data, exploring how deep learning can support automated species identification.

## 2. Research Problem

Identifying fish species from images presents several challenges, particularly when working with numerous species that have similar visual characteristics.

The study addresses the following challenges:

- **Visual Similarities Between Species:** Different fish species may share similar body shapes, coloration, and morphological features, making classification difficult.
- **Variations in Image Conditions:** Differences in lighting, orientation, background, and image quality can affect the visual appearance of fish.
- **Dataset Imbalance:** Some species may have fewer available images than others, potentially affecting the model's ability to learn representative features.
- **Manual Identification Requirements:** Traditional image-based identification may require considerable time and specialized knowledge when dealing with large collections of fish images.

These challenges motivate the exploration of a deep learning-based classification approach capable of learning visual patterns and distinguishing among multiple fish species.

## 3. Research Objectives

The general objective of this study is to develop an image-based fish species classification approach using the ResNet-50 deep learning architecture.

Specifically, the study aims to:

- Utilize the FishBase dataset for developing a multi-class fish species classification model.
- Apply image preprocessing techniques to prepare fish images for model training.
- Implement data augmentation techniques to introduce visual variations in the training dataset.
- Develop a ResNet-50-based classification model capable of identifying 75 fish species.
- Evaluate the model using validation accuracy, precision, and recall.
- Examine classification challenges involving visually similar species and underrepresented classes.

## 4. Methodological Approach

### 4.1. Dataset Collection and Preparation

The study utilizes fish image data from the FishBase dataset, covering 75 different fish species.

The collected images serve as the primary input for training and evaluating the classification model.

Before model development, the dataset is organized according to the corresponding species labels. This allows the model to learn the visual characteristics associated with each target class.

The diversity of the dataset is important because the model must learn to recognize fish despite variations in their appearance and image conditions.

### 4.2. Image Preprocessing

Image preprocessing is performed to prepare the collected images for input into the deep learning model.

The preprocessing stage includes the following techniques:

- **Image Resizing:** Standardizes image dimensions to match the input requirements of the ResNet-50 architecture.
- **Normalization:** Adjusts image pixel values to provide consistent numerical inputs during model training.
- **Background Adjustments:** Helps address background-related variations that may influence the visual information presented to the model.

These preprocessing steps help establish a more consistent input representation for the classification process.

### 4.3. Data Augmentation

Data augmentation is applied to introduce additional visual variations into the training dataset.

This helps expose the model to different appearances of fish images and may reduce its dependence on specific image orientations or visual conditions.

The augmentation techniques include:

- **Rotation:** Changes the orientation of fish images to improve recognition across different viewing angles.
- **Flipping:** Introduces horizontally or vertically flipped image variations, depending on the applied augmentation configuration.
- **Color Jitter:** Adjusts image color properties to simulate variations in brightness, contrast, and color appearance.

These techniques increase the diversity of the training inputs and help the model learn more robust visual representations.

### 4.4. ResNet-50 Architecture

The study employs ResNet-50, a deep convolutional neural network architecture designed for image recognition and classification tasks.

ResNet-50 uses residual connections, which allow information to pass through shortcut connections between network layers. These connections help address optimization difficulties associated with training deeper neural networks.

Through its convolutional layers, the architecture learns hierarchical image features, beginning with relatively simple visual patterns and progressing toward more complex representations.

For fish species classification, these learned features can represent characteristics such as:

- Body shape and structure
- Color patterns and distribution
- Fin shapes and arrangements
- Distinctive visual markings
- Other species-specific image features

The learned representations are used by the classification component to predict the corresponding fish species among the 75 target classes.

### 4.5. Model Training and Classification

The prepared fish images are used to train the ResNet-50-based classification model.

During training, the network learns the relationship between the visual features of each fish image and its corresponding species label.

The classification process involves two main stages:

1. **Feature Learning:** The convolutional layers extract relevant visual patterns and representations from the input fish images.
2. **Species Prediction:** The classification layer uses the learned representations to determine the most likely species among the available classes.

The trained model is then evaluated using validation data to assess its classification performance.

### 4.6. Model Evaluation

The classification model is evaluated using standard classification metrics.

The study reports the following evaluation measures:

- **Accuracy:** Measures the overall proportion of correctly classified fish images.
- **Precision:** Measures how often the model's positive predictions are correct, considered across the classification task.
- **Recall:** Measures the model's ability to correctly identify the actual instances belonging to the target classes.

These metrics provide complementary perspectives on classification performance and help assess the model beyond its overall accuracy.

## 5. Key Contributions

The study contributes to automated fish species recognition through the following:

- **Multi-Class Fish Classification:** Explores automated classification across 75 different fish species.
- **Deep Learning Application:** Applies ResNet-50 to learn visual representations for fish species identification.
- **Image Preprocessing:** Utilizes resizing, normalization, and background adjustments to prepare fish images for classification.
- **Data Augmentation:** Applies rotation, flipping, and color jitter to introduce additional visual variations during training.
- **Performance Evaluation:** Assesses the model using accuracy, precision, and recall.
- **Aquatic Biodiversity Applications:** Demonstrates the potential of image-based deep learning for supporting fish identification and aquatic research.

## 6. Results and Discussion

The experimental results demonstrate that the ResNet-50-based model can effectively classify fish images across the 75 target species.

The model achieved the following validation performance:

| Evaluation Metric   | Result |
| ------------------- | -----: |
| Validation Accuracy | 87.79% |
| Precision           | 87.56% |
| Recall              | 86.36% |

The validation accuracy of 87.79% indicates that the model correctly classified a substantial proportion of the evaluated validation images.

The precision of 87.56% reflects the reliability of the model's positive classification predictions, while the recall of 86.36% indicates its ability to identify actual instances of the target classes.

Despite these results, classification errors were observed, particularly among underrepresented species and classes with visually similar characteristics.

These challenges suggest that the availability and diversity of training images, as well as the distinctiveness of species-specific visual features, can influence classification performance.

The results demonstrate the potential of ResNet-50 for automated fish species recognition while highlighting opportunities for further improvements in dataset representation and model performance.

## 7. Research Significance

This research demonstrates the potential of deep learning in automating fish species identification through image-based classification.

By learning visual representations from fish images, the ResNet-50 model provides an approach that can assist in distinguishing multiple species without requiring manual identification of every image.

The findings may contribute to the development of technology-assisted tools for aquatic biodiversity research, fisheries, and aquaculture.

### 7.1. Potential Applications

**Aquatic Biodiversity Monitoring**

Automated fish classification can support the processing of fish images collected during biodiversity surveys and aquatic ecosystem assessments.

**Fisheries and Aquaculture**

Image-based classification may assist in identifying fish species in fisheries and aquaculture-related activities, subject to further validation in real-world operating conditions.

**Automated Fish Identification Systems**

The classification approach may serve as a foundation for future applications that allow users to submit fish images and receive predicted species classifications.

### 7.2. Sustainable Development Goals

**SDG 14 – Life Below Water**

The research is relevant to Sustainable Development Goal 14, which focuses on conserving and sustainably using oceans, seas, and marine resources.

Automated fish species identification can contribute to research and monitoring activities involving aquatic biodiversity and marine ecosystem observation.

## 8. Limitations and Future Directions

Although the study demonstrates promising classification performance, several limitations should be considered.

- **Dataset Representation:** Underrepresented fish species may have insufficient image samples, affecting the model's ability to learn their characteristics.
- **Visual Similarities:** Species with similar morphological features may be difficult to distinguish using image-based classification alone.
- **Image Quality and Conditions:** Changes in lighting, image resolution, background, and orientation may affect classification performance.
- **Generalization:** Performance on the FishBase dataset does not automatically establish equivalent performance on images captured in uncontrolled real-world environments.
- **Class-Level Performance:** Overall accuracy may not fully represent how well the model performs on every individual species.

Future research may explore the following improvements:

- Expanding the dataset to include more images of underrepresented fish species.
- Investigating additional data augmentation techniques to improve visual diversity.
- Comparing ResNet-50 with other CNN and vision-based architectures.
- Exploring transfer learning and fine-tuning strategies.
- Evaluating per-class precision, recall, and F1-score to identify species that require further improvement.
- Testing the model using independently collected fish images to assess its generalization to real-world conditions.
- Exploring deployment in mobile or embedded applications for practical fish identification.

## 9. Publication Information

- **Publication Status:** Published / Indexed
- **Publication Venue:** ISMSI '26: Proceedings of the 2026 10th International Conference on Intelligent Systems, Metaheuristics & Swarm Intelligence
- **Publication Year:** 25 September 2026
- **DOI:** <!-- Add actual DOI -->
- **Publication URL:** https://dl.acm.org/doi/full/10.1145/3820820.3820856
- **Authors:** Gerald Catina, Jiesyl Mosot Mamites, Jannie Fleur Villar Orano, Gil Gabornes Dialogo, Jonah Flor Orano Maaghop, Rene Canega Radaza

## 10. Gallery

Suggested research figures to include:

1. Sample images from the FishBase dataset.
2. Examples of the 75 target fish species.
3. Sample images before and after preprocessing.
4. Examples of augmented fish images.
5. Overview of the ResNet-50 classification architecture.
6. Training and validation accuracy and loss curves, if available.
7. Confusion matrix showing classification performance across species, if available.
8. Examples of correctly classified fish images.
9. Examples of misclassified images, particularly visually similar species.

## References

<!-- Add the actual references cited in the published research. -->

## Links

<!-- Add the official publication link, DOI, source repository, and related project demonstration, if available. -->
