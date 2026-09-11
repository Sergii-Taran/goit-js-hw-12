# Image Search

A responsive image search application built with vanilla JavaScript and the
Pixabay API.

Users can search for images, browse results in a responsive gallery, load
additional images, and open full-size previews in a lightbox.

## Live Demo

[View Live Demo](https://serhii-taran-dev.github.io/image-search-app/)

## Project Preview

![Image Search search results](./assets/image-search-1.png)
![Image Search image preview](./assets/image-search-2.png)
    
## Features

- Search images using the Pixabay API
- Responsive image gallery
- Pagination with a "Load more" button
- Full-size image preview with SimpleLightbox
- Loading indicator during API requests
- User notifications with iziToast
- Error handling for failed requests
- Responsive layout for desktop, tablet, and mobile devices

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Vite
- Axios
- Pixabay API
- SimpleLightbox
- iziToast

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Serhii-Taran-dev/image-search-app.git

cd image-search-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_PIXABAY_API_KEY=your_pixabay_api_key
```

You can get an API key from the Pixabay API documentation.

### 4. Run the development server

```bash
npm run dev
```

## Environment Variables

The project uses the following environment variable:

```env
VITE_PIXABAY_API_KEY=
```

The `.env` file is excluded from Git and should not be committed to the
repository.

## Author

**Serhii Taran**

- GitHub: [Serhii-Taran-dev](https://github.com/Serhii-Taran-dev)
