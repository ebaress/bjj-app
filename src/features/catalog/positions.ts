import { demoMode, supabase } from '../../services/supabase';
import { demoImageUrls, demoPositions } from './demo-positions';

export interface Position {
  id: number;
  name_es: string;
  name_en: string | null;
  name_jp: string | null;
  image: string | null;
  image_thumb: string | null;
  video: string | null;
  tips: string | null;
}

export const PAGE_SIZE = 10;

export function validPositionId(value: string | undefined): number | null {
  if (!value || !/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}

export function safeHttpsUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

export function safeImageUrl(value: string | null): string | null {
  if (value && demoImageUrls.has(value)) return value;
  return safeHttpsUrl(value);
}

function client() {
  if (!supabase) throw new Error('Supabase no está configurado.');
  return supabase;
}

export async function listPositions(search: string, page: number) {
  const from = page * PAGE_SIZE;
  if (demoMode) {
    const filtered = demoPositions.filter((position) =>
      position.name_es.toLocaleLowerCase('es').includes(search.toLocaleLowerCase('es')),
    );
    return { positions: filtered.slice(from, from + PAGE_SIZE), total: filtered.length };
  }
  let query = client()
    .from('positions')
    .select('id,name_es,name_en,name_jp,image,image_thumb,video,tips', { count: 'exact' })
    .order('id', { ascending: true })
    .range(from, from + PAGE_SIZE - 1);
  if (search) query = query.ilike('name_es', `%${search}%`);
  const { data, error, count } = await query;
  if (error) throw error;
  if (count === null) throw new Error('No se pudo obtener el total de posiciones.');
  return { positions: data as Position[], total: count };
}

export async function getPosition(id: number) {
  if (demoMode) return demoPositions.find((position) => position.id === id) ?? null;
  const { data, error } = await client()
    .from('positions')
    .select('id,name_es,name_en,name_jp,image,image_thumb,video,tips')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return data as Position | null;
}
