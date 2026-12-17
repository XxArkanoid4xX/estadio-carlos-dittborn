# Estadio Carlos Dittborn 3D

Visor independiente del estadio mundialista de Arica y casa de San Marcos de Arica, los Bravos del Morro. Permite recorrer el recinto, explorar sus tribunas y simular la selección de una entrada desde la perspectiva de una butaca.

## Experiencia

- Escena WebGL con el óvalo bajo del Carlos Dittborn, cancha de 105 × 68 m, pista roja de ocho andariveles, cubierta curva y edificio de Pacífico, torres, marcador sur, accesos y explanada.
- Vistas general, aérea, exterior y a nivel de cancha. Giro orbital, panorámica, zoom, modo nocturno, pantalla completa y cámara a la altura de una persona sentada.
- 9.746 localidades de demostración. Cada butaca tiene código, fila, sector, ubicación, precio y estado de disponibilidad. El selector muestra cuatro estados visuales y sólo permite confirmar localidades disponibles.
- Búsqueda por código completo, selección directa en el visor, resumen y confirmación ficticia. `PA-04-012` es un ejemplo de código de la simulación.
- Historia del Mundial de 1962 con una fotografía de época acreditada y una vista de 2014.

| Sector | Localidades simuladas |
| --- | ---: |
| Tribuna Pacífico | 1.747 |
| Pacífico Lateral Norte | 416 |
| VIP | 149 |
| Tribuna Andes | 1.635 |
| Galería Norte | 2.893 |
| Galería Sur | 1.954 |
| Visita, curva sur | 952 |

La cifra total usa como referencia los 9.746 asientos documentados en la remodelación. La aplicación distribuye las localidades de demostración por el espacio de cada grada. La numeración, la capacidad por sector, los precios y las localidades habilitadas son simulados. El área de Visita representa la organización descrita para un partido y puede variar entre eventos. [Capacidad de referencia y remodelación](https://www.biobiochile.cl/noticias/2013/03/07/estadio-carlos-dittborn-de-arica-entro-en-su-ultima-fase-de-remodelacion.shtml) · [Sectores publicados para la liguilla de 2026](https://suceso.cl/antofagasta/2026/12/01/hinchas-de-deportes-antofagasta-ingresan-al-sector-visita-del-estadio-carlos-dittborn/)

## Investigación arquitectónica

- La fotografía aérea de 1962 y el trazado cartográfico muestran la continuidad del óvalo de hormigón y su implantación baja. La geometría del modelo conserva los laterales largos, las cabeceras curvas, los accesos con escaleras y las circulaciones exteriores, con la cubierta localizada en Pacífico. [Archivo de 1962](https://commons.wikimedia.org/wiki/File:Estadio_Carlos_Dittborn_1962.jpg) · [Huella en OpenStreetMap](https://www.openstreetmap.org/way/104367035) · [Ficha de arquitectura moderna, Asociación de Oficinas de Arquitectos](https://online.flippingbook.com/view/806778833/92/)
- La etapa 2012–2014 incorporó equipamiento, graderías con butacas, pista y edificio de hospitalidad. Para la cubierta se contrastó la fotografía de obra del MOP con vistas aéreas y referencias interiores. El proyecto del marcador lo sitúa en la gradería sur. [MOP, visita técnica](https://arquitectura.mop.gob.cl/autoridades-realizaron-visita-tecnica-a-estadio-carlos-dittborn/) · [MOP, informe Bicentenario, p. 37](https://planeamiento.mop.gob.cl/uploads/sites/12/2023/05/Informe_Bicentenario_MOP_2014-1.pdf#page=37) · [Reinauguración](https://www.biobiochile.cl/noticias/2014/02/17/presidente-pinera-encabeza-inauguracion-de-renovado-estadio-carlos-dittborn-de-arica.shtml)
- La pista de ocho andariveles figura en las bases del campeonato local. Las referencias municipales recientes muestran el césped y los tonos de azul en las butacas, además de trabajos en el perímetro. Los perfiles, pórticos, barandas, luminarias, paisaje inmediato, proporciones y detalles constructivos se representan de forma interpretativa. [Bases de atletismo](https://www.femachile.cl/wp-content/uploads/2024/08/20240816_75354600.pdf#page=4) · [Mantención de la cancha principal, Municipalidad de Arica](https://www.muniarica.cl/noticias/publicacion/municipio-realiza-mantencion-a-la-cancha-uno-del-estadio-carlos-dittborn) · [Obras del cierre perimetral](https://www.muniarica.cl/noticias/publicacion/comienza-la-recuperacion-del-estadio-carlos-dittborn-con-nuevo-cierre-perimetral)
- El Mundial de 1962 y el partido entre Colombia y la Unión Soviética se documentan en FIFA. El vínculo con San Marcos y el nombre Los Bravos del Morro se contrastaron con ANFP y Campeonato Chileno. [FIFA](https://www.fifa.com/es/tournaments/mens/worldcup/articles/quien-es-marcos-coll-autor-gol-olimpico-copa-mundial) · [ANFP](https://www.anfp.cl/clubes/san-marcos-de-arica/) · [Campeonato Chileno](https://www.campeonatochileno.cl/noticias/48-anos-de-los-bravos-del-morro/)

### Créditos de las fotografías

- `dittborn-1962.jpg` · Autor desconocido, Pool Fotográfico Arica. El archivo está identificado como patrimonio cultural común en Chile. [Fuente y condiciones de atribución](https://commons.wikimedia.org/wiki/File:Estadio_Carlos_Dittborn_1962.jpg)
- `dittborn-2014.jpg` · Gobernación Provincial de Arica, Estado de Chile, abril de 2014. [Ficha de la fotografía](https://commons.wikimedia.org/wiki/File:Estadio_Carlos_Dittborn_de_Arica.jpg) · [CC BY 3.0 Chile](https://creativecommons.org/licenses/by/3.0/cl/)

## Stack y organización

React, TypeScript, Three.js y Vite. Se conserva el enfoque de motor directamente controlado de los visores anteriores para administrar la cámara, los lotes de geometría, las instancias y el renderizado bajo demanda. La aplicación es estática, sin servidor de entradas. El motor 3D se carga aparte y las fotografías bajo demanda. Los dispositivos táctiles usan una densidad de píxeles limitada y un perfil sin mapas de sombras.

| Ruta | Contenido |
| --- | --- |
| `src/model/` | Planta, pista, cancha, tribunas, arquitectura y luces |
| `src/data/` | Catálogo y búsqueda de localidades simuladas |
| `src/view/` | Motor WebGL, selección por rayos y perspectivas de cámara |
| `src/ui/` | Visor, panel de localidades y flujo de simulación |
| `tests/` | Pruebas de geometría, estados y recorridos en navegador |

## Instalación y pruebas

```powershell
npm ci
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npm run preview -- --port 4176
```

Con la previsualización activa, ejecuta en otra ventana:

```powershell
npx playwright install chromium
npm run test:browser
```

Se requiere Node.js 24. `DITTBORN_URL` selecciona la dirección probada. `DITTBORN_CHROMIUM` permite usar un binario instalado y `DITTBORN_EVIDENCE` indica dónde guardar las capturas.

## Publicación y alcance

Vercel usa el preset Vite, instala con `npm ci`, compila con `npm run build` y publica `dist` desde `main`. La carpeta local, el repositorio y el proyecto Vercel del Carlos Dittborn son independientes. Las fotos de referencia que no se muestran en la página, los materiales de prueba y los archivos de entorno quedan fuera del despliegue.

La escena reconstruye visualmente el estadio y sus alrededores inmediatos con evidencia fotográfica y documental. Una inspección en terreno sería necesaria para validar pendientes, medidas exactas, visibilidad, numeración y rutas de acceso. La confirmación permanece en la sesión y no emite entradas ni procesa pagos.

## Bloques y luz del partido

El selector permite elegir tribuna, bloque, fila y asiento por separado. Buscar un código o pulsar una butaca sincroniza ese bloque con el plano de localidades.

El sol se calcula con la hora civil de Chile y un eje de cancha orientado 17,7° al este del norte verdadero. Se estima la exposición por asiento a partir de la cubierta y obstáculos 3D. La iluminación nocturna distingue cuatro proyectores y dos mapas de sombras. [Cancha de referencia](https://www.openstreetmap.org/way/104367059).

Las aceras, cruces y fachadas esquemáticas del acceso hacia avenida 18 de Septiembre dan contexto a la explanada. Las medidas de obra, la fotometría y las butacas oficiales requieren fuentes adicionales.
