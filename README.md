\
# Salamander Tracker — Centroid Finder Frontend

## Overview

Centroid Tracker is a React-based web application that provides an interactive interface for color-based object tracking in videos.
Users can select a video, configure a target color and threshold, preview detected pixels and their centroid, submit a video for processing, and download the resulting coordinates as a CSV file.

## Application Demo

![Centroid Finder Demo](docs/centroid_demo.gif)

The demonstration showcases the frontend interface, including interactive color-based object detection, centroid visualization, and video processing functionality.

## Related Repository

The Java video processor and Express REST API are maintained in a separate repository:

[Centroid Finder Backend](https://github.com/kacastillo/centroid-finder)

## Features

- Video selection from the backend
- Original video frame preview
- Interactive black-and-white image binarization
- Target color selection
- Eyedropper tool for selecting colors directly from an image
- Adjustable color distance threshold
- Real-time centroid visualization
- Asynchronous video processing
- Automatic processing status polling
- CSV result downloads
- Loading indicators and error messages
- Mock and real API development modes
- Automated logic and end-to-end tests

## Screenshots

Additional application screenshots are available in the
[docs/screenshots](docs/screenshots) directory.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React | User interface |
| Vite | Development server and build tooling |
| React Router | Client-side navigation |
| Material UI | Interface components and styling |
| JavaScript | Image processing and application logic |
| Mocha | Logic testing |
| Cypress | End-to-end testing |
| ESLint | Code quality |
| Git and GitHub | Version control |

## Application Architecture

```mermaid
flowchart TD
    A[Video Chooser] --> B[Preview Page]
    B --> C[Color and Threshold Controls]
    C --> D[Image Binarization]
    D --> E[Centroid Preview]
    E --> F[Process Button]
    F --> G[API Layer]
    G --> H[Express Server]
    H --> I[Java Processor]
    I --> H
    H --> J[Job Status]
    J --> K[CSV Download]
```

The frontend communicates with the Express server through an API abstraction layer.

The same interface supports mock data during development and real HTTP requests when connected to the backend.


## Installation and Setup

```bash
git clone https://github.com/kacastillo/centroid-finder-frontend.git
git clone https://github.com/kacastillo/centroid-finder.git
```

Recommended directory structure:

```text
workspace/
├── centroid-finder/
└── centroid-finder-frontend/
```

### Environment Configuration

The repository includes separate environment configuration files:

```text
.env.api
.env.mock
```

The `VITE_USE_MOCK` environment variable controls whether the API layer uses mock data or real server requests.

## Using the Application

### 1. Select a Video

Navigate to the video chooser and select a video from the available options.

### 2. Configure Detection Settings

Choose the target color using the color picker or select a pixel directly from the original image using the eyedropper.

Adjust the threshold to control how closely pixels must match the selected color.

### 3. Preview the Results

The application displays the original image alongside a binarized representation.

The centroid of the largest detected group is indicated with a green marker.

The preview updates as the detection settings change.

### 4. Process the Video

Select the processing button to submit the selected video and detection settings to the backend.

### 5. Monitor Processing Status

The application periodically checks the status of the processing job.

The interface displays whether the job is processing, completed, or failed.

### 6. Download the Results

Once processing completes successfully, download the generated CSV file containing the timestamp and centroid coordinates.

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Home page |
| `/videos` | Video selection page |
| `/preview/:filename` | Video preview and processing controls |

## Image Processing Logic

The frontend contains a JavaScript implementation of the image processing algorithms used by the Java backend.

This allows users to preview detection results before submitting the entire video for processing.

### Color Distance

Calculates the Euclidean distance between an image pixel and the selected RGB target color.

```text
distance = sqrt(
    (R1 - R2)^2 +
    (G1 - G2)^2 +
    (B1 - B2)^2
)
```

### Image Binarization

Classifies pixels as matching or non-matching based on the selected threshold.

A lower threshold produces stricter color matching, while a higher threshold includes a wider range of colors.

### Connected Component Detection

Uses depth-first search to identify connected groups of matching pixels.

The largest connected group is selected as the detected object.

### Centroid Detection

Calculates the center of the largest matching group and displays its location on the preview.

```text
centroidX = sum of x coordinates / number of pixels
centroidY = sum of y coordinates / number of pixels
```

The frontend implementation is intended to remain consistent with the Java processor's detection logic.

## Project Structure

```text
centroid-finder-frontend/
├── cypress/
│   └── e2e/
├── docs/
│   ├── screenshots/
│   └── centroid_demo.gif
├── public/
├── src/
│   ├── api/
│   ├── components/
│   ├── hoc/
│   ├── hooks/
│   ├── lib/
│   ├── mock/
│   └── pages/
├── test/
├── .env.api
├── .env.mock
├── cypress.config.js
├── eslint.config.js
├── package.json
├── vite.config.js
└── README.md
```

### Source Directory Responsibilities

| Directory | Responsibility |
| --- | --- |
| `api/` | Backend communication and mock API selection |
| `components/` | Reusable user interface components |
| `hoc/` | Shared loading and error handling |
| `hooks/` | Reusable stateful logic and job polling |
| `lib/` | Color distance, binarization, and centroid algorithms |
| `mock/` | Mock application data |
| `pages/` | Application page components |
| `test/` | Image processing logic tests |
| `cypress/` | End-to-end tests |
| `docs/` | Application screenshots and demonstration GIF |

## API Integration

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/videos` | Retrieve available videos |
| GET | `/thumbnail/:filename` | Retrieve the first video frame |
| POST | `/process/:filename` | Start video processing |
| GET | `/process/:jobId/status` | Retrieve processing status |
| GET | `/results/:jobId.csv` | Download processing results |

API requests are managed through the frontend API layer to separate server communication from user interface components.

The `useJobStatus` hook handles repeated status requests until a processing job reaches a terminal state.

## Processing Workflow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API as Express API
    participant Processor as Java Processor

    User->>Frontend: Select video
    Frontend->>API: Request thumbnail
    API-->>Frontend: Return JPEG image
    User->>Frontend: Adjust color and threshold
    Frontend->>Frontend: Update centroid preview
    User->>Frontend: Process video
    Frontend->>API: Submit processing request
    API->>Processor: Start processing job
    API-->>Frontend: Return job ID

    loop Until processing completes
        Frontend->>API: Request job status
        API-->>Frontend: Return current status
    end

    Processor-->>API: Generate CSV results
    Frontend->>API: Request completed results
    API-->>Frontend: Return CSV file
    Frontend-->>User: Download results
```

## Current Limitations

- The preview uses the first frame of the selected video.
- Videos cannot currently be uploaded through the interface.
- Detection accuracy depends on the selected color and threshold.
- The application tracks the largest matching connected group.
- Real video processing requires the backend and Java processor.

## Team

### Kate Nguyen

GitHub: [@MeoMeoDestroyer](https://github.com/MeoMeoDestroyer)

Contributions:

- Application setup
- JavaScript image processing algorithms
- Image processing logic tests
- Live preview canvases
- Detection controls
- Preview page
- Eyedropper functionality

### Kelley Castillo

GitHub: [@kacastillo](https://github.com/kacastillo)

Contributions:

- API integration
- Mock data implementation
- Video chooser
- Loading and error handling
- Processing button
- Job status tracking
- Cypress configuration
- End-to-end testing