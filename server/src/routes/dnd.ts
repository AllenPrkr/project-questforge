import { Router } from 'express';

const router = Router();
const apiBaseUrl = 'https://www.dnd5eapi.co/api/2024';
const allowedResources = new Set(['monsters', 'spells', 'classes', 'races', 'equipment']);

type DndItem = { name?: string; index?: string; [key: string]: unknown };
type DndList = { results?: DndItem[]; count?: number; [key: string]: unknown };

async function requestDndApi(path: string, query: Record<string, string | undefined> = {}) {
  const url = new URL(`${apiBaseUrl}/${path}`);
  Object.entries(query).forEach(([key, value]) => { if (value) url.searchParams.set(key, value); });
  const externalResponse = await fetch(url);
  const data = await externalResponse.json() as DndList;
  return { status: externalResponse.status, data };
}

function paginatedList(data: DndList, query: Record<string, unknown>): DndList {
  if (!Array.isArray(data.results)) return data;
  const search = String(query.search || '').trim().toLowerCase();
  const filtered = search
    ? data.results.filter((item) => `${item.name || ''} ${item.index || ''}`.toLowerCase().includes(search))
    : data.results;
  const limit = Math.min(Math.max(Number.parseInt(String(query.limit || ''), 10) || 8, 1), 50);
  const offset = Math.max(Number.parseInt(String(query.offset || ''), 10) || 0, 0);
  return { ...data, count: filtered.length, results: filtered.slice(offset, offset + limit) };
}

router.get('/:resource', async (request, response) => {
  const { resource } = request.params;
  if (!allowedResources.has(resource)) { response.status(404).json({ message: 'Recurso de D&D no disponible.' }); return; }
  const result = await requestDndApi(resource, { lang: String(request.query.lang || '') });
  response.status(result.status).json(paginatedList(result.data, request.query));
});

router.get('/:resource/:index', async (request, response) => {
  const { resource, index } = request.params;
  if (!allowedResources.has(resource)) { response.status(404).json({ message: 'Recurso de D&D no disponible.' }); return; }
  const result = await requestDndApi(`${resource}/${encodeURIComponent(index)}`, { lang: String(request.query.lang || '') });
  response.status(result.status).json(result.data);
});

export default router;

