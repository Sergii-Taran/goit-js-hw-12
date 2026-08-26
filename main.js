import { getImagesByQuery, IMAGES_PER_PAGE } from './src/js/pixabay-api';

import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './src/js/render-functions';

import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.form');
const input = form.querySelector('input[name="search-text"]');

let currentQuery = '';
let currentPage = 1;

form.addEventListener('submit', onFormSubmit);

async function onFormSubmit(event) {
  event.preventDefault();

  const query = input.value.trim();

  if (!query) {
    iziToast.warning({
      message: 'Please enter a search term!',
      position: 'topRight',
    });

    return;
  }

  currentQuery = query;
  currentPage = 1;

  clearGallery();
  hideLoadMoreButton();
  showLoader();

  try {
    const data = await getImagesByQuery(currentQuery, currentPage);

    if (data.hits.length === 0) {
      iziToast.info({
        message:
          'Sorry, there are no images matching your search query. Please try again.',
        position: 'topRight',
      });

      return;
    }

    createGallery(data.hits);

    iziToast.success({
      message: `For the query "${query}", we found ${data.totalHits} images.`,
      position: 'topRight',
    });

    updateLoadMoreButton(data.totalHits);
  } catch (error) {
    iziToast.error({
      message: 'Error fetching images. Please try again later.',
      position: 'topRight',
    });
  } finally {
    hideLoader();
    form.reset();
    input.focus();
  }
}

document.querySelector('.load-more').addEventListener('click', onLoadMore);

async function onLoadMore() {
  currentPage++;
  hideLoadMoreButton();
  showLoader();

  try {
    const data = await getImagesByQuery(currentQuery, currentPage);

    createGallery(data.hits);

    updateLoadMoreButton(data.totalHits);

    const galleryItem = document.querySelector('.gallery-item');

    if (galleryItem) {
      const cardHeight = galleryItem.getBoundingClientRect().height;

      window.scrollBy({
        top: cardHeight * 2,
        behavior: 'smooth',
      });
    }
  } catch (error) {
    currentPage--;
    showLoadMoreButton();

    iziToast.error({
      message: 'Error fetching more images.',
      position: 'topRight',
    });
  } finally {
    hideLoader();
  }
}

function updateLoadMoreButton(totalHits) {
  const loadedImages = currentPage * IMAGES_PER_PAGE;

  if (loadedImages >= totalHits) {
    hideLoadMoreButton();

    iziToast.info({
      message: "We're sorry, but you've reached the end of search results.",
      position: 'topRight',
    });

    return;
  }

  showLoadMoreButton();
}
