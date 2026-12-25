---
en: exposure misclassification
simbolos: []
alias: [sesgo de memoria, recall bias, sesgo de recuerdo, mala clasificación, misclassification, clasificación errónea, error al recordar, exposición mal medida]
preguntas: ["Los enfermos recuerdan mejor lo que comieron. ¿Importa?", "La gente responde con errores. ¿Eso borra el efecto o lo inventa?"]
respuesta: "Si todos se equivocan por igual, la relación suele salir más débil. Si un grupo recuerda mejor que el otro, puede aparecer una relación que no existe."
figura: error-exposicion
confunde:
  - [prevalencia-tamizaje, "Allí un cuestionario se equivoca al contar enfermos. Aquí el error está en la causa que se investiga y pasa a la comparación."]
  - [controles-hospital, "Allí las personas están mal elegidas. Aquí están bien elegidas y responden con errores."]
---
## La idea
"¿Usaba pesticida hace diez años?" Unos lo olvidaron y otros creen que sí sin haberlo hecho. Lo que importa es **si los dos grupos se equivocan igual.**

**Se equivocan igual.** Los errores mezclan a expuestos y no expuestos en los dos grupos. Los grupos se parecen más de lo que son, y la razón de momios suele acercarse a 1. Un efecto real se ve más chico.

**Un grupo recuerda mejor.** Quien enfermó ha pensado mucho en las causas. Quien está sano contesta sin buscar en la memoria. Los casos declaran más exposición aunque hayan tenido la misma.

El segundo error es más grave: no se puede saber hacia dónde empuja sin conocer cuánto recuerda cada grupo, y no se arregla con más personas.

## Un ejemplo resuelto
Datos inventados, con 200 casos y 200 controles.

**Igual en los dos.** En realidad estuvieron expuestos 100 casos y 50 controles: razón de momios de 3. Todos olvidan una de cada cinco veces, y uno de cada diez no expuestos dice que sí.
:::anota
$$\text{casos: }\n{1}{0.8\cdot100}+\n{2}{0.1\cdot100}=90$$
1 arriba | lo recuerdan
2 abajo | dicen que sí por error
:::
En los controles, $0.8\cdot50+0.1\cdot150=55$. La razón de momios es $90\cdot145/(110\cdot55)=2.16$. **El 3 bajó a 2.16.**

**Distinto en cada uno.** Ahora no hay ningún efecto: estuvieron expuestos 60 en cada grupo. Los casos recuerdan el 95 % de las veces y los controles el 70 %. Nadie inventa.

| | Expuestos | Lo declaran |
|:--|--:|--:|
| Casos | 60 | 57 |
| Controles | 60 | 42 |

La razón de momios es $57\cdot158/(143\cdot42)=1.50$. **Salió un 50 % más de la nada.**

## Problemas
### Declaraciones esperadas
De 300 controles, 90 estuvieron expuestos. Lo recuerda el 80 %. Entre los no expuestos, el 10 % dice por error que sí. ¿Cuántos se declaran expuestos?
:::respuesta 93 0 controles
Correcto.
:::
:::si 72
Faltan los no expuestos que dicen que sí.
:::
:::pista
Dos sumandos: los que recuerdan y los que se equivocan.
:::
:::solución
$0.8\cdot90+0.1\cdot210=72+21=93$. El total casi coincide con los 90 reales, pero 21 de ellos no son los que son.
:::
### Relación que no existe
En un estudio con 200 casos y 200 controles, estuvieron expuestos 80 de cada grupo. Todos los casos lo recuerdan y solo el 75 % de los controles. Nadie inventa. ¿Qué razón de momios sale?
:::respuesta 1.56 0.01
Correcto. La verdadera es 1.
:::
:::si 1.33
Eso divide 80 entre 60. Faltan los momios: los que declaran entre los que no.
:::
:::si 1
Esa es la verdadera, la que saldría si los dos grupos recordaran igual de bien.
:::
:::pista
Los controles que lo declaran son $0.75\cdot80$.
:::
:::solución
Declaran 80 casos y 60 controles. $(80/120)/(60/140)=1.56$.
:::
### Manera de evitarlo
Se estudia si un medicamento tomado en el embarazo se relaciona con un problema del bebé. ¿Qué reduce mejor el error de memoria?
:::opciones
- Usar las recetas del centro de salud, escritas antes del parto :: Correcto. Se escribieron sin saber cómo terminaría cada embarazo.
- Preguntar con más insistencia a las madres de los bebés enfermos :: Aumenta la diferencia entre los dos grupos.
- Duplicar el número de madres :: Con más personas el resultado equivocado sale con menos margen.
:::
:::pista
El dato debe existir antes que el resultado.
:::
:::solución
Un registro anterior al resultado no puede depender de él. Si no hay, se pregunta a todas con las mismas palabras y sin decir la hipótesis.
:::

## Cuándo no vale
- **"Si el error es igual en los dos grupos, el efecto real es aún mayor."** Esa frase se usa como regla y tiene excepciones. Es un promedio: en un estudio chico, el azar puede empujar hacia el otro lado.
- **Con tres niveles o más** de exposición, un error igual en todos puede agrandar el efecto de un nivel.
- **Si el error de la exposición y el del resultado van juntos,** porque la misma persona exagera las dos cosas, aparece una relación sin que la haya.
- **Agrupar una cantidad en categorías** puede volver distinto un error que era igual.

## En R
```r
sale <- function(ec, eo, rc, ro, falso = 0, n = 200) {      # expuestos y recuerdo de cada grupo
  a <- rc * ec + falso * (n - ec); b <- ro * eo + falso * (n - eo)
  (a / (n - a)) / (b / (n - b)) }
sale(100, 50, .8, .8, .1)      # 2.16, la real es 3
sale(60, 60, .95, .70)         # 1.50, la real es 1
```

## Para el informe
"La exposición se tomó de registros anteriores a la enfermedad. Donde no los había, se preguntó a los dos grupos con las mismas palabras. Si los casos recordaron mejor, la relación puede estar exagerada."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9989338" target="_blank" rel="noreferrer">Yland y otros, 2022</a>, explican siete situaciones en que un error igual para todos no debilita el efecto. En inglés.
