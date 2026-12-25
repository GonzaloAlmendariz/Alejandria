---
en: maximal covering location problem
simbolos: ["N"]
alias: [dónde poner una posta, maximal covering location problem, localización de servicios, cobertura máxima, ubicación de postas, dónde abrir una sede]
preguntas: ["¿Dónde pongo dos postas para llegar a más gente?", "¿Cómo se elige el lugar de un servicio?"]
respuesta: "Se eligen los lugares que, juntos, dejan a más personas cerca. Importa cuántas agrega cada uno, no cuántas tiene alrededor, porque varias pueden estar ya cubiertas."
formula: |
  $$\text{cubierta}=\frac{\n{1}{\text{cerca de alguno}}}{\n{2}{N}}$$
  1 arriba | cada persona se cuenta una vez
  2 abajo | todas las personas de la zona
  lee | la parte cubierta son las personas que quedan cerca de algún lugar, entre todas.
figura: cobertura-lugares
confunde:
  - [cobertura, "Ahí se mide a cuántos llega un programa de verdad. Aquí, a cuántos les queda cerca. Estar cerca no es usarlo."]
  - [cobertura-registro, "**\"Se eligen los dos lugares con más gente alrededor.\"** Es falso. Si están juntos, cuentan a las mismas personas dos veces."]
---
## La idea
Hay dinero para dos postas. Se fija una distancia razonable, por ejemplo una hora a pie, y se cuenta quién queda dentro. $N$ son todas las personas de la zona.

**Paso a paso.** Se pone la primera donde cubre a más gente. La segunda, donde agrega a más personas que todavía no estaban cubiertas. Y así.

**Es rápido y no siempre da lo mejor.** Un primer lugar muy bueno, en el centro, puede estorbar a los dos que juntos cubrirían todo. Con pocos lugares se prueban todas las combinaciones.

**Cada posta nueva agrega menos que la anterior.** Llegar a los últimos cuesta mucho más. En un caso muy usado, cinco locales cubren al 90 % y hacen falta diez para llegar a todos.

## Un ejemplo resuelto
Datos inventados. Cinco comunidades suman 1000 personas: A tiene 300, B 200, C 250, D 150 y E 100. Hay tres sitios posibles:

| Sitio | Queda cerca de | Personas |
|:--|:--|--:|
| Cruce | B, C y D | 600 |
| Río | A y B | 500 |
| Loma | C, D y E | 500 |

Paso a paso se elige el cruce, con 600. Después el río, que agrega a las 300 de A:
:::anota
$$\frac{\n{1}{600+300}}{\n{2}{1000}}=0.90$$
1 arriba | B ya estaba, no se repite
2 abajo | todas
:::
El río y la loma juntos cubren a las 1000. El mejor primer sitio no era parte de la mejor pareja.

## Problemas
### Personas repetidas
Una posta tiene cerca a 400 personas y otra a 350. De ellas, 100 están cerca de las dos. La zona tiene 1000. ¿Qué porcentaje queda cubierto?
:::respuesta 65
Correcto.
:::
:::si 75
Contaste dos veces a las 100.
:::
:::si 55
Quitaste a las 100 dos veces. Sí están cubiertas.
:::
:::pista
$400+350-100$.
:::
:::solución
$650/1000=0.65$.
:::
### Lo que agrega la tercera
Una tercera posta tendría cerca a 300 personas, y 180 ya están cubiertas. ¿Cuántas agrega?
:::respuesta 120
Correcto.
:::
:::si 300
Contaste a todas las que tiene cerca.
:::
:::si 180
Son las que ya estaban cubiertas.
:::
:::pista
¿Cuántas son nuevas?
:::
:::solución
$300-180=120$.
:::
### Comunidad más lejana
El mejor resultado cubre 92 % y deja fuera a una comunidad pequeña y alejada. Con seis postas pasa lo mismo que con cinco. ¿Qué se informa?
:::opciones
- Que el método siempre la dejará al final, y cuánto cuesta atenderla de otro modo :: Correcto. Una brigada que visita puede ser mejor que otra posta. Dejarla fuera es una decisión que alguien debe tomar.
- Que 92 % es suficiente :: Lo decide quien responde por el servicio, no la cuenta.
- Que el método está mal :: Hace lo que se le pidió: contar personas.
:::
:::pista
¿Qué busca la fórmula y a quién no ve?
:::
:::solución
La primera. También se puede exigir que nadie quede a más de cierta distancia.
:::

## Cuándo no vale
- **Si se mide en línea recta.** Un río o un cerro convierten dos kilómetros en tres horas.
- **Si la posta se llena.** Cubrir a 5000 personas con un médico no es cubrirlas.
- **Si la distancia límite es arbitraria,** se prueba con más de una. A 59 minutos se está dentro y a 61, fuera.

## Para el informe
:::anota
"Con dos postas, río y loma, {1:todas las personas quedan a menos de una hora a pie}. {2:Se probaron las tres parejas posibles}."
1 arriba | el límite, dicho
2 abajo | cómo se eligió
:::

## Dónde leerlo
- Church y ReVelle, 1974, <a href="https://legacy.geog.ucsb.edu/~forest/G294download/MAX_COVER_RLC_CSR.pdf" target="_blank" rel="noreferrer">The maximal covering location problem</a>, en inglés. El método, cuánto falla el paso a paso y la regla de que nadie quede demasiado lejos.
