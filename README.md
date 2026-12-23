# Alejandría

App para aprender estadística, muestreo y evaluación de impacto: teoría con demostraciones, figuras que se mueven y ejercicios. Se consulta por capítulo o buscando un concepto.

Está en construcción. Cada capítulo sin terminar lo dice en su página.

## Abrirla
Necesitas [Node](https://nodejs.org) 22 o más nuevo.

```
git clone https://github.com/GonzaloAlmendariz/Alejandria.git
cd Alejandria
npm install
npm run desktop:start
```

**En Mac, con su ícono:** `bash scripts/mac/instalar-lanzador-mac.sh` crea Alejandría en tu carpeta Aplicaciones. Desde ahí se abre con un clic, como FlowTracker.

**En el navegador:** `npm run dev` y abre `http://127.0.0.1:5310`.

**Una app aparte:** `npm run desktop:make` deja un .zip en `out/`. No está firmada, así que la primera vez hay que autorizarla en Ajustes del Sistema, Privacidad y seguridad.

## Tu avance
Se guarda en tres sitios: el navegador, una carpeta y una copia de esa carpeta. Si tienes iCloud Drive, la carpeta es `iCloud Drive/Alejandría`; si no, `Documentos/Alejandría`. Borrar los datos del navegador no lo borra. En Ajustes ves dónde está y puedes sacar una copia.

El avance nunca se sube a este repo.

## Para trabajar en ella
Las reglas están en [CLAUDE.md](CLAUDE.md), el formato de las fichas en [docs/formato.md](docs/formato.md) y las decisiones de diseño en [docs/diseno](docs/diseno/LEEME-PRIMERO.md).

```
npm test
npm run cuentas
```

Los libros citados no están aquí. La app los acompaña, no los reemplaza. Las tipografías y bibliotecas están en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
