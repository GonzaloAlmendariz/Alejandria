---
en: experimental unit, pseudoreplication
simbolos: []
alias: [unidad experimental, unidad del experimento, seudorreplicación, pseudorreplicación, pseudoreplication, unidad de asignación, una sola sede por versión, repetición falsa]
preguntas: ["Medí a 400 personas en 8 oficinas. ¿Mi muestra es 400 u 8?", "¿Puedo comparar una sola tienda con otra?"]
respuesta: "Es lo que recibe una versión por sorteo, sin importar cuántas personas se midan adentro. Si se sortearon ocho oficinas, el experimento tiene ocho casos."
formula: |
  $$\text{casos del experimento}=\n{1}{\text{lo que se sorteó}}$$
  1 arriba | no lo que se midió
  lee | los casos de un experimento son las unidades que se sortearon.
confunde:
  - [conglomerados, "Es el mismo problema en una muestra: los de un mismo grupo se parecen. Aquí decide además qué se sorteó."]
  - [varias-aulas, "**\"Con muchas personas por oficina se arregla.\"** Es falso. Medir a más personas adentro precisa el promedio de esa oficina. No agrega oficinas."]
---
## La idea
Se quiere saber si un nuevo turno acorta la espera. Se sortean 8 oficinas, 4 con turno nuevo y 4 con el de siempre, y se mide a 50 personas en cada una. Son 400 mediciones y **ocho casos**.

La razón es que una oficina recibe una sola versión, completa. Si justo en ella falta personal, las 50 personas esperan más, tengan el turno que tengan. Eso no se compensa con más personas de la misma oficina.

**La pregunta que lo aclara:** ¿qué es lo más chico que pudo recibir una versión distinta?

| Se sortea | Se mide | Casos |
|:--|:--|:--|
| Personas | Personas | Las personas |
| Oficinas | Personas atendidas | Las oficinas |
| Aulas | Alumnos | Las aulas |
| Días, en una sola sede | Visitantes | Los días |
| Nada: una sede con cada versión | Personas | Uno por versión, y no hay cómo medir el azar |

Contar mediciones como si fueran casos se llama **seudorreplicación**. Un repaso de 1984 encontró que la tenían casi la mitad de los experimentos de ecología que hacían pruebas estadísticas.

## Un ejemplo resuelto
Minutos de espera promedio en cada oficina, con datos inventados:

| Turno | Oficinas | Promedio |
|:--|:--|--:|
| Nuevo | 11, 12, 14, 15 | 13 |
| De siempre | 14, 15, 17, 18 | 16 |

:::anota
$$\n{1}{-3}\pm\n{2}{2.45}\cdot\n{3}{1.29}=-6.2\text{ a }0.2$$
1 arriba | la diferencia, en minutos
2 abajo | la t con seis grados de libertad
3 arriba | el error, con ocho oficinas
:::

El intervalo toca el cero. **Con las 400 personas como casos** y una desviación de 8 minutos, el margen sería de 1.6 y la mejora parecería segura. Ese margen supone 400 oficinas.

## Problemas
### Casos en un estudio de aulas
Se sortean 12 aulas, 6 con un método nuevo. Cada una tiene 30 alumnos, y todos rinden la prueba. ¿Cuántos casos tiene el experimento?
:::respuesta 12 0
Correcto. El método se sorteó por aula.
:::
:::si 360
Esos son los alumnos medidos. Los 30 de un aula tienen el mismo docente y el mismo método.
:::
:::si 30
Esos son los alumnos de un aula.
:::
:::pista
¿Qué recibió una versión por sorteo?
:::
:::solución
Son 12, seis de cada lado. Con más alumnos por aula, cada promedio es más preciso, y los casos siguen siendo 12.
:::
### Diferencia entre talleres
Tres talleres con guía obtienen promedios de 70, 74 y 78. Tres sin guía, 64, 66 y 68. ¿Cuál es el error estándar de la diferencia, con el taller como caso?
:::respuesta 2.58 0.02 puntos
Correcto.
:::
:::si 1.83
Usaste una sola varianza promedio entre tres. Se suman las de los dos lados.
:::
:::si 6.67
Esa es la varianza de la diferencia. Falta la raíz.
:::
:::pista
Las varianzas son 16 y 4. Cada una se divide entre 3.
:::
:::solución
$\sqrt{16/3+4/3}=\sqrt{6.67}=2.58$. La diferencia es de 8 puntos.
:::
### Una tienda contra otra
Una tienda prueba una vitrina nueva durante 30 días y otra sigue igual. La nueva vende más. ¿Qué se puede decir?
:::opciones
- Que vendió más, sin poder atribuirlo a la vitrina :: Correcto. Hay una tienda por versión, y dos tiendas nunca venden lo mismo.
- Que la vitrina funciona, porque son 30 días :: Los 30 días miden bien a esas dos tiendas. No dicen cuánto se diferencian dos tiendas cualesquiera.
- Nada, porque faltan días :: Con un año pasaría lo mismo.
:::
:::pista
¿Cuántas tiendas tienen vitrina nueva?
:::
:::solución
Hay dos salidas: poner la vitrina en varias tiendas sorteadas, o alternarla por semanas sorteadas en cada una: [[por-turnos]].
:::

## Cuándo no vale
- **Si cada persona se sorteó por separado,** aunque estén en la misma oficina, los casos son las personas.
- **Si se quiere usar cada medición,** se puede, con un modelo que sepa a qué oficina pertenece: [[multinivel]].
- **Con dos o tres unidades por lado** casi ningún efecto se distingue. Conviene decirlo antes de empezar.
- **Medir a más personas adentro ayuda hasta cierto punto.** Cuánto, lo dice [[deff]].

## En R
```r
nuevo <- c(11, 12, 14, 15); antes <- c(14, 15, 17, 18)
t.test(nuevo, antes, var.equal = TRUE)$conf.int      # -6.2 a 0.2
# desde la base: promedio <- aggregate(espera ~ oficina + turno, base, mean)
```

## Para el informe
"El turno se sorteó entre 8 oficinas, que son los casos del análisis. Se midió a 50 personas en cada una para calcular su promedio."

## Dónde leerlo
El artículo de <a href="https://www.zoology.ubc.ca/~bio501/R/readings/hurlbert%201984%20ecol%20monogr%20-%20pseudoreplication.pdf" target="_blank" rel="noreferrer">Hurlbert, 1984</a>, le puso nombre al problema y revisó 176 estudios. Se leyó la mayor parte. En inglés.
