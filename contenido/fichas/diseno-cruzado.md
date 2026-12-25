---
en: crossover trial, AB/BA design
simbolos: ["ρ", "λ_A", "λ_B", "τ", "π", "n_c", "n_p"]
alias: [diseño cruzado, ensayo cruzado, crossover, AB/BA, mismo sujeto dos tratamientos, lavado, washout, arrastre, carryover, efecto del periodo]
preguntas: ["¿Puede cada persona probar las dos versiones?", "¿Cómo hago un experimento con muy pocos participantes?", "¿Qué pasa si el efecto del primero sigue durante el segundo?"]
respuesta: "Cada participante recibe las dos versiones, en un orden sorteado. Se compara consigo mismo, y por eso hace falta mucha menos gente."
formula: |
  $$n_c=\n{1}{n_p}\cdot\frac{\n{2}{1-\rho}}{\n{3}{2}}$$
  1 arriba | gente con dos grupos separados
  2 arriba | lo que cambia una misma persona
  3 abajo | cada una da dos datos
  lee | la gente del diseño cruzado es la de dos grupos separados, por uno menos la correlación, entre dos.
figura: diseno-cruzado
apuesta:
  p: "Con dos grupos separados hacen falta 400 personas. Si cada una prueba las dos versiones y sus dos resultados tienen correlación de 0.6, ¿cuántas hacen falta?"
  o: ["80", "200", "160"]
  x: "Se gana dos veces: cada persona da dos datos, y se quita lo que la distingue de las demás."
confunde:
  - [pareadas, "**\"Es lo mismo que comparar a cada persona antes y después.\"** Es falso. En el antes y después todos van en el mismo orden, y lo que cambió con el tiempo se confunde con el efecto. Aquí la mitad va al revés, y eso lo separa."]
  - [por-fases, "Allí todos terminan con el programa y nadie vuelve atrás. Aquí cada participante pasa de una versión a la otra."]
---
## Notación
Unos centros de atención prueban dos formas de dar turnos: A, con cita por mensaje, y B, por orden de llegada. Cada centro usa las dos, un mes cada una. La mitad empieza con A y la otra mitad con B.
:::anota
$$\n{1}{d}=\n{2}{Y_1}-\n{3}{Y_2}$$
1 abajo | una resta por cada centro
2 arriba | lo medido en el primer mes
3 abajo | lo medido en el segundo
:::

- $\tau$ | **El efecto:** cuánto cambia el resultado con A en lugar de B. | tau
- $\pi$ | **El efecto del periodo:** cuánto cambia el segundo mes por sí solo. No es el 3.14. | pi
- $\lambda_A$ | **El arrastre de A:** lo que queda de A cuando ya se usa B. | lambda
- $\lambda_B$ | **El arrastre de B.** | lambda
- $\rho$ | **La correlación** entre los dos resultados de un mismo centro. | ro
- $n_c$ | **Participantes en total,** con diseño cruzado. |
- $n_p$ | **Participantes en total,** con dos grupos separados. |

## Definición y supuestos
Se saca la resta de cada centro y se promedia en cada orden. El efecto es la mitad de la diferencia:
:::anota
$$\hat\tau=\frac{\n{1}{\bar d_{AB}}-\n{2}{\bar d_{BA}}}{\n{3}{2}}$$
1 arriba | los que empezaron con A
2 arriba | los que empezaron con B
3 abajo | el efecto entra dos veces
:::

1. El orden se sortea, con la mitad en cada uno.
1. El efecto se va al dejar la versión, o hay una pausa para que se vaya.
1. La situación de cada participante es estable durante el estudio.

## Teorema
### a. El cambio de un mes a otro se cancela
Sin arrastre, $E[\hat\tau]=\tau$, valga lo que valga $\pi$.
### b. Lo que hace el arrastre
:::anota
$$E[\hat\tau]=\tau-\n{1}{\frac{\lambda_A-\lambda_B}{2}}$$
1 arriba | solo se va si los dos arrastres son iguales
:::
### c. La gente que se ahorra
Para la misma varianza,
:::anota
$$\frac{n_c}{n_p}=\n{1}{\frac{1-\rho}{2}}$$
1 arriba | con $\rho=0.6$, la quinta parte
:::

## Demostración
**El plan.** Se escribe qué se espera de la resta en cada orden. Al restar un orden del otro, lo que es igual en los dos se va. Después se hace lo mismo con la varianza.

### 1. La resta en cada orden
Quien va de A a B tiene el efecto en el primer mes. Quien va de B a A, en el segundo:
:::anota
$$E[d_{AB}]=\tau-\n{1}{\pi}-\lambda_A\qquad E[d_{BA}]=\n{2}{-\tau}-\pi-\lambda_B$$
1 arriba | igual en los dos órdenes
2 arriba | cambia de signo
:::
### 2. Un orden menos el otro
$$E[d_{AB}]-E[d_{BA}]=2\tau-(\lambda_A-\lambda_B)$$
Se divide entre 2. $\pi$ ya no está. Con arrastres iguales a cero queda $\tau$. **Quedan probados (a) y (b).**
:::cuenta Espera en minutos
Orden AB: 34 y luego 42, $d=-8$. Orden BA: 40 y luego 36, $d=4$. El efecto es $(-8-4)/2=-6$ minutos.
:::
### 3. La varianza de una resta
Cada medida varía $\sigma^2$, y las dos de un mismo centro tienen correlación $\rho$:
:::anota
$$\operatorname{Var}(d)=\sigma^2+\sigma^2-\n{1}{2\rho\sigma^2}=2\sigma^2(1-\rho)$$
1 arriba | lo que comparten se va al restar
:::
### 4. La varianza del efecto
Hay $n_c/2$ centros por orden, y el 2 que divide entra al cuadrado:
:::anota
$$\operatorname{Var}(\hat\tau)=\n{1}{\frac14}\cdot\n{2}{2}\cdot\frac{2\sigma^2(1-\rho)}{n_c/2}=\frac{2\sigma^2(1-\rho)}{n_c}$$
1 abajo | por dividir entre 2
2 abajo | dos órdenes
:::
### 5. La comparación con dos grupos separados
Con $n_p/2$ en cada grupo, la varianza es $4\sigma^2/n_p$. Se igualan:
:::anota
$$\frac{2\sigma^2(1-\rho)}{n_c}=\n{1}{\frac{4\sigma^2}{n_p}}\;\Rightarrow\;\frac{n_c}{n_p}=\frac{1-\rho}2$$
1 arriba | $\sigma^2$ se cancela
:::
**Queda probado (c).**
:::cuenta De 400 a 80
$400\cdot(1-0.6)/2=80$. Con $\rho=0$ harían falta 200: todavía la mitad, porque cada quien da dos datos.
:::

## Un ejemplo resuelto
Veinte centros, diez por orden. Minutos de espera, inventados.

| Orden | Primer mes | Segundo mes | Resta |
|:--|--:|--:|--:|
| Primero A | 34 (A) | 42 (B) | −8 |
| Primero B | 40 (B) | 36 (A) | 4 |

El efecto de A es $(-8-4)/2=-6$ minutos.

**Qué habría pasado con un solo orden.** Si todos empiezan con A, la resta dice −8. Dos de esos minutos no son de A: el segundo mes hubo más gente en todos los centros. El otro orden lo revela, porque el cambio del mes es la mitad de la suma con el signo cambiado: $-(-8+4)/2=2$ minutos.

**Pausa entre versiones.** Las citas ya dadas por mensaje siguen llegando unos días después de cambiar. Se deja una semana entre las dos y no se mide en ella. En inglés se llama *washout*.

## Problemas
### El efecto, con dos órdenes
Quienes empiezan con A pasan de 50 a 44. Quienes empiezan con B pasan de 48 a 58. ¿Cuál es el efecto de A en lugar de B?
:::respuesta 8
Correcto.
:::
:::si 6
Usaste solo el primer orden, que incluye el cambio de un periodo a otro.
:::
:::si 2
Comparaste solo el primer periodo. Es válido, pero desperdicia la mitad de los datos y varía mucho más.
:::
:::si -2
Sumaste las dos restas. Hay que restarlas.
:::
:::pista
Las restas, primero menos segundo, son 6 y $-10$.
:::
:::solución
$(6-(-10))/2=8$.
:::
### Gente necesaria
Con dos grupos separados se necesitan 300 personas. En un diseño cruzado, la correlación entre las dos medidas sería de 0.8. ¿Cuántas personas hacen falta?
:::respuesta 30 personas
Correcto: la décima parte.
:::
:::si 60
Falta dividir entre 2, porque cada persona da dos datos.
:::
:::si 120
Usaste la correlación en lugar de uno menos la correlación.
:::
:::pista
$(1-0.8)/2$.
:::
:::solución
$300\cdot0.2/2=30$.
:::
### El arrastre
El efecto verdadero de A es de −6 minutos. Cuando un centro deja A, el mes siguiente todavía espera 2 minutos menos. B no deja nada. ¿Qué efecto se estimará, en promedio?
:::respuesta -5
Correcto. El arrastre mejora a B sin que B lo merezca, y A parece menos útil.
:::
:::si -8
El arrastre no se suma al efecto. Ayuda a la otra versión.
:::
:::si -4
Entra la mitad del arrastre, porque solo afecta a uno de los dos órdenes.
:::
:::pista
$\lambda_A=-2$ y $\lambda_B=0$ en la fórmula (b).
:::
:::solución
$-6-(-2-0)/2=-5$.
:::
### Qué se puede cruzar
¿Cuál de estas pruebas admite que cada participante pase por las dos versiones?
:::opciones
- Dos formularios para el mismo trámite mensual :: Correcto. El trámite se repite, el efecto es inmediato y se puede volver al otro formulario.
- Dos cursos para enseñar la misma habilidad :: Quien aprendió con el primero no lo olvida para empezar el segundo.
- Dos vacunas contra la misma enfermedad :: La primera sigue protegiendo mientras se prueba la segunda.
:::
:::pista
¿El participante vuelve a estar como al inicio?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Lo que no se puede deshacer:** aprender, curarse, vacunarse o salir del estudio.
- **Buscar el arrastre con una prueba y decidir según salga** no se recomienda. Esa prueba tiene poco poder, y elegir el análisis según su resultado sesga el efecto. Se evita con una pausa pensada antes.
- **Quien abandona a la mitad** deja un solo dato. Si se fue por la versión que le tocó, lo que queda está sesgado.
- **Analizarlo como si fueran dos grupos** ignora que son las mismas personas y da un error más grande de lo que es.
- **Con tres versiones o más,** el orden de cada persona se arma con un [[cuadrado-latino]].

## En R
```r
d_ab <- c(-9, -7, -10, -6, -8)     # primer mes menos segundo, empezaron con A
d_ba <- c(3, 5, 6, 2, 4)           # empezaron con B
(mean(d_ab) - mean(d_ba)) / 2                              # -6
t.test(d_ab, d_ba, var.equal = TRUE)$conf.int[1:2] / 2     # su intervalo
```

## Para el informe
:::anota
"Cada centro usó las dos formas de atención, {1:en un orden sorteado y con una semana de pausa}. La cita por mensaje redujo la espera {2:6 minutos}. {3:La espera subió 2 minutos en el segundo mes con las dos formas}, y ese cambio ya está descontado."
1 arriba | el orden y la pausa
2 abajo | cada centro comparado consigo mismo
3 abajo | el efecto del periodo
:::

## Dónde leerlo
- Dwan, Li, Altman y Elbourne, 2019, <a href="https://www.bmj.com/content/366/bmj.l4378.full" target="_blank" rel="noreferrer">CONSORT para ensayos cruzados</a>, abierto y en inglés. Dice cuándo sirve el diseño, qué informar y por qué no conviene probar el arrastre con los mismos datos. Se leyó casi completo.

## Explícalo sin mirar
1. Las dos razones por las que ahorra gente.
1. Por qué hace falta que la mitad empiece por la otra versión.
1. Hacia dónde empuja el arrastre.
1. Tres programas que no se pueden cruzar.
