---
en: dependency ratio, age structure, population pyramid
simbolos: ["RD"]
alias: [razón de dependencia, relación de dependencia, pirámide de población, estructura por edad, índice de envejecimiento, bono demográfico, dependency ratio, population pyramid]
preguntas: ["¿Qué dice una pirámide de población?", "¿Cuántas personas dependen de cada adulto?"]
respuesta: "Divide a niños y mayores entre los adultos en edad de trabajar. Es una medida de edades: no dice quién trabaja ni quién mantiene a quién."
formula: |
  $$\text{RD}=100\cdot\frac{\n{1}{P_{0\text{-}14}}+\n{2}{P_{65+}}}{\n{3}{P_{15\text{-}64}}}$$
  1 arriba | niños y niñas
  2 arriba | mayores
  3 abajo | personas en edad de trabajar
  lee | la razón de dependencia es niños más mayores, entre adultos, por cien.
figura: dependencia
confunde:
  - [empleo, "**\"Hay 56 personas mantenidas por cada 100 que trabajan.\"** Es falso: cuenta edades y no empleo. En el denominador hay gente que estudia, cuida o no encuentra trabajo, y muchos mayores trabajan."]
---
## La idea
Una **pirámide de población** son dos gráficos de barras, uno a cada lado: hombres y mujeres por grupo de edad. Su forma cuenta la historia de un lugar.
- **Base ancha:** nacen muchos niños.
- **Base que se angosta:** nacen menos que hace veinte años.
- **Un lado con más gente entre 20 y 40:** llegaron a trabajar, o se fueron los del otro sexo.
- **Punta ancha:** una población que envejece.

La **razón de dependencia** la resume en un número. Conviene separarla en dos, porque piden cosas distintas: escuelas y pediatría por un lado, pensiones y cuidados por el otro.

El **índice de envejecimiento** compara las dos partes: mayores por cada 100 niños.

**Antes de comparar, los cortes.** En sus boletines sobre adultos mayores, el INEI usa 60 años y no 65. Con 15 a 59 en el denominador, la misma población da otra cifra.

## Un ejemplo resuelto
De cada 1000 habitantes de una provincia inventada, 240 tienen menos de 15 años, 640 entre 15 y 64, y 120 tienen 65 o más.
:::anota
$$100\cdot\frac{240+120}{\n{1}{640}}=\n{2}{37.5}+\n{3}{18.75}=56.25$$
1 abajo | en edad de trabajar
2 arriba | niños
3 abajo | mayores
:::

El índice de envejecimiento es $120/240=50$ mayores por cada 100 niños.

Si nacen menos niños, la razón baja primero: hay menos dependientes y todavía muchos adultos. Es el llamado **bono demográfico**. Termina cuando esos adultos cumplen 65 y la razón vuelve a subir, ahora por la otra parte.

## Problemas
### Razón de dependencia
Un distrito tiene 3 000 menores de 15, 6 000 personas de 15 a 64 y 900 de 65 o más. ¿Cuál es su razón de dependencia, por cada 100?
:::respuesta 65
Correcto.
:::
:::si 39.4
Dividiste entre toda la población. El denominador son solo los de 15 a 64.
:::
:::si 50
Contaste solo a los niños.
:::
:::pista
$3\,900/6\,000$.
:::
:::solución
$65$ por cada 100: 50 son niños y 15, mayores.
:::
### Cambio del corte a 60 años
En una población de 1000 hay 240 menores de 15, 580 de 15 a 59 y 180 de 60 o más. Con el corte en 60, ¿cuál es la razón total?
:::respuesta 72.4 0.06
Correcto.
:::
:::si 31
Contaste solo a los mayores.
:::
:::pista
$(240+180)/580$.
:::
:::solución
$72.4$. Es la provincia del ejemplo, con 60 personas entre 60 y 64. Con el corte en 65 daba 56.3. Cambió la definición, no la gente.
:::
### Distrito minero
Un distrito minero tiene una razón de dependencia de 25, la más baja de la región. Un informe dice que es el lugar con mejores condiciones para las familias. ¿Qué explica mejor el número?
:::opciones
- Llegaron adultos a trabajar y sus familias viven en otra parte :: Correcto. En la pirámide se verían muchos hombres de 20 a 50 y pocos niños.
- Las familias tienen pocos hijos porque viven mejor :: Podría influir, pero no baja la razón tanto ni tan rápido.
- Los mayores murieron :: Eso quitaría una parte chica. Lo que falta sobre todo son niños.
:::
:::pista
¿A quién lleva una mina?
:::
:::solución
La razón depende mucho de la migración. En el lugar de donde salieron esos trabajadores, sube.
:::

## Cuándo no vale
- **Como medida de carga económica.** Para eso se usan personas ocupadas y no ocupadas, de una encuesta de empleo.
- **En distritos con cuarteles, universidades o minas,** describe esa instalación y no a los hogares.
- **Con edades mal declaradas.** Mucha gente redondea a 40, 50 o 60, y un corte justo ahí mueve a varios de grupo.

## En R
```r
p <- c(ninos = 240, adultos = 640, mayores = 120)
100 * (p["ninos"] + p["mayores"]) / p["adultos"]        # 56.25
100 * p["mayores"] / p["ninos"]                          # 50
```

## Para el informe
"Por cada 100 personas de 15 a 64 años hay 56 en otras edades: 37 menores de 15 y 19 de 65 o más. La medida se refiere a la edad y no a la situación laboral."

## Dónde leerlo
<a href="https://www1.inei.gob.pe/media/MenuRecursivo/boletines/boletin-adulto-mayor-iv-trimestre-2025.pdf" target="_blank" rel="noreferrer">Situación de la población adulta mayor</a>, informe técnico del INEI de marzo de 2026, con el corte en 60: 23.6 mayores por cada 100 personas de 15 a 59 en 2026.
