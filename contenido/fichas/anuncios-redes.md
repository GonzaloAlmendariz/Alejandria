---
en: survey recruitment through social media advertisements, quota targeting
simbolos: []
alias: [reclutamiento por Facebook, anuncios pagados para encuestas, cuotas en anuncios, Facebook ads survey]
preguntas: ["¿Puedo conseguir encuestados con anuncios en Facebook?", "¿Cuánto cuesta una respuesta por anuncios?"]
respuesta: "Es pagar anuncios en redes para que la gente conteste. Resulta barato y llega lejos, pero entra quien usa la red y quiere, y al ajustar se pierde precisión."
formula: |
  $$\n{1}{n_{ef}}=\frac{\left(\sum w\right)^2}{\sum\n{2}{w^2}}$$
  1 arriba | respuestas que valen después de ajustar
  2 abajo | peso de cada persona, al cuadrado
  lee | las respuestas que valen son la suma de los pesos al cuadrado, entre la suma de los pesos al cuadrado cada uno.
figura: anuncios-redes
confunde:
  - [cuotas, "**\"Cumplí las cuotas de edad y sexo, ya representa al país.\"** Es falso: dentro de cada cuota siguen entrando los de más estudios y los de ciudad. En la otra ficha las llena un encuestador. Aquí las llena el sistema de anuncios."]
---
## La idea
Un anuncio dice "Cuéntanos sobre tu trabajo, 5 minutos". Quien toca llega al cuestionario. La plataforma permite elegir a quién se muestra: edad, sexo, región. **Se abre un anuncio por grupo, y se apaga cuando el grupo se llena.**

**Lo probó un estudio en tres países,** con miles de respuestas en cada uno:

| | México | Kenia | Indonesia |
|:--|--:|--:|--:|
| Respuestas | 5168 | 1528 | 3277 |
| Dólares por respuesta, sin premio | 0.16 | 0.85 | 0.91 |

En Indonesia, un panel comercial cobraba 5.75.

**Lo que salió torcido:**

- Contestó gente con más estudios que el promedio, en los tres.
- En Kenia faltó sobre todo gente del campo.
- En Indonesia, 67 de 272 grupos quedaron sin llenar, la mayoría de mayores de 50 años.
- La plataforma se equivoca. Se comparó la edad que suponía con la que decía la persona. En México coincidió 87 %, y en Kenia 44 %.
- **Los pesos lo mejoraron, sin arreglarlo del todo.**

**La plataforma busca clics baratos.** Si dentro de un grupo contestan más los de ciudad, el anuncio se les muestra más a ellos. Por eso se separa por todo lo que importe.

## Un ejemplo resuelto
Son datos inventados. La mitad de la población es joven. Se gastan 1200 soles:

| | Gasto | Respuestas | Costo de cada una | Peso |
|:--|--:|--:|--:|--:|
| Jóvenes | 400 | 400 | 1.00 | 0.625 |
| Mayores | 800 | 100 | 8.00 | 2.5 |

El peso es lo que debía haber, 250 en cada grupo, entre lo que hay.
:::anota
$$\frac{\n{1}{500^2}}{\n{2}{400\cdot0.625^2+100\cdot2.5^2}}=320$$
1 arriba | la suma de los pesos es 500
2 abajo | cada peso al cuadrado
:::
**Las 500 respuestas valen por 320.** Cada una cuesta 2.40 soles, y cada una que vale, 3.75.

**Ese 320 supone que el resto está bien.** Los pesos corrigen la edad. No corrigen que solo haya entrado gente con la aplicación y con ganas de opinar.

## Problemas
### Costo por respuesta
Un anuncio de 900 soles se mostró 150 000 veces. El 2 % tocó y, de esos, el 15 % terminó la encuesta. ¿Cuántos soles costó cada respuesta?
:::respuesta 2
Correcto. Son 450 respuestas.
:::
:::si 0.3
Dividiste entre los 3000 que tocaron. No todos terminaron.
:::
:::si 0.04
Dividiste entre el 15 % de las veces que se mostró. Falta el paso de tocar.
:::
:::pista
$150\,000\cdot0.02\cdot0.15=450$.
:::
:::solución
$$\frac{900}{450}=2$$
:::
### Respuestas que valen
Hay 300 mujeres y 100 hombres, y en la población son mitad y mitad. Los pesos son 0.6667 y 2. ¿Por cuántas respuestas valen las 400?
:::respuesta 300 1
Correcto.
:::
:::si 400
Esas son las que hay, sin contar que los pesos son desiguales.
:::
:::si 200
Contaste el doble del grupo más chico. El grupo grande también aporta.
:::
:::pista
$400^2/(300\cdot0.6667^2+100\cdot2^2)$.
:::
:::solución
$$\frac{160\,000}{133.3+400}=300$$
:::
### Cuota que no se llena
Las personas mayores de zonas rurales casi no tocan el anuncio y el plazo se acaba. ¿Qué conviene?
:::opciones
- Completar ese grupo por teléfono o en persona :: Correcto. Quizá no están en la red, y más dinero en anuncios no los trae.
- Dar un peso muy alto a los pocos que hay :: Diez personas hablarían por cientos, y son las diez que sí usan la red.
- Reemplazarlos con mayores de la ciudad :: Tienen la misma edad y otra vida.
:::
:::pista
¿Están donde se los busca?
:::
:::solución
La primera. Se anota cuántas llegaron por cada vía, porque el medio también cambia algunas respuestas.
:::

## Cuándo no vale
- **Se necesita un porcentaje del país.** Quien no usa esa red no puede salir. Para un dato oficial hace falta un sorteo.
- **Temas donde usar la red importa,** como confianza en noticias o uso de internet.
- **El anuncio cuenta el tema.** "Encuesta sobre el maltrato en hospitales" trae a los que fueron maltratados.
- **Datos delicados.** La plataforma sabe quién tocó el anuncio. Para salud, política o religión se consulta antes con quien lleva la protección de datos.

## En R
```r
n <- c(400, 100); w <- rep(250 / n, n)
sum(w)^2 / sum(w^2)                                            # 320
1200 / c(500, 320)                                             # 2.40 y 3.75
900 / (150000 * 0.02 * 0.15)                                   # 2
```

## Para el informe
:::anota
"{1:Contestaron 1840 personas que vieron un anuncio en redes}. {2:No es una muestra sorteada y no se da margen de error}. {3:Se ajustó por sexo, edad, región y educación}."
1 arriba | cómo entraron
2 abajo | lo que no se puede decir
3 abajo | lo que se corrigió
:::

## Dónde leerlo
- <a href="https://www.cambridge.org/core/product/C1DE0539EB2CC5C395C18F4B9DB5613B" target="_blank" rel="noreferrer">Rosenzweig y otros, encuestas con anuncios de Facebook en México, Kenia e Indonesia, 2025</a>, abierto, en inglés. Costos, cuotas, aciertos de la plataforma y comparación con otras encuestas.
