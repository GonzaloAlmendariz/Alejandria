---
en: rolling quarter, three-month moving estimate
simbolos: []
alias: [trimestre móvil, trimestres móviles, promedio de tres meses, rolling quarter, año móvil, periodos que se cruzan, desempleo mensual]
preguntas: ["¿Bajó el desempleo este mes?", "¿Con qué trimestre comparo?", "¿Por qué el dato mensual junta tres meses?"]
respuesta: "Es una cifra que junta tres meses y se publica cada mes. Dos seguidas comparten dos meses, así que su diferencia compara solo el que entra con el que sale."
formula: |
  $$T_{\text{nuevo}}-T_{\text{anterior}}=\frac{\n{1}{m_4}-\n{2}{m_1}}{\n{3}{3}}$$
  1 arriba | el mes que entra
  2 arriba | el mes que sale
  3 abajo | los otros dos están en los dos trimestres
  lee | la diferencia entre dos trimestres móviles seguidos es el mes nuevo menos el que sale, dividido entre tres.
figura: trimestre-movil
confunde:
  - [descomposicion-serie, "**\"El trimestre móvil bajó, así que este mes bajó.\"** Es falso. Pudo bajar porque salió un mes alto. En la otra ficha, un promedio móvil muestra la tendencia. Aquí se junta gente de tres meses para tener bastante muestra."]
---
## La idea
Para publicar el desempleo cada mes hace falta mucha gente en cada mes. Es caro. Entonces se juntan tres meses: enero, febrero y marzo. Al mes siguiente se publica febrero, marzo y abril.

Así trabaja el INEI. En Lima, el trimestre móvil usa unas 4800 viviendas, cerca de 1600 por mes.

**El problema es comparar dos seguidos.** Los dos llevan febrero y marzo. Esos meses son la misma gente con las mismas respuestas, y al restar se van. **Queda abril menos enero, dividido entre tres.** La diferencia parece de un mes y compara meses que están a tres de distancia.

**Qué se compara:**
- **Con el mismo trimestre del año pasado.** No comparten meses y tienen la misma época del año. Es lo que hace el INEI: en julio, agosto y setiembre de 2026 el desempleo de Lima fue 4.4 %, y un año antes, 5.7 %.
- **Con el trimestre que terminó justo antes.** Tampoco comparten meses, pero hay que pensar en la época.
- **No con el publicado el mes pasado,** salvo para ver hacia dónde va.

## Un ejemplo resuelto
Son datos inventados. El desempleo de cada mes:

| Enero | Febrero | Marzo | Abril |
|--:|--:|--:|--:|
| 7.5 % | 6.0 % | 6.0 % | 6.6 % |

:::anota
$$\n{1}{\frac{7.5+6.0+6.0}3}=6.5\qquad\n{2}{\frac{6.0+6.0+6.6}3}=6.2$$
1 abajo | enero a marzo
2 arriba | febrero a abril
:::
**La cifra publicada bajó 0.3, y el desempleo de abril subió.** Subió de 6.0 a 6.6. La baja viene de que salió enero, que era alto:
$$\frac{6.6-7.5}3=-0.3$$

**El error de esa diferencia.** Si cada mes tiene un error estándar de 0.6 puntos y su propia muestra, la diferencia entre dos seguidos tiene
$$\frac{\sqrt{0.6^2+0.6^2}}3=0.28.$$
Es menos que el de comparar dos trimestres separados, que es 0.49. Pero también mide menos: solo un tercio del cambio entre enero y abril.

## Problemas
### Diferencia entre dos seguidos
En cuatro meses el desempleo fue 5.0, 6.0, 7.0 y 8.0 %. ¿Cuánto cambia el trimestre móvil del primero al segundo, en puntos?
:::respuesta 1 punto
Correcto.
:::
:::si 3
Es el cuarto mes menos el primero. Falta dividir entre tres.
:::
:::si 0.33
Dividiste entre tres lo que subió en un mes. Hay que restar el mes que sale, y no el anterior.
:::
:::pista
Entra 8.0 y sale 5.0.
:::
:::solución
$$\frac{8.0-5.0}3=1$$
:::
### El mes que falta
El trimestre de mayo a julio fue 6.0 % y el de junio a agosto, 6.4 %. En mayo hubo 5.5 %. ¿Cuánto hubo en agosto?
:::respuesta 6.7 %
Correcto.
:::
:::si 5.9
Sumaste la diferencia sin multiplicarla por tres.
:::
:::si 7.6
Partiste del trimestre móvil. El mes que sale es mayo, con 5.5.
:::
:::pista
La diferencia, por tres, es agosto menos mayo.
:::
:::solución
$$5.5+3\cdot0.4=6.7$$
Los meses sueltos tienen más error, así que esta cifra se lee con cuidado.
:::
### Titular del mes
Sale el trimestre de octubre a diciembre. ¿Qué comparación sostiene mejor un titular sobre el empleo?
:::opciones
- Con octubre a diciembre del año anterior :: Correcto. No comparten meses, y la campaña navideña está en los dos.
- Con setiembre a noviembre :: Comparten octubre y noviembre. Solo se ve diciembre contra setiembre.
- Con julio a setiembre :: No comparten meses, pero en diciembre siempre se contrata más gente.
:::
:::pista
¿Qué dos comparaciones no comparten meses, y cuál de ellas tiene la misma época?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La muestra repite viviendas.** Entre meses vecinos puede haber gente en común. El error de la diferencia cambia, y se calcula con el diseño: ve [[rondas|cambio entre dos rondas]].
- **Se quiere saber cuándo empezó algo.** El trimestre móvil llega tarde: un salto de abril aparece repartido en tres publicaciones.
- **Se usa como serie en una regresión.** Dos cifras seguidas se parecen por construcción. Eso parece una relación y no lo es: ve [[autocorrelacion|datos en el tiempo]].
- **Los tres meses tienen distinta muestra.** El promedio simple de los tres ya no es la cifra. Se calcula con los pesos de cada persona.

## En R
```r
m <- c(7.5, 6.0, 6.0, 6.6)
round(c(mean(m[1:3]), mean(m[2:4]), (m[4] - m[1]) / 3), 1)        # 6.5 6.2 -0.3
round(c(seguidos = sqrt(2) * .6 / 3, separados = sqrt(2) * .6 / sqrt(3)), 2)     # 0.28 0.49
```

## Para el informe
:::anota
"En el trimestre {1:de febrero a abril}, el desempleo fue 6.2 %. {2:Frente al mismo trimestre de 2025} bajó 0.9 puntos. {3:La comparación con el trimestre móvil anterior no se usa, porque comparten dos meses}."
1 arriba | siempre los tres meses
2 abajo | misma época y otra muestra
3 abajo | para quien la busque
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/boletin-empleo-jul-ago-set-2026_1.pdf" target="_blank" rel="noreferrer">INEI, empleo de julio a setiembre de 2026</a>, abierto y en español. La muestra, y con qué trimestre se compara.
- <a href="https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/articles/singlemonthlabourforcesurveyestimates/november2017" target="_blank" rel="noreferrer">Oficina de estadística del Reino Unido (2017)</a>, en inglés. Los meses sueltos y cómo leerlos.
