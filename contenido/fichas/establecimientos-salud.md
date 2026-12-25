---
en: health facility survey
simbolos: [p, s]
alias: [encuesta a establecimientos de salud, encuesta en postas, calidad de atención, disponibilidad de medicinas, observación de consultas, encuesta a la salida de la consulta, SPA, health facility assessment]
preguntas: ["¿El porcentaje es de postas o de pacientes?", "¿Cómo mido la calidad de la atención?"]
respuesta: "Es una encuesta que visita postas y hospitales. Un porcentaje de establecimientos y uno de pacientes pueden ser muy distintos, porque unos pocos atienden a mucha gente."
formula: |
  $$P_{\text{pacientes}}=\sum_k\n{1}{s_k}\,\n{2}{p_k}$$
  1 abajo | parte de los pacientes que va a ese tipo
  2 arriba | establecimientos de ese tipo que lo tienen
  lee | lo que tiene cada tipo de establecimiento, por la parte de la gente que atiende.
figura: establecimientos-salud
confunde:
  - [encuesta-empresas, "**\"Solo el 36 % de los establecimientos tiene laboratorio, así que el 64 % de la gente no accede.\"** Es falso. Los que lo tienen suelen ser los que más gente atienden. En empresas pasa lo mismo con el tamaño; aquí además se observa la atención y se habla con el paciente."]
---
## La idea
La visita junta varias partes, y cada una contesta algo distinto:

| Parte | Qué muestra |
|:--|:--|
| Inventario | Si hay medicinas, equipos y agua ese día |
| Entrevista al personal | Capacitación, carga de trabajo |
| Observación de la consulta | Qué se hizo de verdad |
| Entrevista al paciente, al salir | Qué entendió y cómo lo trataron |

**Quién entra en la muestra.** Los hospitales son pocos y se toman casi todos. Las postas son muchas y se sortea una parte. Por eso cada establecimiento lleva un peso.

**Dos pesos, dos preguntas.** Con el peso del establecimiento se dice "el 36 % **de los establecimientos** tiene laboratorio". Si además se multiplica por los pacientes que atiende, se dice "el 62 % **de los pacientes** va a uno que lo tiene".

**Tener no es dar.** Una posta puede tener el tensiómetro en un cajón. Por eso se mira también si en la consulta se midió la presión.

## Un ejemplo resuelto
Son datos inventados. De cada 100 establecimientos, 10 son hospitales y atienden a la mitad de los pacientes.

| | Establecimientos | Pacientes | Tiene laboratorio |
|:--|--:|--:|--:|
| Hospitales | 10 % | 50 % | 95 % |
| Postas | 90 % | 50 % | 30 % |

:::anota
$$\n{1}{0.10\cdot0.95+0.90\cdot0.30}=36.5\,\%\qquad\n{2}{0.50\cdot0.95+0.50\cdot0.30}=62.5\,\%$$
1 abajo | de los establecimientos
2 arriba | de los pacientes
:::
**Las dos son correctas.** Para comprar equipos sirve la primera. Para saber qué recibe la gente, la segunda.

## Problemas
### Pacientes con atención completa
El 20 % de los establecimientos son hospitales y atienden al 60 % de los pacientes. Tienen todas las medicinas el 90 % de los hospitales y el 40 % de las postas. ¿Qué porcentaje de los pacientes va a uno que las tiene?
:::respuesta 70 %
Correcto.
:::
:::si 50
Ese es el porcentaje de establecimientos. Pesaste por cuántos son, y no por cuánta gente atienden.
:::
:::si 65
Es el promedio simple de 90 y 40.
:::
:::pista
Los hospitales pesan 0.60.
:::
:::solución
$$0.60\cdot0.90+0.40\cdot0.40=0.54+0.16=70\,\%$$
:::
### Consulta con observadora
Con una observadora presente, el médico lava sus manos en el 85 % de las consultas. ¿Qué se puede decir?
:::opciones
- Que es probable que sea menos cuando nadie mira :: Correcto. La gente cuida más lo que hace cuando la observan. Sirve como un máximo.
- Que el 85 % de las consultas tiene lavado de manos :: Es lo que pasó con la observadora adentro.
- Que no sirve para nada :: Muestra qué saben hacer. Y si ni observados lo hacen, el problema es claro.
:::
:::pista
¿Qué harías tú con alguien anotando al lado?
:::
:::solución
La primera. Ayuda no contar las primeras consultas y comparar con otra fuente, como el gasto de jabón.
:::

## Cuándo no vale
- **El día de la visita no es todos los días.** Si se avisa antes, aparecen las medicinas. Si es un lunes, hay más gente.
- **Quien no llega a la posta no está.** Esta encuesta no mide el acceso de la población. Para eso se va a las casas.
- **A la salida de la consulta casi todos dicen estar contentos.** Agradecen, o temen que se sepa. Se pregunta por hechos: cuánto esperó, si le explicaron cómo tomar la medicina.
- **Con pocos pacientes al día** en una posta chica, no hay a quién observar. Los resultados de pacientes salen de los lugares con más movimiento, y los pesos lo corrigen solo en parte.
- **La lista de establecimientos** suele traer cerrados y omitir privados.

## En R
```r
p <- c(hospital = .95, posta = .30)
c(establecimientos = sum(c(.10, .90) * p), pacientes = sum(c(.50, .50) * p))   # 0.365 0.625
# Con la base: svydesign(~establecimiento, strata = ~tipo + region, weights = ~peso_paciente)
```

## Para el informe
:::anota
"El {1:36.5 % de los establecimientos tiene laboratorio}. {2:El 62.5 % de los pacientes se atiende en uno que lo tiene}, porque los hospitales concentran la mitad de las consultas."
1 arriba | de establecimientos
2 abajo | de pacientes, dicho aparte
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6925968" target="_blank" rel="noreferrer">Pesos en la encuesta de establecimientos de Tanzania</a>, abierto y en inglés. Cómo se arma el peso del establecimiento, del personal y del paciente, y qué pasa sin ellos.
- <a href="https://dhsprogram.com/pubs/pdf/DHSM22/DHSM22.pdf" target="_blank" rel="noreferrer">Programa DHS, cuestionarios revisados</a>, abierto y en inglés. Qué se mide en cada parte de la visita.
