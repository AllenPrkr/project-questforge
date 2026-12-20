import { Router } from 'express';

const router = Router();
const apiBaseUrl = 'https://www.dnd5eapi.co/api/2024';
const allowedResources = new Set(['monsters', 'spells', 'classes', 'races', 'equipment']);

function isAllowedResource(resource) {
  return allowedResources.has(resource);
}

async function requestDndApi(path, query = {}) {
  const url = new URL(`${apiBaseUrl}/${path}`);
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== '') url.searchParams.set(key, value);
  });

  const externalResponse = await fetch(url);
  const data = await externalResponse.json();
  return { status: externalResponse.status, data };
}

router.get('/:resource', async (request, response) => {
  const { resource } = request.params;
  if (!isAllowedResource(resource)) {
    return response.status(404).json({ message: 'Recurso de D&D no disponible.' });
  }

  try {
    const result = await requestDndApi(resource, {
      search: request.query.search,
      limit: request.query.limit,
      offset: request.query.offset,
      lang: request.query.lang,
    });
    return response.status(result.status).json(result.data);
  } catch (error) {
    return response.status(502).json({ message: 'No se pudo consultar la API de D&D.' });
  }
});

router.get('/:resource/:index', async (request, response) => {
  const { resource, index } = request.params;
  if (!isAllowedResource(resource)) {
    return response.status(404).json({ message: 'Recurso de D&D no disponible.' });
  }

  try {
    const result = await requestDndApi(`${resource}/${encodeURIComponent(index)}`, {
      lang: request.query.lang,
    });
    return response.status(result.status).json(result.data);
  } catch (error) {
    return response.status(502).json({ message: 'No se pudo consultar la API de D&D.' });
  }
});

export default router;
