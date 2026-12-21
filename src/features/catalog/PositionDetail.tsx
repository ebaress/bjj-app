import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getPosition, safeHttpsUrl, safeImageUrl, validPositionId, type Position } from './positions';

export function PositionDetail() {
  const id = validPositionId(useParams().id);
  const [result, setResult] = useState<{
    id: number; position: Position | null; error: string | null;
  } | null>(null);
  const loading = result?.id !== id;
  const position = result?.position ?? null;
  const error = result?.error ?? null;

  useEffect(() => {
    if (id === null) return;
    let active = true;
    getPosition(id).then((position) => {
      if (active) setResult({ id, position, error: null });
    }).catch(() => {
      if (active) setResult({
        id, position: null,
        error: 'No se pudo cargar la posición. Comprueba tu conexión e inténtalo de nuevo.',
      });
    });
    return () => { active = false; };
  }, [id]);

  const image = safeImageUrl(position?.image ?? null);
  const video = safeHttpsUrl(position?.video ?? null);
  return (
    <section>
      <Link to="/">← Volver a posiciones</Link>
      {id === null ? <p className="error" role="alert">Identificador de posición inválido.</p>
        : loading ? <p role="status">Cargando posición...</p>
        : error ? <p className="error" role="alert">{error}</p>
        : !position ? <p>No se encontró esta posición.</p>
        : (
          <article className="detail">
            <p className="eyebrow">POSICIÓN</p>
            <h1>{position.name_es}</h1>
            <p className="muted">{[position.name_en, position.name_jp].filter(Boolean).join(' · ')}</p>
            {image && <img src={image} alt={position.name_es} />}
            {position.tips && <><h2>Consejos</h2><p>{position.tips}</p></>}
            {video && <a className="button-link" href={video} target="_blank" rel="noopener noreferrer">Ver vídeo ↗</a>}
          </article>
        )}
    </section>
  );
}
