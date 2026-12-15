import { useReducer,useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown,ArrowUpRight, CircleHelp, MapPin, Move, X, ZoomIn } from 'lucide-react';
import { Viewer } from './ui/Viewer.tsx';
import { SeatsPanel } from './ui/SeatsPanel.tsx';
import { INITIAL,select } from './ui/selection.ts';
import './style.css';

function History() {
  return <section className="history" id="historia" aria-labelledby="history-title">
    <div className="history-lead">
      <div>
        <p className="eyebrow">Arica · Copa Mundial de 1962</p>
        <h2 id="history-title">De sede mundialista<br className="desktop-break"/> a casa de los Bravos</h2>
        <p>El Carlos Dittborn abrió el 15 de abril de 1962. Fue sede del Mundial de Chile, incluido el 4–4 entre Colombia y la Unión Soviética en el que Marcos Coll marcó de tiro de esquina.</p>
        <a href="https://www.fifa.com/es/tournaments/mens/worldcup/articles/quien-es-marcos-coll-autor-gol-olimpico-copa-mundial" target="_blank" rel="noreferrer">El partido en el archivo FIFA <ArrowUpRight size={15}/></a>
      </div>
      <figure className="archive">
        <img src="/dittborn-1962.jpg" alt="Vista aérea en blanco y negro del Estadio Carlos Dittborn y su entorno árido en 1962" width="2048" height="1475" loading="lazy"/>
        <figcaption>Estadio Carlos Dittborn, 1962. Autor desconocido, Pool Fotográfico Arica. <a href="https://commons.wikimedia.org/wiki/File:Estadio_Carlos_Dittborn_1962.jpg" target="_blank" rel="noreferrer">Archivo y créditos</a></figcaption>
      </figure>
    </div>
    <div className="history-evolution">
      <figure className="archive recent">
        <img src="/dittborn-2014.jpg" alt="El estadio con jugadores en la cancha y público en las tribunas durante 2014" width="720" height="540" loading="lazy"/>
        <figcaption>Estadio en 2014. Gobernación Provincial de Arica, Estado de Chile, <a href="https://creativecommons.org/licenses/by/3.0/cl/" target="_blank" rel="noreferrer">CC BY 3.0 Chile</a>. <a href="https://commons.wikimedia.org/wiki/File:Estadio_Carlos_Dittborn_de_Arica.jpg" target="_blank" rel="noreferrer">Ficha original</a></figcaption>
      </figure>
      <dl>
        <div><dt>Carlos Dittborn Pinto</dt><dd>El dirigente presidió el comité organizador del Mundial de 1962. Falleció antes del torneo y el estadio de Arica conserva su nombre.</dd></div>
        <div><dt>Remodelación de 2012–2014</dt><dd>La intervención incorporó butacas individuales, una cubierta en la tribuna principal, nuevas instalaciones y mejoras a la pista y la iluminación.</dd></div>
        <div><dt>San Marcos de Arica</dt><dd>El estadio es la casa de los Bravos del Morro. En las tribunas, el celeste sigue identificando al club y a su hinchada.</dd></div>
      </dl>
    </div>
  </section>;
}

function App() {
  const [state,dispatch]=useReducer(select,INITIAL);
  const help=useRef<HTMLDialogElement>(null);
  return <>
    <a className="skip" href="#explorador">Ir al modelo 3D</a>
    <header className="topbar"><div className="nav-shell">
      <a href="#" className="brand" aria-label="Estadio Carlos Dittborn, inicio"><img src="/arica.svg" width="36" height="36" alt=""/><strong>Dittborn<span> 3D</span></strong></a>
      <nav aria-label="Navegación principal"><a href="#explorador">Estadio</a><a href="#localidades">Localidades</a><a href="#historia">Historia</a></nav>
      <button className="help-trigger" aria-label="Ayuda de controles" onClick={()=>help.current?.showModal()}><CircleHelp size={18}/><span>Controles</span></button>
    </div></header>
    <main className="container">
      <section className="intro" aria-labelledby="title">
        <div><p className="location"><MapPin size={14}/> Arica, Chile · Estadio mundialista</p><h1 id="title">Carlos Dittborn<span>.</span></h1><p className="club">Casa de San Marcos de Arica · Los Bravos del Morro</p></div>
        <div className="intro-note"><p>Recorre el recinto y descubre cómo se ve un partido desde tu localidad.</p><a href="#explorador">Explorar estadio <ArrowDown size={15}/></a></div>
      </section>
      <div className="workspace"><Viewer state={state} dispatch={dispatch}/><SeatsPanel state={state} dispatch={dispatch}/></div>
      <History/>
    </main>
    <footer className="footer"><strong>Dittborn 3D</strong><span>Visualización independiente · Arica y Parinacota, Chile</span></footer>
    <dialog ref={help} className="help-dialog" aria-labelledby="help-title">
      <div className="dialog-heading"><h2 id="help-title">Controles del explorador</h2><button aria-label="Cerrar ayuda" onClick={()=>help.current?.close()}><X size={19}/></button></div>
      <ul><li><Move size={17}/><span>Arrastra para girar. Usa las flechas con el modelo enfocado.</span></li>
        <li><ZoomIn size={17}/><span>Pellizca o usa la rueda para acercar. Arrastra con dos dedos o con el botón derecho para desplazar.</span></li></ul>
    </dialog>
  </>;
}
createRoot(document.getElementById('root')!).render(<App/>);
