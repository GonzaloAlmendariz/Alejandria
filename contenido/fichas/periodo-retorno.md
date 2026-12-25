---
en: return period, annual exceedance probability
simbolos: []
alias: [periodo de retorno, return period, inundación de cien años, tormenta de 50 años, recurrence interval, probabilidad anual de excedencia, riesgo de diseño]
preguntas: ["Hubo una inundación de cien años el año pasado. ¿Estamos seguros por un siglo?", "¿Qué probabilidad hay de que ocurra mientras dura el puente?"]
respuesta: "\"De cien años\" quiere decir 1 % de probabilidad cada año. En 30 años hay 26 % de ver al menos una, y puede haber dos seguidas."
formula: |
  $$1-\Bigl(1-\n{1}{\frac1{100}}\Bigr)^{\n{2}{30}}=26\,\%$$
  1 abajo | la probabilidad de un año
  2 arriba | los años que dura la obra
  lee | uno menos, uno menos un centésimo elevado a treinta, es veintiséis por ciento.
figura: periodo-retorno
calculadora: periodo-retorno
confunde:
  - [intentos, "Es la misma cuenta: cada año es un intento. Cien años es el promedio de espera, no un plazo."]
  - [maximos-anuales, "Esa ficha calcula qué tan alta es la crecida de cien años. Esta, qué tan probable es verla."]
---
## La idea
El **periodo de retorno** es uno entre la probabilidad de un año. Una lluvia de 50 años tiene 2 % de probabilidad cada año. Una de 100, 1 %.

El nombre engaña de dos maneras:
- **No es un calendario.** Que haya ocurrido el año pasado no la aleja. El año siguiente tiene otra vez 1 %.
- **No es rara en una vida.** Una obra dura décadas, y el riesgo se junta.

Que no ocurra en $n$ años pide que no ocurra en ninguno:
:::anota
$$P(\text{al menos una})=1-\n{1}{\Bigl(1-\frac1T\Bigr)}^{\n{2}{n}}$$
1 abajo | un año tranquilo
2 arriba | todos los años
:::

**Se estima con el registro.** Se ordenan los máximos de cada año, del mayor al menor. Con 24 años, el mayor tiene un periodo de $25/1=25$ años, el segundo $25/2=12.5$ y el quinto, 5. Decir algo de 100 años con 24 de datos es ir más allá de lo visto.

## Un ejemplo resuelto
Una posta se construirá cerca de un río y debe durar 30 años:

| Se diseña para la crecida de | Riesgo en un año | Riesgo en 30 años |
|--:|--:|--:|
| 10 años | 10 % | 96 % |
| 50 años | 2 % | 45 % |
| 100 años | 1 % | 26 % |
| 500 años | 0.2 % | 6 % |

:::anota
$$1-\n{1}{0.99}^{30}=1-\n{2}{0.74}=26\,\%$$
1 abajo | un año sin crecida
2 abajo | treinta años seguidos sin crecida
:::

**La pregunta útil es al revés:** ¿qué riesgo se acepta mientras dure la obra? Si es 10 % en 30 años, hay que diseñar para una crecida de unos 285 años.

## Problemas
### Un puente de 25 años
Un puente se diseña para una crecida de 50 años y se usará 25. ¿Qué probabilidad hay de que esa crecida ocurra al menos una vez?
:::respuesta 39.7 0.2 %
Correcto.
:::
:::si 50
Dividiste 25 entre 50. Eso cuenta dos veces los casos en que ocurre más de una.
:::
:::si 2
Ese es el riesgo de un solo año.
:::
:::pista
$1-0.98^{25}$.
:::
:::solución
$1-0.98^{25}=1-0.603=0.397$.
:::
### Riesgo aceptado
Se acepta un riesgo de 10 % en los 20 años que durará una obra. ¿Para qué periodo de retorno hay que diseñar?
:::respuesta 190.3 1 años
Correcto.
:::
:::si 200
Dividiste 20 entre 0.10. Es una buena aproximación, algo alta.
:::
:::si 20
Con ese periodo el riesgo en 20 años sería 64 %.
:::
:::pista
Cada año debe quedar tranquilo con probabilidad $0.90^{1/20}$.
:::
:::solución
$0.90^{1/20}=0.99475$. El riesgo anual es 0.00525 y el periodo, $1/0.00525=190$ años.
:::
### Dos crecidas seguidas
Un distrito tuvo dos crecidas "de cien años" en tres años. El alcalde pide despedir al hidrólogo. ¿Qué se responde?
:::opciones
- Que puede ser azar o puede haber cambiado la cuenca, y se revisa con los datos nuevos :: Correcto. En un distrito es raro. Entre cientos de distritos, alguno lo verá.
- Que es imposible, así que el cálculo estaba mal :: No es imposible. Cada año tiene su 1 %.
- Que ahora habrá dos siglos tranquilos :: Lo ocurrido no compra años seguros.
:::
:::pista
¿Cuántos distritos podrían haber tenido la misma mala suerte?
:::
:::solución
Con más asfalto y menos bosque, el agua baja más rápido y la crecida de cien años de antes ocurre más seguido. Por eso el cálculo se rehace cada cierto tiempo.
:::

## Cuándo no vale
- **Si el clima o la cuenca cambian,** la probabilidad de cada año ya no es la misma.
- **Si un año influye en el siguiente,** como con El Niño, los años malos vienen juntos.
- **La lluvia de cien años no siempre trae la crecida de cien años.** Depende de cuán mojado estaba el suelo y de dónde llovió.
- **Con pocos años de registro,** el periodo tiene un margen enorme. El servicio geológico de Estados Unidos pide al menos 10.

## En R
```r
periodo <- c(10, 50, 100, 500)
round(100 * (1 - (1 - 1 / periodo)^30))          # 96 45 26 6
round(1 / (1 - 0.90^(1 / c(20, 30))), 1)         # 190.3 y 285.2 anos
```

## Para el informe
"La obra se diseñó para una crecida con 1 % de probabilidad anual. En sus 30 años de uso, la probabilidad de que se supere al menos una vez es de 26 %."

## Dónde leerlo
El servicio geológico de Estados Unidos explica <a href="https://www.usgs.gov/water-science-school/science/100-year-flood" target="_blank" rel="noreferrer">qué quiere decir y qué no una crecida de cien años</a>. En inglés.
