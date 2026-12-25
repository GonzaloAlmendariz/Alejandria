---
en: stalled public works
simbolos: ["n", "M"]
alias: [INFOBRAS, obras paralizadas, obras inconclusas, Contraloría, causas de paralización, obras abandonadas]
preguntas: ["¿Cuántas obras están paralizadas en el Perú?", "¿Cuál es la causa principal de las obras paradas?"]
respuesta: "A setiembre de 2026 eran 2238 obras paralizadas. La causa principal cambia según cómo se cuente: por número de obras o por el dinero que representan."
formula: |
  $$\n{1}{\frac{n_j}{n}}\quad\text{o}\quad\n{2}{\frac{M_j}{M}}$$
  1 abajo | parte de las obras con esa causa
  2 abajo | parte del dinero con esa causa
  lee | la importancia de una causa se mide como parte de las obras o como parte del dinero, y no dan lo mismo.
figura: obras-paradas
confunde:
  - [grupos-desiguales, "**\"La causa principal es el incumplimiento, así que ocurre en la mayoría de obras.\"** Es falso. Reúne más de la mitad del dinero y solo una de cada cuatro obras."]
---
## La idea
La Contraloría publica las obras públicas en **INFOBRAS:** dónde están, cuánto cuestan y cómo van. También informa cada trimestre cuántas están paralizadas. A setiembre de 2026 eran **2238, por más de 67 852 millones de soles.**

¿Por qué se paran? La respuesta depende de qué se cuenta:

| Causa | Parte de las obras | Parte del dinero |
|---|--:|--:|
| Falta de recursos y liquidez | 27.8 % | no se informó en la nota |
| Incumplimiento del contrato | 24.6 % | 57.8 % |

**Las dos lecturas son correctas y piden cosas distintas.** Si se quiere destrabar muchas obras chicas, hay que mirar el dinero de los municipios. Si se quiere destrabar mucha inversión, hay que mirar pocos contratos enormes.

## Un ejemplo resuelto
Cinco obras paradas, inventadas, en millones: cuatro de 5 por falta de dinero y una de 80 por pleito con el contratista.
:::anota
$$\n{1}{\frac{1}{5}=20\%}\qquad\n{2}{\frac{80}{100}=80\%}$$
1 arriba | el pleito, contando obras
2 abajo | el pleito, contando soles
:::
Un titular dirá "la falta de dinero causa 4 de cada 5 paralizaciones". Otro, "los pleitos explican el 80 % del monto". **Es la misma tabla.**

## Problemas
### Costo promedio
Son 2238 obras por 67 852 millones de soles. ¿Cuántos millones cuesta una en promedio? Redondea al entero.
:::respuesta 30
Correcto.
:::
:::si 33
Dividiste al revés. Son millones por obra.
:::
:::pista
Millones entre obras.
:::
:::solución
$67\,852/2238\approx30$. Una obra típica cuesta mucho menos: unas pocas gigantes suben el promedio.
:::
### Causa por dinero
Hay 10 obras paradas: 8 de 2 millones por falta de recursos y 2 de 17 millones por contrato. ¿Qué porcentaje del dinero está parado por contrato?
:::respuesta 68
Correcto.
:::
:::si 20
Es el porcentaje de obras.
:::
:::pista
¿Cuánto suman las dos grandes? ¿Y todas?
:::
:::solución
Las dos suman 34 de un total de 50. $34/50=0.68$.
:::
### Menos obras, más dinero
De un trimestre a otro hay 24 obras paradas menos y el monto parado sube 8 %. ¿Qué puede haber pasado?
:::opciones
- Se destrabaron obras chicas y se paró alguna grande :: Correcto. El conteo y el monto se mueven por separado.
- Hay un error en los datos :: Puede haberlo, pero las dos cifras son compatibles.
- La situación mejoró :: En número, un poco. En dinero, empeoró.
:::
:::pista
¿Qué obra pesa más en cada cifra?
:::
:::solución
La primera. Se informan las dos cifras juntas y se nombran las obras grandes que entraron.
:::

## Cuándo no vale
- **Depende de que alguien registre.** Cada entidad informa sus obras. Las que no se informan no aparecen.
- **La palabra "paralizada" tiene una definición.** Una obra muy lenta puede no contar. Hay que leer cuántos días sin avance se exigen.
- **Una causa por obra.** Casi siempre hay varias y el registro guarda una.

## Para el informe
:::anota
"El incumplimiento de contratos explica {1:57.8 % del monto paralizado y 24.6 % de las obras}. {2:Contraloría, a setiembre de 2026}."
1 arriba | las dos bases juntas
2 abajo | fuente y corte
:::

## Dónde leerlo
- La República, <a href="https://larepublica.pe/economia/2026/12/21/obras-paralizadas-inversion-comprometida-crecio-8-y-alcanzo-su-segundo-nivel-mas-alto-en-tres-anos-hnews-736722" target="_blank" rel="noreferrer">obras paralizadas a setiembre de 2026</a>, con cifras de la Contraloría y de Capeco. No se abrió el reporte original.
