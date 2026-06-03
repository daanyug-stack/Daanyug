import api from './ApiService';

//  Auto detect FormData
const getHeaders = (data) => {
  const isFormData = data instanceof FormData;
  return {
    'Content-Type': isFormData
      ? 'multipart/form-data'
      : 'application/json',
  };
};

export const GET = (url, params = {}, withToken = false) => {
  return api.get(url, {
    params,
    withToken,
  });
};

export const POST = (url, data = {}, withToken = false) => {
  return api.post(url, data, {
    withToken,
    headers: getHeaders(data),
  });
};

export const PUT = (url, data = {}, withToken = false) => {
  return api.put(url, data, {
    withToken,
    headers: getHeaders(data),
  });
};

export const DELETE = (url, params = {}, withToken = false) => {
  return api.delete(url, {
    params,
    withToken,
  });
};