---
en: multi-tier framework, energy access
simbolos: []
alias: [acceso a la electricidad, pobreza energética, marco multinivel, multi-tier framework, cortes de luz, energía en el hogar]
preguntas: ["¿Tener conexión es tener electricidad?", "¿Cómo se mide la calidad de un servicio básico?"]
respuesta: "No basta preguntar si hay electricidad. Se mira cuántas horas llega, para qué alcanza y si se puede pagar. El hogar recibe el nivel de su peor aspecto."
formula: |
  $$\n{1}{N}=\min(\n{2}{n_1,\,n_2,\,\dots})$$
  1 abajo | nivel del hogar, de 0 a 5
  2 arriba | nivel en cada aspecto
  lee | el nivel del hogar es el más bajo de sus aspectos.
figura: niveles-electricidad
confunde:
  - [agua-saneamiento, "**\"El 95 % tiene conexión, así que el 95 % tiene luz.\"** Es falso si llega cuatro horas. En agua también se sube por una escalera de niveles. Aquí el peldaño lo fija el peor de varios aspectos."]
---
## La idea
Dos casas contestan que sí tienen electricidad. En una llega todo el día. En la otra llega de noche, tres horas, y no alcanza para una refrigeradora. Una pregunta de sí o no las cuenta igual.

**El marco del Banco Mundial da a cada hogar un nivel de 0 a 5.** Mira varios aspectos por separado:

| Nivel | Horas al día | Horas de noche | Alcanza para |
|--:|--:|--:|:--|
| 1 | 4 | 1 | Una luz y cargar el celular |
| 2 | 4 | 2 | Un televisor o un ventilador |
| 3 | 8 | 3 | Una refrigeradora |
| 4 | 16 | 4 | Una lavadora |
| 5 | 23 | 4 | Un aire acondicionado |

A eso se suman los cortes, el voltaje, si es legal, si es segura y si se puede pagar. **Desde el nivel 3, el costo tiene que estar al alcance del hogar.**

**Manda el peor.** Con 23 horas y sin poder pagar una refrigeradora encendida, el hogar no pasa del nivel 2.

**Un caso.** En Camboya, el 71.5 % de los hogares estaba conectado a la red. Al nivel 3 o más llegaba el 65.6 %, contando también a quienes tenían paneles o baterías. Entre los conectados, el 69.3 % sufría cortes frecuentes.

## Un ejemplo resuelto
Son datos inventados. Un hogar tiene luz 18 horas al día y dos de noche, con capacidad para una lavadora, y puede pagarla.
:::anota
$$\min(\n{1}{4},\;\n{2}{2},\;4,\;5)=2$$
1 abajo | horas al día
2 arriba | horas de noche
:::
**El hogar está en el nivel 2, por las noches.** Darle más potencia no lo mueve. Dos horas más de noche lo llevan al 4.

Por eso, junto al nivel se informa **qué aspecto frena a cada hogar**. Ahí está la decisión.

## Problemas
### Nivel de un hogar
Un hogar tiene electricidad 10 horas al día (nivel 3), 2 de noche (nivel 2), con mucha capacidad (nivel 5). ¿Qué nivel le toca?
:::respuesta 2
Correcto. Lo frena la noche.
:::
:::si 3.3
Promediaste. Manda el más bajo.
:::
:::si 5
Ese es el mejor aspecto.
:::
:::pista
El menor de los tres.
:::
:::solución
$$\min(3,2,5)=2$$
:::
### Hogares en el nivel 3 o más
Los niveles de 0 a 5 tienen el 12, 8, 20, 35, 15 y 10 % de los hogares. ¿Qué porcentaje está en el nivel 3 o más?
:::respuesta 60
Correcto.
:::
:::si 35
Ese es solo el nivel 3.
:::
:::si 88
Contaste a todos los que tienen algo.
:::
:::pista
Los tres últimos.
:::
:::solución
$$35+15+10=60\,\%$$
:::
### Mejora de la red
Una empresa duplicó la potencia en un distrito. El porcentaje en el nivel 3 o más no cambió. ¿Qué pudo pasar?
:::opciones
- A esos hogares los frenaba otro aspecto :: Correcto. Si lo que falta son horas de noche o dinero, más potencia no sube el nivel.
- La mejora no se hizo :: Puede haberse hecho y no notarse aquí.
- El indicador está mal :: Hace lo que promete: mira el peor aspecto.
:::
:::pista
¿Qué aspecto era el más bajo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se promedian los niveles.** "Nivel 2.6" no describe a ningún hogar. Se da el porcentaje de cada uno.
- **La gente no sabe las horas.** Se pregunta por anoche y por una semana normal, o se instala un medidor en una parte de la muestra.
- **Falta un aspecto.** Si no se preguntó por el costo, el nivel sale más alto. Se dice cuáles se midieron.
- **Se mira solo la electricidad.** Una casa con buena luz puede cocinar con leña. La cocina tiene su propia escala.

## En R
```r
hogar <- data.frame(horas = c(18, 10, 24), noche = c(2, 2, 4), capacidad = c(4, 5, 5), pago = c(5, 5, 2))
nivel <- data.frame(horas = c(0, 2, 3, 4, 5)[findInterval(hogar$horas, c(4, 8, 16, 23)) + 1],
                    noche = c(0, 1, 2, 3, 5)[pmin(hogar$noche, 4) + 1], hogar[3:4])
cbind(nivel, total = do.call(pmin, nivel), freno = names(nivel)[apply(nivel, 1, which.min)])
sum(c(35, 15, 10))        # 60
```

## Para el informe
:::anota
"El {1:95 % de los hogares tiene conexión}, y {2:el 60 % llega al nivel 3 o más}. {3:A cuatro de cada diez los frenan las horas de noche}."
1 arriba | el dato de siempre
2 abajo | lo que se puede hacer con ella
3 abajo | dónde invertir
:::

## Dónde leerlo
- <a href="https://openknowledge.worldbank.org/server/api/core/bitstreams/26ea1961-5ddf-53a2-a0bd-d43b2ad7e15b/content" target="_blank" rel="noreferrer">Marco de varios niveles, Banco Mundial</a>, abierto y en inglés. Los aspectos y la regla del más bajo.
- <a href="https://mtfenergyaccess.esmap.org/data/files/download-documents/mtf-energy-access-country-diagnostic-report_cambodia_6.2018.pdf" target="_blank" rel="noreferrer">Informe de Camboya (2018)</a>, abierto y en inglés. La tabla de horas y los resultados.
