// admin/src/pages/EditarNoticia.tsx
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

const SECCIONES = [
  { id: 1, nombre: 'Local',         color: '#0052cc' },
  { id: 2, nombre: 'Nacional',      color: '#111111' },
  { id: 3, nombre: 'Internacional', color: '#1a5e2e' },
  { id: 4, nombre: 'Deportes',      color: '#7b1fa2' },
  { id: 5, nombre: 'Economia',        color: '#e65100' },
];

const VACIO = {
  titulo: '', copete: '', cuerpo: '', imagen_url: '',
  imagen_caption: '', seccion_id: 1, autor_externo: '',
  es_destacada: false, es_breaking: false, es_opinion: false, publicada: false,
};

export default function EditarNoticia() {
  const { id }        = useParams();
  const navigate      = useNavigate();
  const esNueva       = !id;
  const [form, setForm]       = useState<any>(VACIO);
  const [loading, setLoading] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    if (!esNueva) {
      setLoading(true);
      api.get(`/api/noticias/admin/todas`).then(({ data }) => {
        const n = data.find((x: any) => x.id === Number(id));
        if (n) setForm({ ...VACIO, ...n });
        setLoading(false);
      });
    }
  }, [id]);

  function cambiar(campo: string, valor: any) {
    setForm((f: any) => ({ ...f, [campo]: valor }));
  }

  async function guardar(publicar?: boolean) {
    setGuardando(true);
    setMensaje('');
    try {
      const datos = { ...form, publicada: publicar !== undefined ? publicar : form.publicada };
      if (esNueva) {
        await api.post('/api/noticias', datos);
        setMensaje('✓ Noticia creada correctamente');
        setTimeout(() => navigate('/noticias'), 1200);
      } else {
        await api.put(`/api/noticias/${id}`, datos);
        setMensaje('✓ Noticia actualizada correctamente');
      }
    } catch (err: any) {
      setMensaje('✗ ' + (err.response?.data?.error || 'Error al guardar'));
    } finally {
      setGuardando(false);
    }
  }

  const label = (texto: string) => (
    <label style={{ display: 'block', fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', letterSpacing: '.15em', textTransform: 'uppercase', color: '#6b6b68', marginBottom: '6px' }}>
      {texto}
    </label>
  );

  const inputStyle = { width: '100%', padding: '10px 12px', border: '1px solid #e2e0da', fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '14px', outline: 'none', boxSizing: 'border-box' as const, background: '#fff' };

  if (loading) return <div style={{ padding: '40px', fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', color: '#9c9a94' }}>Cargando...</div>;

  return (
    <div style={{ padding: '32px', maxWidth: '900px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px' }}>
        <button onClick={() => navigate('/noticias')} style={{ background: 'none', border: 'none', fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', color: '#6b6b68', cursor: 'pointer', padding: 0 }}>
          ← Volver
        </button>
        <h1 style={{ fontFamily: "'IBM Plex Serif', Georgia, serif", fontSize: '28px', fontWeight: 700, color: '#111110' }}>
          {esNueva ? 'Nueva noticia' : 'Editar noticia'}
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '24px' }}>
        
        {/* Columna principal */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ background: '#fff', border: '1px solid #e2e0da', padding: '24px' }}>
            <div style={{ marginBottom: '16px' }}>
              {label('Título *')}
              <input type="text" value={form.titulo} onChange={(e) => cambiar('titulo', e.target.value)} style={{ ...inputStyle, fontSize: '18px', fontFamily: "'IBM Plex Serif', Georgia, serif", fontWeight: 600 }} placeholder="Título de la noticia" />
            </div>
            <div style={{ marginBottom: '16px' }}>
              {label('Copete (subtítulo en itálica)')}
              <textarea value={form.copete} onChange={(e) => cambiar('copete', e.target.value)} rows={2} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Resumen breve de la noticia..." />
            </div>
            <div>
              {label('Cuerpo de la noticia')}
              <textarea value={form.cuerpo} onChange={(e) => cambiar('cuerpo', e.target.value)} rows={14} style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.7 }} placeholder="Escribí el contenido completo de la noticia aquí. Podés usar HTML básico: <p>, <strong>, <em>, <h2>, <ul>, <li>" />
            </div>
          </div>

          <div style={{ background: '#fff', border: '1px solid #e2e0da', padding: '24px' }}>
            <div style={{ marginBottom: '16px' }}>
              {label('URL de la imagen')}
              <input type="url" value={form.imagen_url} onChange={(e) => cambiar('imagen_url', e.target.value)} style={inputStyle} placeholder="https://..." />
            </div>
            {form.imagen_url && (
              <img src={form.imagen_url} alt="preview" style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', marginBottom: '12px', display: 'block' }} onError={(e: any) => e.target.style.display = 'none'} />
            )}
            <div>
              {label('Descripción de la imagen')}
              <input type="text" value={form.imagen_caption} onChange={(e) => cambiar('imagen_caption', e.target.value)} style={inputStyle} placeholder="Crédito o descripción de la foto" />
            </div>
          </div>

        </div>

        {/* Columna lateral */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Acciones */}
          <div style={{ background: '#fff', border: '1px solid #e2e0da', padding: '20px' }}>
            {mensaje && (
              <div style={{ background: mensaje.startsWith('✓') ? '#f0fff4' : '#fff5f5', border: `1px solid ${mensaje.startsWith('✓') ? '#c6f6d5' : '#fed7d7'}`, color: mensaje.startsWith('✓') ? '#1a5e2e' : '#c53030', padding: '8px 12px', marginBottom: '12px', fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px' }}>
                {mensaje}
              </div>
            )}
            <button
              onClick={() => guardar(true)}
              disabled={guardando || !form.titulo}
              style={{ width: '100%', background: guardando ? '#9c9a94' : '#111110', color: '#fff', border: 'none', padding: '11px', fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', fontWeight: 500, letterSpacing: '.1em', textTransform: 'uppercase', cursor: guardando ? 'not-allowed' : 'pointer', marginBottom: '8px' }}
            >
              {guardando ? 'Guardando...' : '✓ Publicar'}
            </button>
            <button
              onClick={() => guardar(false)}
              disabled={guardando || !form.titulo}
              style={{ width: '100%', background: 'transparent', color: '#6b6b68', border: '1px solid #e2e0da', padding: '11px', fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', letterSpacing: '.1em', textTransform: 'uppercase', cursor: guardando ? 'not-allowed' : 'pointer' }}
            >
              Guardar borrador
            </button>
          </div>

          {/* Sección */}
          <div style={{ background: '#fff', border: '1px solid #e2e0da', padding: '20px' }}>
            {label('Sección *')}
            <select value={form.seccion_id} onChange={(e) => cambiar('seccion_id', Number(e.target.value))} style={{ ...inputStyle, cursor: 'pointer' }}>
              {SECCIONES.map((s) => (
                <option key={s.id} value={s.id}>{s.nombre}</option>
              ))}
            </select>
          </div>

          {/* Autor */}
          <div style={{ background: '#fff', border: '1px solid #e2e0da', padding: '20px' }}>
            {label('Autor')}
            <input type="text" value={form.autor_externo} onChange={(e) => cambiar('autor_externo', e.target.value)} style={inputStyle} placeholder="Nombre del autor" />
          </div>

          {/* Opciones */}
          <div style={{ background: '#fff', border: '1px solid #e2e0da', padding: '20px' }}>
            {label('Opciones')}
            {[
              { campo: 'es_destacada', label: '★ Noticia destacada (hero)' },
              { campo: 'es_breaking',  label: '⚡ Breaking news (ticker)' },
              { campo: 'es_opinion',   label: '✍ Columna de opinión' },
            ].map(({ campo, label: lbl }) => (
              <label key={campo} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', cursor: 'pointer', fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '13px', color: '#2d2d2b' }}>
                <input type="checkbox" checked={form[campo]} onChange={(e) => cambiar(campo, e.target.checked)} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                {lbl}
              </label>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}