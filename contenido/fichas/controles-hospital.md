---
en: Berkson's bias
simbolos: []
alias: [sesgo de Berkson, paradoja de Berkson, Berkson, sesgo de admisión, admission rate bias, controles hospitalarios, pacientes de un hospital, quienes llegan al servicio]
preguntas: ["¿Puedo comparar pacientes con otros pacientes del mismo hospital?", "Entre nuestros usuarios, dos problemas van juntos. ¿Van juntos en la población?"]
respuesta: "Quien llega a un hospital llega por algo. Entre pacientes, dos cosas sin relación pueden parecer unidas u opuestas, solo por cómo se llega ahí."
confunde:
  - [malos, "Es el mismo mecanismo: comparar dentro de un grupo al que se entra por las dos cosas que se estudian. Allí se entra por una regresión; aquí, por la puerta del hospital."]
  - [sesgo-seleccion, "Allí las personas eligen el programa. Aquí el problema es quién aparece en la base."]
---
## La idea
Dos enfermedades no tienen ninguna relación en la población. Cada una puede llevar a una persona al hospital. Dentro del hospital, la relación cambia.

La razón: quien está internado y no tiene la primera enfermedad está ahí por otra cosa, y esa otra cosa puede ser la segunda. La puerta crea el vínculo.

**Una regla para calcularlo.** La razón de momios que se ve en el hospital es la real multiplicada por un factor. El factor usa la probabilidad de internarse de cada grupo:
:::anota
$$\text{OR en el hospital}=\text{OR real}\times\frac{\n{1}{s_{11}\,s_{00}}}{\n{2}{s_{10}\,s_{01}}}$$
1 arriba | con las dos cosas, y con ninguna
2 abajo | con una sola
:::

Si el factor es 1, no hay sesgo. Puede salir mayor o menor que 1.

**Pasó en la realidad.** Un estudio de 1979 miró enfermedades respiratorias y del aparato locomotor. Entre pacientes de hospital, la razón de momios era 4.06. En la población general, 1.06.

**También pasa fuera de los hospitales:** los usuarios de una ventanilla de quejas, los clientes de una consultora, quienes responden una encuesta voluntaria.

## Un ejemplo resuelto
Datos inventados: 10 000 personas. El 10 % tiene asma, el 10 % tiene gastritis y no hay relación entre las dos.

| | Población | Se interna | En el hospital |
|:--|--:|--:|--:|
| Asma y gastritis | 100 | 28 % | 28 |
| Solo asma | 900 | 10 % | 90 |
| Solo gastritis | 900 | 20 % | 180 |
| Ninguna | 8100 | 1 % | 81 |

En la población, la razón de momios es $100\cdot8100/(900\cdot900)=1$. En el hospital:
:::anota
$$\frac{28\cdot81}{90\cdot180}=\n{1}{0.14}$$
1 arriba | parece que una protege de la otra
:::

El factor da lo mismo: $0.28\cdot0.01/(0.10\cdot0.20)=0.14$. Nadie midió mal nada. La muestra está mal elegida para esa pregunta.

## Problemas
### Factor de la puerta
Dos problemas no tienen relación en la población. Llega a un servicio el 30 % de quienes tienen los dos, el 10 % de quienes tienen solo el primero, el 5 % de quienes tienen solo el segundo y el 5 % de los demás. ¿Qué razón de momios se verá en el servicio?
:::respuesta 3 0.01
Correcto.
:::
:::si 6
Eso compara a quienes tienen los dos con quienes no tienen ninguno. Faltan los que tienen uno solo.
:::
:::pista
Ambos por ninguno, entre los dos de uno solo.
:::
:::solución
$0.30\cdot0.05/(0.10\cdot0.05)=3$. La razón real es 1 y aparece un 3.
:::
### Controles del barrio
De 200 casos de una enfermedad del pulmón, 120 fuman. De 200 pacientes de cardiología fuman 100. De 200 vecinos sorteados fuman 60. ¿Cuál es la razón de momios con los vecinos como control?
:::respuesta 3.5 0.01
Correcto. Con los pacientes de cardiología saldría 1.5.
:::
:::si 1.5
Esa es la de los pacientes de cardiología. Fuman más que la población, porque fumar también daña el corazón.
:::
:::si 2
Eso divide los porcentajes que fuman, no los momios.
:::
:::pista
$(120/80)/(60/140)$.
:::
:::solución
$1.5/0.4286=3.5$. Un control que está en el hospital por algo relacionado con la exposición esconde parte del efecto.
:::
### Usuarios de un programa
Entre quienes piden ayuda en una oficina, los hogares con deudas tienen menos problemas de salud que los hogares sin deudas. ¿Qué se puede decir?
:::opciones
- Que entre quienes piden ayuda es así. En la población puede no haber relación :: Correcto. Quien no tiene deudas y llega, llega por otra razón, muchas veces la salud.
- Que tener deudas protege la salud :: Es la lectura que fabrica la puerta de la oficina.
- Que la oficina atiende mal a los hogares con deudas :: Los datos dicen quién llega, no cómo se le atiende.
:::
:::pista
¿Por qué fue a la oficina cada uno?
:::
:::solución
Para hablar de la población hace falta una muestra de hogares, no de usuarios.
:::

## Cuándo no vale
- **Si la pregunta es sobre los usuarios,** la muestra de usuarios es la correcta. El problema aparece al hablar de todos.
- **Si la puerta depende de una sola de las dos cosas,** el factor es 1 y la razón de momios se conserva.
- **Controles de hospital a veces se usan igual,** porque son fáciles de ubicar y recuerdan como los casos. Se eligen de varios servicios y se descartan los que tienen relación con la exposición.

## En R
```r
s <- c(ambos = .28, asma = .10, gastritis = .20, ninguna = .01)
unname(s["ambos"] * s["ninguna"] / (s["asma"] * s["gastritis"]))      # 0.14
hosp <- c(100, 900, 900, 8100) * s                                    # 28, 90, 180, 81
```

## Para el informe
"Los datos son de personas atendidas. Las relaciones entre problemas que se ven aquí pueden deberse a quién acude al servicio, y no se extienden a toda la población."

## Dónde leerlo
El <a href="https://catalogofbias.org/biases/admission-rate-bias/" target="_blank" rel="noreferrer">Catálogo de sesgos</a>, de la Universidad de Oxford, reúne la explicación y varios casos reales, entre ellos el de 1979. En inglés.
