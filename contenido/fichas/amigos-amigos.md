---
en: friendship paradox
simbolos: ["d_i", "d̄"]
alias: [paradoja de la amistad, friendship paradox, mis amigos tienen más amigos, contactos de mis contactos, vacunar a un conocido]
preguntas: ["¿Por qué mis contactos tienen más contactos que yo?", "¿Cómo encuentro a la gente más conectada sin conocer la red?"]
respuesta: "Quien tiene muchos contactos aparece en muchas listas. Por eso el contacto promedio está más conectado que la persona promedio, salvo que todas tengan igual número."
formula: |
  $$\n{1}{1.6}+\frac{\n{2}{1.44}}{1.6}=\n{3}{2.5}$$
  1 arriba | contactos de la persona promedio
  2 arriba | varianza del número de contactos
  3 arriba | contactos del contacto promedio
  lee | uno punto seis, más uno punto cuarenta y cuatro entre uno punto seis, da dos punto cinco.
figura: amigos-amigos
calculadora: amigos-amigos
apuesta:
  p: "Se pregunta a cada alumno cuántos amigos tiene, y cuántos tiene cada uno de sus amigos. ¿Qué promedio sale mayor?"
  o: ["El de los amigos", "Son iguales", "El de los alumnos"]
  x: "El alumno con 20 amigos aparece en 20 listas, y el que tiene uno, en una sola."
confunde:
  - [varias-aulas, "Ahí se corrige que alguien aparezca varias veces en la lista. Aquí se ve qué pasa si nadie lo corrige."]
  - [referidos, "**\"Entonces referir a conocidos da una muestra mejor.\"** Da una muestra con demasiada gente conectada, que hay que ponderar."]
---
## Notación
Una coordinadora trata con cuatro técnicos, que no se tratan entre ellos. Son cinco personas y cuatro vínculos.

| Persona | Contactos | Lo que tienen sus contactos |
|:--|--:|:--|
| Coordinadora | 4 | 1, 1, 1, 1 |
| Técnico 1 | 1 | 4 |
| Técnico 2 | 1 | 4 |
| Técnico 3 | 1 | 4 |
| Técnico 4 | 1 | 4 |

- $d_i$ | **Cuántos contactos** tiene la persona $i$. | $4,\;1,\;1,\;1,\;1$
- $\bar d$ | **El promedio de contactos** de las personas. | $8/5=1.6$
- $n$ | **Cuántas personas** hay. | $5$

### Símbolos de fichas anteriores
- $\sigma^2$ | **La varianza de los contactos:** el promedio de $(d_i-\bar d)^2$. | $1.44$
- $\sum$ | **Una suma** sobre todas las personas. |

## Definición y supuestos
**Contacto promedio:** se juntan las listas de contactos de todos, una debajo de otra, y se promedia cuántos contactos tiene cada nombre que aparece. En el ejemplo son 8 nombres: cuatro veces la coordinadora y una vez cada técnico.

Se supone que:
1. El vínculo es de los dos: si $i$ es contacto de $j$, $j$ lo es de $i$.
1. Hay al menos un vínculo.

No se supone nada sobre la forma de la red.

## Teorema
### a. El promedio de las listas
$$\frac{\sum d_i^2}{\sum d_i}$$
### b. En qué se diferencia
:::anota
$$\frac{\sum d_i^2}{\sum d_i}=\n{1}{\bar d}+\n{2}{\frac{\sigma^2}{\bar d}}$$
1 abajo | la persona promedio
2 arriba | crece si los contactos están mal repartidos
:::
### c. Nunca es menor
El contacto promedio tiene al menos tantos contactos como la persona promedio. Empatan solo si todos tienen el mismo número.

## Demostración
**El plan.** Se cuenta cuántas veces aparece cada persona en las listas. Después se escribe la suma de cuadrados con la varianza.

### 1. Contar apariciones
La persona $i$ está en la lista de cada uno de sus contactos: aparece $d_i$ veces. Cada vez aporta el número $d_i$. En total aporta $d_i\cdot d_i=d_i^2$. La cantidad de nombres en todas las listas es $\sum d_i$. El promedio es una cantidad entre la otra. **Queda probado (a).**
:::casas
La coordinadora aparece 4 veces con un 4, que suman 16. Los técnicos aparecen una vez con un 1 y suman 4. $20/8=2.5$.
:::
### 2. Usar la varianza
La varianza es el promedio de los cuadrados menos el cuadrado del promedio. Por eso $\sum d_i^2=n(\sigma^2+\bar d^2)$. También $\sum d_i=n\bar d$. Se divide:
$$\frac{n(\sigma^2+\bar d^2)}{n\bar d}=\frac{\sigma^2}{\bar d}+\bar d$$
**Queda probado (b).**
:::usa varianzas
La varianza se puede calcular con los cuadrados.
:::
:::casas
$20/5=4$ es el promedio de los cuadrados. $4-1.6^2=1.44$. $1.6+1.44/1.6=2.5$.
:::
### 3. El signo
$\sigma^2$ no es negativa y $\bar d$ es mayor que cero. El término que se suma no puede ser negativo, y es cero solo si $\sigma^2=0$: todos con los mismos contactos. **Queda probado (c).**
:::cuenta Un grupo parejo
Cuatro amigos sentados en círculo, cada uno con dos contactos. El promedio de las listas es $16/8=2$, igual que el de las personas.
:::

## Un ejemplo resuelto
Un programa de salud puede capacitar a 50 personas de un distrito para que avisen de una campaña. No tiene la red del distrito. En una prueba anterior, el promedio fue de 6 contactos por persona, con desviación estándar de 6. Son datos inventados.

- **Elegir 50 personas al azar:** 6 contactos cada una, en promedio.
- **Pedir a cada una los nombres de sus contactos, y elegir entre todos los nombres:**

:::anota
$$6+\frac{\n{1}{6^2}}{6}=12$$
1 arriba | la varianza es la desviación al cuadrado
:::

**El doble, sin haber dibujado la red.** Solo hizo falta una pregunta más. La idea se usa para decidir a quién vacunar primero cuando no hay dosis para todos.

## Problemas
### Promedio de las listas
Cuatro personas tienen 1, 2, 2 y 5 contactos en una red más grande. Si cada una aparece tantas veces como contactos tiene, ¿cuánto es el promedio de los contactos en las listas?
:::respuesta 3.4 0.05
Correcto.
:::
:::si 2.5
Ese es el promedio de las personas. Quien tiene 5 aparece cinco veces.
:::
:::si 8.5
Dividiste entre las 4 personas. Se divide entre los nombres de las listas, que son 10.
:::
:::pista
$(1+4+4+25)$ entre $(1+2+2+5)$.
:::
:::solución
$34/10=3.4$.
:::
### Con la varianza
En una empresa, el promedio es de 8 contactos y la varianza, 24. ¿Cuántos tiene el contacto promedio?
:::respuesta 11 0.05
Correcto.
:::
:::si 32
Sumaste la varianza entera. Falta dividirla entre 8.
:::
:::si 3
Eso es lo que se agrega. Falta sumarlo a 8.
:::
:::pista
Parte (b): $8+24/8$.
:::
:::solución
$8+3=11$.
:::
### La clase promedio
Una universidad dice que sus clases tienen 25 alumnos en promedio. Se pregunta a los alumnos por el tamaño de sus clases y sale 60. ¿Quién miente?
:::opciones
- Nadie: las clases grandes tienen más alumnos que respondan :: Correcto. Es la misma cuenta, con clases en lugar de personas.
- La universidad :: Su promedio puede ser exacto. Cuenta cada clase una vez.
- Los alumnos, que exageran :: Aunque todos respondan bien, sale más alto.
:::
:::pista
¿Cuántas veces aparece una clase de 200 en las respuestas?
:::
:::solución
La universidad promedia clases y la encuesta promedia alumnos. Una clase de 200 pesa igual que una de 5 para la universidad, y cuarenta veces más en las respuestas.
:::
### Todas las personas por igual
Ahora cada persona promedia los contactos de sus propios contactos, y luego se promedian esas cifras. Demuestra que tampoco sale menos que $\bar d$, si todas tienen al menos un contacto.
:::pista
Un vínculo entre $i$ y $j$ aporta $d_j/d_i$ a la cifra de $i$ y $d_i/d_j$ a la de $j$. ¿Cuánto suman como mínimo?
:::
:::solución
Un número positivo más su inverso suma al menos 2, porque $(a-b)^2\ge0$ da $a/b+b/a\ge2$. Cada vínculo aporta entonces 2 o más. Con $L$ vínculos, el total es al menos $2L$. Al dividir entre $n$ queda al menos $2L/n=\bar d$. En el ejemplo de la coordinadora sale $(1+4+4+4+4)/5=3.4$, que no es 2.5: son dos promedios distintos.
:::

## Cuándo no vale
- **No dice que cada persona tenga menos contactos que sus contactos.** La coordinadora tiene más. Habla de promedios.
- **Más contactos no significa que convenza mejor.** Para difundir hacen falta también confianza e interés.
- **Si cada persona da un solo nombre,** suele dar el más cercano, no uno al azar. El resultado cambia.
- **Para estimar un porcentaje,** esta ventaja es un sesgo. Se corrige con el peso $1/d_i$, como en [[referidos]].
- **Con duraciones pasa lo mismo:** [[inspeccion]].

## En R
```r
d <- c(4, 1, 1, 1, 1)
mean(d)                                              # 1.6
sum(d^2) / sum(d)                                    # 2.5
mean(d) + mean((d - mean(d))^2) / mean(d)            # 2.5
```

## Para el informe
"Se pidió a 50 personas elegidas al azar que nombraran a sus conocidos, y se invitó a 50 de esos nombres. Así se llega a gente con más contactos sin tener que encuestar a todo el distrito."

## Dónde leerlo
<a href="https://www.cs.umd.edu/~gasarch/Feld-FriendsFriends-1991.pdf" target="_blank" rel="noreferrer">Scott Feld</a> describió la paradoja en 1991, con las amistades de un colegio. En inglés.

## Explícalo sin mirar
1. Cuántas veces aparece cada persona en las listas.
1. Cuándo los dos promedios son iguales.
1. Para qué sirve si no se conoce la red.
:::modelo Para qué sirve si no se conoce la red.
Se eligen personas al azar y se les piden nombres. Entre esos nombres hay más gente conectada, porque quien trata con muchos aparece en muchas listas. Se llega a ella sin medir la red.
- Primero, personas al azar.
- Después, sus contactos.
- Los más conectados salen más veces.
falta | Decir que así se obtiene una muestra representativa.
:::
