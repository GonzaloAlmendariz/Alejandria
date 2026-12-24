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
Se guarda en tres sitios: el navegador, una carpeta y una copia de esa carpeta. Si tienes iCloud Drive, la carpeta es `iCloud Drive/Alejandría`; si no, `Documentos/Alejandría`. Borrar los datos del navegador no lo borra. En Ajustes ves si todo está copiado, dónde está la carpeta y puedes descargar una copia, tus notas en un texto o tus respuestas en una tabla.

El avance nunca se sube a este repo.

## En el iPad
El iPad entra a la misma app por una red privada entre tus equipos ([Tailscale](https://tailscale.com), gratis). Nada queda en internet: el servidor solo escucha en la Mac y solo atiende a tu cuenta de Tailscale.

1. En la Mac, instala Tailscale desde https://tailscale.com/download, ábrelo y entra con tu cuenta.
2. En el iPad, instala Tailscale desde el App Store, entra con **la misma cuenta** y acepta agregar la VPN.
3. En la Mac, abre Alejandría, ve a Ajustes, "iPad y iPhone", y pulsa **Activar**. La primera vez se abre una página de Tailscale para permitir https. Al hacerlo, el nombre de la Mac queda en un registro público de certificados; si no quieres que se vea el tuyo, cámbialo antes en Tailscale.
4. En el iPad, abre en Safari la dirección que aparece. La primera carga puede tardar unos segundos.
5. En el menú Compartir de Safari, elige **Agregar a inicio** y abre Alejandría desde ese ícono.
6. Con el ícono ya abierto, espera en Ajustes a que diga "Lista para usar sin internet".

Después puedes estudiar en modo avión. Lo que respondas queda en el iPad y se junta con la Mac cuando los dos estén conectados a Tailscale y Alejandría esté abierta en la Mac. Para dejar de usarlo, pulsa **Desactivar**.

## Para trabajar en ella
Las reglas están en [CLAUDE.md](CLAUDE.md), el formato de las fichas en [docs/formato.md](docs/formato.md) y las decisiones de diseño en [docs/diseno](docs/diseno/LEEME-PRIMERO.md).

```
npm test
npm run cuentas
```

Los libros citados no están aquí. La app los acompaña, no los reemplaza. Las tipografías y bibliotecas están en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
