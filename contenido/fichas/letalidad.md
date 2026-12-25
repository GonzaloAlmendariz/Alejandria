---
en: case fatality risk
simbolos: []
alias: [letalidad, tasa de letalidad, case fatality rate, CFR, IFR, mortalidad y letalidad, gravedad de una enfermedad, muertes por caso]
preguntas: ["¿Qué tan mortal es una enfermedad?", "¿Por qué la letalidad cambia tanto de un país a otro?"]
respuesta: "Es la parte de los casos que muere. Sale muy alta si solo se detecta a los graves, y muy baja si las muertes aún no llegan."
figura: letalidad
confunde:
  - [incidencia, "La mortalidad divide entre toda la población. La letalidad, solo entre los enfermos. Una enfermedad rara puede matar a la mitad de quienes la tienen y a casi nadie del país."]
  - [deteccion-temprana, "Encontrar casos leves baja la letalidad sin salvar a nadie. Es el mismo efecto que el de los casos de más en un tamizaje."]
---
## La idea
**Letalidad** es muertes entre casos. **Mortalidad** es muertes entre población. En un brote de hepatitis A en Estados Unidos hubo 555 casos y 3 muertes: una letalidad de 0.5 %.

La división es fácil. Lo difícil es que los dos números estén completos.

**Faltan casos: sale muy alta.** Quien tiene síntomas leves no va al médico y no se cuenta. Las muertes sí se cuentan. Si se detecta uno de cada cinco infectados, la letalidad sale cinco veces la real.

**Faltan muertes: sale muy baja.** Entre el diagnóstico y la muerte pasan días o semanas. En un brote que crece, los casos de hoy son muchos y las muertes de hoy vienen de los casos de antes, que eran pocos.
:::anota
$$\text{se divide entre }2^{\,\n{1}{\text{demora}}/\n{2}{\text{días en duplicarse}}}$$
1 arriba | del diagnóstico a la muerte
2 abajo | los casos del brote
:::
Con una demora de tres semanas y casos que se duplican cada dos, la letalidad sale 2.8 veces menor que la real.

Los dos errores ocurren juntos y empujan en sentidos contrarios. Que una cifra parezca razonable no prueba que estén bien.

## Un ejemplo resuelto
Datos inventados. Muere el 4 % de los casos, dos semanas después del diagnóstico. Los casos acumulados se duplican cada semana.

| Semana | Casos hasta hoy | Muertes hasta hoy | Letalidad de hoy |
|--:|--:|--:|--:|
| 1 | 100 | | |
| 2 | 200 | | |
| 3 | 400 | 4 | 1 % |
| 4 | 800 | 8 | 1 % |

Las 8 muertes de la semana 4 salen de los 200 casos de la semana 2:
:::anota
$$\frac{8}{\n{1}{200}}=4\,\%\qquad\text{y no}\quad\frac{8}{\n{2}{800}}=1\,\%$$
1 abajo | los casos de dos semanas antes
2 abajo | los casos de hoy
:::

La demora divide entre $2^{2/1}=4$. Cuando el brote termine y todos los casos tengan su desenlace, la división directa dará 4 %.

## Problemas
### Casos ya cerrados
De 1200 casos, 900 se recuperaron, 100 murieron y 200 siguen enfermos. ¿Cuál es la letalidad entre los casos que ya terminaron?
:::respuesta 10 0.05 %
Correcto.
:::
:::si 8.33
Eso divide entre todos los casos, como si los 200 que siguen enfermos ya se hubieran salvado.
:::
:::pista
Terminaron los recuperados y los muertos.
:::
:::solución
$100/1000=10$ %. Tampoco es definitiva: si morir toma menos días que recuperarse, los casos cerrados tienen muertes de más.
:::
### Corrección por la demora
Los casos se duplican cada 10 días y la muerte ocurre 20 días después del diagnóstico. Hoy la división da 1.5 %. ¿Cuál es la letalidad corregida?
:::respuesta 6 0.05 %
Correcto.
:::
:::si 3
En 20 días los casos se duplican dos veces, no una.
:::
:::si 0.38
La demora hace que la cifra salga baja. Se multiplica.
:::
:::pista
$2^{20/10}$.
:::
:::solución
$1.5\cdot2^2=6$ %. La cuenta supone que el brote creció al mismo ritmo todo ese tiempo.
:::
### Dos regiones
Una región informa 2 % de letalidad y otra, 8 %. La segunda solo hace pruebas a los hospitalizados. ¿Qué se concluye?
:::opciones
- Todavía nada sobre la atención: en la segunda faltan los casos leves :: Correcto. Con las mismas reglas de detección podrían ser iguales.
- Que en la segunda mueren cuatro veces más enfermos :: Entre los detectados. Los que no se detectaron no están en la cuenta.
- Que en la segunda circula una variante más grave :: Es posible, y con estos datos no se puede saber.
:::
:::pista
¿A quién se le hace la prueba en cada una?
:::
:::solución
Para comparar se usa la letalidad entre hospitalizados en las dos, o las muertes por habitante.
:::

## Cuándo no vale
- **No es una propiedad fija de la enfermedad.** Cambia con la edad de quienes se enferman, la atención y las reglas de detección.
- **Comparar a hospitalizados con los demás** no dice si el hospital ayuda: se interna a los más graves.
- **Las muertes también se registran mal.** Cuando faltan muertes por la causa, sirve el exceso sobre lo normal: [[exceso-muertes]].
- **Para conocer la letalidad entre todos los infectados** hace falta un estudio en la población, por ejemplo con pruebas de anticuerpos.

## En R
```r
casos <- 100 * 2^(0:3); muertes <- c(0, 0, 0.04 * casos[1:2])
100 * muertes / casos                  # 0, 0, 1 y 1
100 * muertes[3:4] / casos[1:2]        # 4 y 4
2^(3 / 2)                              # 2.83
```

## Para el informe
"Hasta el 30 de junio murió el 1 % de los casos registrados (8 de 800). La cifra puede subir, porque una parte de los casos es reciente, y no incluye a quienes no se hicieron la prueba."

## Dónde leerlo
<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4504518/" target="_blank" rel="noreferrer">Lipsitch y otros, 2015</a>, explican los dos errores y cómo corregirlos. La <a href="https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section3.html" target="_blank" rel="noreferrer">lección 3 de los CDC</a> distingue letalidad de mortalidad y trae el brote de hepatitis. En inglés.
