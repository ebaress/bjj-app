import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listPositions, PAGE_SIZE, safeImageUrl, type Position } from './positions';
import { demoMode } from '../../services/supabase';

export function PositionList() {
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(0);
  const [result, setResult] = useState<{
    key: string; positions: Position[]; total: number; error: string | null;
  } | null>(null);
  const key = JSON.stringify([filter, page]);
  const loading = result?.key !== key;
  const positions = result?.positions ?? [];
  const total = result?.total ?? 0;
  const error = result?.error ?? null;

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      listPositions(filter.trim(), page).then((result) => {
        if (!active) return;
        setResult({ key, ...result, error: null });
      }).catch(() => {
        if (active) setResult({
          key, positions: [], total: 0,
          error: 'No se pudieron cargar las posiciones. Comprueba tu conexión e inténtalo de nuevo.',
        });
      });
    }, 250);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [filter, page, key]);

  const totalPages = Math.ceil(total / PAGE_SIZE);
  return (
    <section>
      <div className="section-heading">
        <div>
          <p className="eyebrow">CATÁLOGO</p>
          <h1>Posiciones</h1>
          <p className="muted">{demoMode ? 'Explora posiciones de ejemplo con ilustraciones decorativas.' : 'Explora las posiciones de tu base de datos.'}</p>
        </div>
      </div>
      <label htmlFor="position-filter">Buscar por nombre en español</label>
      <input id="position-filter" type="search" value={filter} placeholder="Ej. guardia"
        onChange={(event) => { setPage(0); setFilter(event.target.value); }} />
      {loading ? <p role="status">Cargando posiciones...</p> : error ? (
        <p className="error" role="alert">{error}</p>
      ) : positions.length === 0 ? (
        <p>No se encontraron posiciones.</p>
      ) : (
        <div className="position-grid">
          {positions.map((position) => {
            const image = safeImageUrl(position.image_thumb);
            return (
              <Link className="position-card" key={position.id} to={`/positions/${position.id}`}>
                {image && <img src={image} alt="" loading="lazy" />}
                <span>
                  <strong>{position.name_es}</strong>
                  {position.name_en && <span className="muted">{position.name_en}</span>}
                  {position.name_jp && <span className="muted">{position.name_jp}</span>}
                </span>
              </Link>
            );
          })}
        </div>
      )}
      {!loading && !error && totalPages > 1 && (
        <nav className="pagination" aria-label="Páginas de posiciones">
          <button type="button" className="secondary" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Anterior</button>
          <span>Página {page + 1} de {totalPages}</span>
          <button type="button" className="secondary" disabled={page + 1 >= totalPages} onClick={() => setPage((p) => p + 1)}>Siguiente</button>
        </nav>
      )}
    </section>
  );
}
