---
en: logical framework, logframe
simbolos: []
alias: [marco lógico, matriz de marco lógico, logframe, logical framework, lógica vertical, lógica horizontal, árbol de problemas, medios de verificación]
preguntas: ["¿Cómo lleno una matriz de marco lógico?", "¿Cuál es la diferencia entre fin, propósito y componente?"]
respuesta: "Es una tabla de cuatro filas que resume un proyecto: qué hará, qué entregará, qué cambio logrará, cómo se comprobará y qué está suponiendo."
figura: marco-logico
confunde:
  - [teoria-cambio, "**\"La matriz explica por qué el proyecto funcionará.\"** Es falso. La matriz resume qué se hará y con qué se comprobará. La explicación de cómo un paso produce el siguiente está en la teoría del cambio, que se escribe antes."]
---
## La idea
La **matriz de marco lógico** (*logical framework*) cabe en una hoja y sirve para revisar un proyecto antes de gastar. Las filas van de lo que se hace a lo que se busca.

| Nivel | Qué contiene | Ejemplo inventado |
|---|---|---|
| **Fin** | El problema mayor al que el proyecto aporta | Menos anemia infantil en la región |
| **Propósito** | El cambio en la población atendida | Niños del distrito que consumen hierro cada semana |
| **Componentes** | Lo que el proyecto entrega | Suplementos entregados, promotoras formadas |
| **Actividades** | Lo que hace para entregarlo | Comprar, distribuir, capacitar |

Cada fila lleva tres columnas más: **indicador**, con qué se mide; **medio de verificación**, de dónde sale el dato, y **supuesto**, qué tiene que ocurrir fuera del control del proyecto.

**Lectura vertical.** Se lee de abajo hacia arriba y en zigzag. Si se hacen las actividades **y** se cumplen sus supuestos, se obtienen los componentes. Si están los componentes **y** se cumplen los suyos, se logra el propósito. Por eso el supuesto de una fila es la condición para subir a la siguiente.

**Lectura horizontal.** Se lee por filas. ¿El indicador mide lo que dice la primera columna? ¿El dato existe, y alguien lo recoge con la frecuencia que hace falta?

**Decisión sobre un supuesto.** Si es casi seguro que se cumple, no se escribe. Si es probable, se escribe y se vigila. Si es casi seguro que no se cumple, el proyecto se rediseña: escribirlo en la tabla no lo resuelve.

## Problemas
### Nivel de un resultado
Un proyecto forma promotoras de salud para que las familias den suplementos a sus hijos y baje la anemia. "120 promotoras formadas", ¿en qué fila va?
:::opciones
- Componentes :: Correcto. Es algo que el proyecto entrega y que depende de él.
- Propósito :: El propósito es el cambio en las familias: que los niños consuman el suplemento.
- Actividades :: La actividad es formar. Las promotoras ya formadas son lo que queda.
:::
:::pista
Pregunta si es algo que se hace, algo que se entrega o algo que cambia en la gente.
:::
:::solución
La primera. Una señal útil: las actividades se escriben con un verbo, "formar promotoras", y los componentes, como algo terminado.
:::
### Supuesto que obliga a rediseñar
Un proyecto entregará tabletas a escuelas rurales. Escribe como supuesto: "las escuelas tienen electricidad". El 70 % no la tiene. ¿Qué corresponde?
:::opciones
- Rediseñar, con paneles solares o con otras escuelas :: Correcto. Ya se sabe que el supuesto no se cumple en la mayoría de los casos.
- Dejarlo como supuesto y vigilarlo :: Un supuesto se vigila cuando es probable que se cumpla. Este ya falla en 7 de cada 10.
- Quitarlo de la matriz, porque no depende del proyecto :: No depende del proyecto, y por eso mismo puede detenerlo.
:::
:::pista
¿Qué tan probable es que se cumpla?
:::
:::solución
La primera. El efecto máximo del proyecto queda limitado al 30 % de las escuelas, aunque todo lo demás salga bien.
:::
### Alcance con un supuesto parcial
En ese proyecto, el 30 % de las escuelas tiene electricidad. De las que la tienen, se espera que el 80 % use las tabletas cada semana. De 400 escuelas, ¿cuántas las usarían?
:::respuesta 96 escuelas
Correcto: 120 tienen electricidad y 96 las usarían.
:::
:::si 320
Aplicaste el 80 % a las 400. Primero descuenta las que no tienen electricidad.
:::
:::si 224
Aplicaste el 80 % a las que no tienen electricidad.
:::
:::pista
$400\cdot0.3$ primero.
:::
:::solución
$400\cdot0.3=120$ y $120\cdot0.8=96$. Es la cuenta de la [[teoria-cambio|teoría del cambio]], con el supuesto como primer paso.
:::

## Cuándo no vale
- **Una matriz ordenada no prueba que la idea sea buena.** Se puede llenar completa con pasos que no llevan a ningún lado.
- **Con proyectos que cambian mientras se ejecutan,** una matriz fija obliga a medir lo que ya no se hace. Conviene acordar desde el inicio cuándo se revisa.
- **Una fila con cinco propósitos** indica cinco proyectos, o uno que todavía no se decide.
- **Si el problema está mal escrito,** toda la matriz sale torcida. Se arma antes el [[arbol-problemas|árbol de problemas]].

## Para el informe
:::anota
"El proyecto entregó los {1:componentes previstos}. El propósito no se alcanzó porque {2:el supuesto de abastecimiento no se cumplió}."
1 arriba | lo que dependía del proyecto
2 abajo | lo que no dependía de él
:::

## Dónde leerlo
Ortegón, Pacheco y Prieto, <a href="https://www.cepal.org/es/publicaciones/5607-metodologia-marco-logico-la-planificacion-seguimiento-la-evaluacion-proyectos" target="_blank" rel="noreferrer">Metodología del marco lógico</a>, manual de la CEPAL en español, con un caso completo.
