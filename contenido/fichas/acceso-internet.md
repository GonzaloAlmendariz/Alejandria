---
en: households with internet access, individuals using the internet
simbolos: []
alias: [brecha digital, hogares con internet, uso de internet, acceso a internet, digital divide, internet access]
preguntas: ["¿Cuánta gente tiene internet?", "¿Es lo mismo tener internet en casa que usarlo?"]
respuesta: "Son dos datos: la parte de los hogares con internet en casa y la parte de las personas que lo usó en los últimos tres meses, desde cualquier lugar."
formula: |
  $$p=\frac{\sum \n{1}{m_h}\,\n{2}{a_h}}{\sum m_h}$$
  1 arriba | personas del hogar
  2 abajo | 1 si hay internet en casa, 0 si no
  lee | la parte de la gente que vive con internet suma a las personas de los hogares que lo tienen, entre todas.
figura: acceso-internet
confunde:
  - [tamano-hogar, "**\"El 60 % de los hogares tiene internet, así que el 60 % de la gente vive con internet.\"** Es falso si los hogares grandes tienen menos. La otra ficha reparte un ingreso entre los miembros. Aquí cada hogar cuenta por su gente."]
---
## La idea
"El 60 % tiene internet" puede querer decir cuatro cosas:

| Pregunta | Se divide entre |
|:--|:--|
| ¿Hay internet en este hogar? | Hogares |
| ¿Cuánta gente vive en un hogar con internet? | Personas |
| ¿Usó internet en los últimos tres meses, desde cualquier lugar? | Personas |
| ¿Sabe hacer cosas con él? | Personas |

**Tener no es usar.** Un abuelo puede vivir con internet y no tocarlo. Una estudiante sin internet en casa puede usarlo todos los días en el colegio.

**Las definiciones internacionales.** La Unión Internacional de Telecomunicaciones cuenta como acceso el fijo y el del celular, si se usa en casa. Para el uso toma los últimos tres meses y cualquier lugar. Para las habilidades pregunta por cosas hechas: adjuntar un archivo, usar una fórmula en una hoja de cálculo, cambiar una contraseña.

**A quién se pregunta.** Si hay internet en casa lo sabe cualquiera. El uso y las habilidades se preguntan a cada persona, o a una [[persona-hogar|sorteada en el hogar]]. Nadie sabe bien qué hace otro con su celular.

## Un ejemplo resuelto
Son datos inventados. De 100 hogares, 60 tienen internet y viven en ellos 3 personas en promedio. En los otros 40 viven 5.
:::anota
$$\frac{60\cdot3}{60\cdot3+\n{1}{40\cdot5}}=\frac{180}{380}=\n{2}{47\,\%}$$
1 abajo | menos hogares y más gente
2 arriba | menos que el 60 % de los hogares
:::
**La mayoría de los hogares tiene internet y la mayoría de la gente vive sin él.** Los dos datos son ciertos. Para decidir dónde poner una cabina pública, sirve el segundo.

Al preguntar persona por persona, 250 de las 380 lo usaron en los últimos tres meses: 66 %.

## Problemas
### Personas que viven con internet
De 100 hogares, 70 tienen internet y son de 2 personas. Los otros 30 son de 5. ¿Qué porcentaje de la gente vive con internet? Redondea al entero.
:::respuesta 48 0.5
Correcto.
:::
:::si 70
Ese es el porcentaje de hogares.
:::
:::si 52
Esos son los que viven sin internet.
:::
:::pista
Son 140 y 150 personas.
:::
:::solución
$$\frac{140}{140+150}=48\,\%$$
:::
### Uso desde cualquier lugar
De 1200 personas, 900 usaron internet en los últimos tres meses, y 540 de ellas en su casa. ¿Qué porcentaje cuenta como usuario?
:::respuesta 75
Correcto.
:::
:::si 45
Contaste solo a quienes lo usan en casa. Vale cualquier lugar.
:::
:::si 60
Esa es la parte de los usuarios que lo usa en casa.
:::
:::pista
900 de 1200.
:::
:::solución
$$\frac{900}{1200}=75\,\%$$
:::
### Clases por internet
Una escuela pasará a clases por internet y sabe que el 90 % de sus familias tiene conexión. ¿Qué más necesita saber?
:::opciones
- Cuántos aparatos hay y si cada hijo puede usarlos a esa hora :: Correcto. Un celular con datos, compartido por tres hermanos, cuenta como conexión.
- Nada, el 90 % es suficiente :: Mide si hay una señal en casa, y no si alcanza para estudiar.
- Qué empresa da el servicio :: Puede ayudar, y no dice quién se queda fuera.
:::
:::pista
¿Qué cabe dentro de "tiene conexión"?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La encuesta es por internet.** Todos los que contestan lo usan. Vale lo mismo que en [[encuesta-internet|encuestas por internet]].
- **Se compara con conexiones vendidas.** Una empresa cuenta líneas. Una persona puede tener tres, y una familia compartir una.
- **Se usa la aplicación sin saber que es internet.** Hay quien usa WhatsApp todos los días y contesta que no usa internet. Se pregunta por las aplicaciones.
- **El período cambia.** Con "alguna vez" y con "el último mes" salen números que no se comparan.

## En R
```r
hogar <- data.frame(si = rep(1:0, c(60, 40)), personas = rep(c(3, 5), c(60, 40)))
c(hogares = mean(hogar$si), personas = weighted.mean(hogar$si, hogar$personas))   # 0.600 0.474
round(c(140 / 290, 900 / 1200, 250 / 380), 2)                                      # 0.48 0.75 0.66
```

## Para el informe
:::anota
"Tiene internet en casa el {1:60 % de los hogares}, donde vive {2:el 47 % de la gente}. {3:Lo usó en los últimos tres meses el 66 % de las personas}, desde cualquier lugar."
1 arriba | hogares
2 abajo | las mismas casas, contadas por su gente
3 abajo | uso, con su período
:::

## Dónde leerlo
- <a href="https://itu.int/en/ITU-D/Statistics/Documents/events/vietnam2019/Presentations/8.%20ICT%20Household%20indicators.pdf" target="_blank" rel="noreferrer">Indicadores de hogares, Unión Internacional de Telecomunicaciones</a>, abierto y en inglés. Las definiciones de acceso, uso y habilidades.
- <a href="https://www.itu.int/dms_pub/itu-d/opb/ind/D-IND-ITCMEAS-2020-PDF-E.pdf" target="_blank" rel="noreferrer">Manual de 2020</a>, abierto y en inglés. Se leyó la primera parte: la diferencia entre acceso y uso.
