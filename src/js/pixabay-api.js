import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '47040317-0d9018ce78b59a4267667365b';

export async function getImagesByQuery(query, page = 1) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: 'true',
    per_page: 15,
    page,
  };

  const response = await axios.get(BASE_URL, { params });
  return response.data;
}
