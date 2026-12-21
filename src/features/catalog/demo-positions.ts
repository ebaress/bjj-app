import type { Position } from './positions';
import guardia from '../../assets/demo-guardia.svg';
import control from '../../assets/demo-control.svg';
import suelo from '../../assets/demo-suelo.svg';

const entries: Array<[string, string, string, string, string]> = [
  ['Guardia cerrada', 'Closed guard', 'クローズドガード', guardia, 'Posición de ejemplo para probar el catálogo.'],
  ['Guardia abierta', 'Open guard', 'オープンガード', guardia, 'Posición de ejemplo para probar los filtros.'],
  ['Media guardia', 'Half guard', 'ハーフガード', guardia, 'Contenido de demostración, no es una guía técnica.'],
  ['Control lateral', 'Side control', 'サイドコントロール', control, 'Ejemplo de una posición de control.'],
  ['Montada', 'Mount', 'マウント', control, 'Ficha de ejemplo para explorar el detalle.'],
  ['Control de espalda', 'Back control', 'バックコントロール', control, 'Datos locales de demostración.'],
  ['Rodilla sobre abdomen', 'Knee on belly', 'ニーオンベリー', control, 'Contenido de demostración.'],
  ['Tortuga', 'Turtle', 'タートル', suelo, 'Esta ficha no utiliza datos personales.'],
  ['Guardia mariposa', 'Butterfly guard', 'バタフライガード', guardia, 'Ficha de prueba de guardia.'],
  ['Guardia araña', 'Spider guard', 'スパイダーガード', guardia, 'Ficha de prueba de guardia.'],
  ['Posición norte-sur', 'North-south', 'ノースサウス', control, 'Ejemplo para probar la paginación.'],
  ['Posición de pie', 'Standing', '立ち技', suelo, 'Ejemplo para probar la paginación.'],
];

export const demoPositions: Position[] = entries.map(([name_es, name_en, name_jp, image, tips], index) => ({
  id: index + 1,
  name_es,
  name_en,
  name_jp,
  image,
  image_thumb: image,
  video: null,
  tips,
}));

export const demoImageUrls = new Set([guardia, control, suelo]);
