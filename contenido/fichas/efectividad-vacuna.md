---
en: vaccine effectiveness
simbolos: []
alias: [eficacia de una vacuna, efectividad de una vacuna, vaccine efficacy, vaccine effectiveness, vacunados que enferman, fracción prevenida, prevented fraction]
preguntas: ["La mayoría de los internados estaba vacunada. ¿La vacuna no sirve?", "¿Qué quiere decir que una vacuna tiene 80 % de eficacia?"]
respuesta: "Es la parte de los casos que la vacuna evita entre los vacunados. Si casi todos están vacunados, la mayoría de los enfermos puede estarlo aunque la vacuna funcione bien."
figura: efectividad-vacuna
confunde:
  - [fraccion-atribuible, "Es la misma cuenta para algo que protege en vez de dañar."]
  - [cobertura-vacunas, "Allí se mide cuántos están vacunados. Aquí, cuánto protege."]
---
## La idea
Una eficacia de 80 % quiere decir que los vacunados enferman 80 % menos que si no se hubieran vacunado.
:::anota
$$\text{eficacia}=1-\frac{\n{1}{\text{riesgo de los vacunados}}}{\n{2}{\text{riesgo de los no vacunados}}}$$
1 arriba | los que enferman igual
2 abajo | lo que habría pasado sin vacuna
:::

No quiere decir que el 20 % de los vacunados enferme. Si el riesgo sin vacuna es 5 %, con ella es 1 %.

**Eficacia** se usa cuando se mide en un experimento, en condiciones ideales. **Efectividad,** cuando se mide en la vida diaria.

**La noticia que confunde.** "Seis de cada diez enfermos estaban vacunados." Parece un fracaso. Pero si nueve de cada diez personas están vacunadas y la vacuna no hiciera nada, serían nueve de cada diez enfermos.

## Un ejemplo resuelto
Datos inventados. De 1000 personas, 900 están vacunadas. Sin vacuna enferma el 10 %. La vacuna tiene 80 % de efectividad, así que entre los vacunados enferma el 2 %.

| | Personas | Enferman |
|:--|--:|--:|
| Vacunados | 900 | 18 |
| No vacunados | 100 | 10 |

**De los 28 enfermos, 18 estaban vacunados: el 64 %.** Sin la vacuna habría habido 100 enfermos.

**La cuenta de vuelta.** Si se sabe qué parte de los enfermos y de la población está vacunada, sale la efectividad:
:::anota
$$1-\frac{\n{1}{18/10}}{\n{2}{900/100}}=1-\frac{1.8}{9}=0.80$$
1 arriba | vacunados por cada no vacunado, entre los enfermos
2 abajo | lo mismo, en la población
:::
Alcanza con la lista de enfermos y la cobertura de la zona. Es sensible a errores: si la cobertura real fuera 85 %, daría 68 %.

## Problemas
### Efectividad en un brote
En un colegio enfermaron 12 de 400 alumnos vacunados y 30 de 200 no vacunados. ¿Cuál es la efectividad?
:::respuesta 80 0.1 %
Correcto.
:::
:::si 60
Eso compara 12 con 30 sin mirar cuántos alumnos hay en cada grupo.
:::
:::si 12
Esa es la diferencia de riesgos, en puntos.
:::
:::pista
Los riesgos son 3 % y 15 %.
:::
:::solución
$1-3/15=80$ %.
:::
### Vacunados entre los enfermos
La cobertura es 80 % y la vacuna tiene 75 % de efectividad. ¿Qué porcentaje de los enfermos estará vacunado?
:::respuesta 50 0.1 %
Correcto.
:::
:::si 20
Esa es la parte de la población sin vacuna. Enferma más que el resto, así que pesa más entre los enfermos.
:::
:::si 25
Eso es lo que la vacuna no evita. No dice cuántos de los enfermos la recibieron.
:::
:::pista
Por cada 100 personas, con riesgo 1 sin vacuna: $80\cdot0.25$ y $20\cdot1$.
:::
:::solución
Los vacunados aportan 20 y los no vacunados, 20. La mitad de los enfermos está vacunada.
:::
### Dos zonas
En la zona A, el 30 % de los enfermos está vacunado. En la B, el 70 %. Usan la misma vacuna. ¿Qué se mira primero?
:::opciones
- La cobertura de cada zona :: Correcto. Si en la B casi todos están vacunados, es lo que se espera.
- La calidad de las vacunas de la zona B :: Puede ser. Antes hay que saber cuántos vacunados hay.
- El número total de enfermos :: No dice qué parte de la población está vacunada.
:::
:::pista
¿Qué pasaría con los porcentajes si todos estuvieran vacunados?
:::
:::solución
Con efectividad de 80 %, una cobertura de 68 % da 30 % de vacunados entre los enfermos, y una de 92 % da 70 %.
:::

## Cuándo no vale
- **Quien se vacuna puede ser distinto.** Suele cuidarse más, y su menor riesgo no es todo de la vacuna. Por eso se empieza con un experimento.
- **La edad confunde.** Los mayores se vacunan primero y enferman más grave. Se compara dentro de cada edad: [[mantel-haenszel]].
- **La protección cambia** con el tiempo y con el desenlace. Una vacuna puede evitar pocos contagios y muchas muertes.
- **No cuenta lo que protege a los demás.** Si hay menos contagios, también enferman menos los no vacunados: [[reproduccion]].

## En R
```r
ve <- function(ev, v, en, n) 1 - (ev / v) / (en / n)
ve(18, 900, 10, 100)                              # 0.80
vacunados <- function(cob, ve) cob * (1 - ve) / (1 - cob * ve)
vacunados(c(.90, .80), c(.80, .75))               # 0.64 y 0.50
```

## Para el informe
"El 64 % de los enfermos estaba vacunado, en una población con 90 % de cobertura. Entre los vacunados enfermó el 2 % y entre los demás, el 10 %: una efectividad de 80 %."

## Dónde leerlo
La <a href="https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section6.html" target="_blank" rel="noreferrer">lección 3 del curso de los CDC</a> define eficacia y efectividad y las calcula en un brote de varicela, donde salió 72 %. En inglés.
