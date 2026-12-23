---
orden: 3
titulo: Reparto de la muestra entre regiones
preguntas: ["¿Cómo distribuyo la muestra entre regiones?", "¿Reparto proporcional o por igual?", "¿Cuántas encuestas pongo en cada distrito?"]
---
Hay dos objetivos que piden repartos distintos: un total preciso y un dato preciso en cada región. El reparto depende de cuál tiene prioridad.

## Cuadros del informe
Haz la lista de los cuadros. Si solo se publica el total, la prioridad es el total. Si cada región tiene su cuadro, el tamaño lo decide la región con menos casos.

## Regiones como estratos
Sortea por separado dentro de cada una. Así ninguna queda sin casos y, si son distintas entre sí, el total es más preciso. La explicación está en [[estratos|estratos]].
:::calculadora estratos
:::

## Reparto según el objetivo
- **Para el total:** más entrevistas donde hay más población y donde las respuestas varían más. Es el [[reparto|reparto de Neyman]].
- **Para comparar regiones:** por igual, o casi.
- **Para los dos objetivos:** un mínimo por región y el resto según la población.

## Datos para los pesos
Si una región chica recibe más entrevistas de las que le corresponden por su población, cada una pesa menos. Guarda, por estrato, cuántas personas hay y cuántas se eligieron. Con esos dos datos se calcula el [[peso|peso]].

## Pérdida de precisión por pesos desiguales
Con pesos muy distintos, el total tiene la precisión de una muestra más chica. Conviene calcularlo antes del trabajo de campo.
:::calculadora desiguales
:::
