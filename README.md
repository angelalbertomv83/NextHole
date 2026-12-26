# NextHole

NextHole App

Tarjeta de golf para el móvil: anota la vuelta, abre tu tarjeta de NextCaddy, mide distancias al green por GPS y calcula estadísticas de juego.

## Qué hace

- **Tarjeta:** golpes, putts, salida, penalidades, raya y puntos Stableford con tu hándicap de juego. También los golpes del jugador al que marcas.
- **NextCaddy:** guarda el enlace de tu tarjeta y lo abre durante la vuelta. No envía ni lee resultados.
- **GPS:** metros a entrada, centro y fondo de green, y metros por palo si marcas cada golpe.
- **Campos:** se añaden desde el catálogo de Andalucía, desde un archivo o a mano, con los greens importados de OpenStreetMap si están dibujados, o marcados andando.
- **Croquis:** dibujo real de cada hoyo con calles, greens, búnkeres, agua y tees, de OpenStreetMap. Al tocar un punto, mide hasta él y desde él al green.
- **Golpes:** botón «Golpe» con palo sugerido, aviso si falta un golpe y recuento automático de la tarjeta.
- **Competición:** sin sugerencia de palo, por la Regla 4.3. Se activa a mano o al guardar un enlace de NextCaddy.
- **Salida:** se puede empezar por cualquier hoyo.
- **Barras oficiales:** pega la tabla de la ficha del club en la RFEG y la app calcula tu hándicap de campo con el valor de campo y el slope.
- **Estadísticas:** evolución, greens en regulación, putts, calles, penalidades y media por tipo de hoyo.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | La app completa: estilos, vistas y cálculos, sin dependencias |
| `sw.js` | Uso sin cobertura |
| `manifest.webmanifest` | Instalación en el móvil y recepción de enlaces compartidos |
| `icon-192.png`, `icon-512.png` | Iconos |

## Probar en el ordenador

```
python3 -m http.server 8000
```

Abre `http://localhost:8000`. No hay que compilar nada.

## Instalar en Android

1. Publica los archivos, juntos, en un alojamiento web estático con HTTPS. El GPS no funciona sin HTTPS.
2. Abre la dirección en Chrome y elige «Instalar aplicación» o «Añadir a pantalla de inicio».
3. Ábrela una vez con conexión. Después funciona sin cobertura.

## Al cambiar el código

- Sube el número de `CACHE` en `sw.js` y el de `VER` en `index.html` en cada publicación. Si no, los móviles seguirán con la versión anterior.
- Mantén la clave `golf-v1` del almacenamiento: guarda los datos de quien ya usa la app.
- No automatices NextCaddy: sus condiciones prohíben el software que automatiza la interacción con su web.

## Datos

Las vueltas y los campos se guardan solo en el navegador del móvil. Haz copias desde Ajustes. No subas al repositorio copias de tus datos ni enlaces de tu tarjeta.

El repositorio no incluye datos de las federaciones. El aviso legal de la RFEG permite el uso personal y privado de su contenido: no subas aquí barras copiadas de sus fichas sin autorización. El de la Federación Andaluza prohíbe extraer sus datos con herramientas automáticas, así que la app no lo hace.

El catálogo y los greens importados son © colaboradores de OpenStreetMap, con licencia ODbL.
