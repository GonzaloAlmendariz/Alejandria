---
en: Herfindahl-Hirschman index, market concentration
simbolos: [IHH]
alias: [herfindahl, hirschman, IHH, HHI, índice de herfindahl, concentración de mercado, cuota de mercado, monopolio, competencia, dependencia de un cliente, concentración de clientes]
preguntas: ["¿Este mercado está en pocas manos?", "¿Qué tan dependiente soy de un solo cliente?"]
respuesta: "Se eleva al cuadrado la parte de cada empresa y se suma. Va de casi 0, con muchas empresas chicas, a 10 000, con una sola."
formula: |
  $$\n{1}{40^2}+25^2+20^2+\n{2}{15^2}=\n{3}{2850}$$
  1 abajo | la más grande pesa mucho más
  2 arriba | la más chica casi no suma
  3 abajo | el índice de Herfindahl
  lee | cuarenta al cuadrado, más veinticinco al cuadrado, más veinte al cuadrado, más quince al cuadrado da dos mil ochocientos cincuenta.
figura: concentracion-mercado
calculadora: concentracion-mercado
confunde:
  - [gini, "El Gini mira si las empresas son desiguales. Dos empresas iguales que se reparten todo tienen Gini 0, y el mercado está muy concentrado. El Herfindahl sí lo nota."]
---
## La idea
Contar empresas no alcanza. Un mercado de diez puede tener una con 90 % de las ventas. El **índice de Herfindahl-Hirschman**, o IHH, toma la cuota de cada una, en porcentaje, la eleva al cuadrado y suma. Al elevar al cuadrado, las grandes pesan mucho más.

**En cuántas empresas iguales se traduce.** Diez mil dividido entre el índice da el número de empresas iguales que darían la misma concentración. Es la forma más clara de contarlo.

**Desde cuánto es mucho.** El Departamento de Justicia de Estados Unidos llama moderadamente concentrado a un mercado entre 1000 y 1800, y muy concentrado por encima de 1800. Ahí, una fusión que sube el índice más de 100 puntos se presume un problema. Son reglas de ese país.

**Sirve para más cosas:** cuánto depende una consultora de un cliente, una ONG de un donante o una región de un solo producto.

## Un ejemplo resuelto
Cuatro empresas tienen 40, 25, 20 y 15 % de un mercado inventado.
:::anota
$$\n{1}{1600}+625+400+225=2850\qquad\frac{\n{2}{10\,000}}{2850}=\n{3}{3.5}$$
1 abajo | más de la mitad viene de la primera
2 arriba | el índice de una sola empresa
3 abajo | empresas iguales que darían lo mismo
:::

**Si se unen las dos más chicas,** quedan 40, 35 y 25. El índice sube a 3450. El aumento es siempre el doble del producto de sus cuotas:
:::anota
$$\n{1}{35^2}-\n{2}{(20^2+15^2)}=2\cdot20\cdot15=600$$
1 abajo | después de unirse
2 arriba | antes, por separado
:::

## Problemas
### Índice de tres empresas
Tres empresas tienen 50, 30 y 20 % de un mercado. ¿Cuánto vale el índice?
:::respuesta 3800
Correcto.
:::
:::si 100
Esa es la suma de las cuotas. Primero se elevan al cuadrado.
:::
:::si 10000
Sumaste antes de elevar. Se eleva cada una por separado.
:::
:::pista
$50^2=2500$.
:::
:::solución
$2500+900+400=3800$. Equivale a 2.6 empresas iguales.
:::
### Efecto de una fusión
Dos empresas con 12 y 8 % de un mercado se unen. ¿Cuánto sube el índice?
:::respuesta 192
Correcto.
:::
:::si 400
Ese es el cuadrado de la empresa nueva. Falta restar lo que ya sumaban las dos.
:::
:::si 96
Falta el doble.
:::
:::pista
$20^2-12^2-8^2$.
:::
:::solución
$400-144-64=192$, que es $2\cdot12\cdot8$.
:::
### Clientes de una consultora
Una consultora recibe 70 % de sus ingresos de un cliente y 10 % de cada uno de otros tres. ¿A cuántos clientes iguales equivale?
:::respuesta 1.92 0.02
Correcto. Tiene cuatro clientes y depende como si tuviera menos de dos.
:::
:::si 4
Esos son los clientes que tiene. El índice cuenta cuánto pesa cada uno.
:::
:::si 5200
Ese es el índice. Falta dividir 10 000 entre él.
:::
:::pista
El índice es $70^2+3\cdot10^2$.
:::
:::solución
$4900+300=5200$, y $10\,000/5200=1.92$.
:::
### Un mercado y su borde
En todo el país hay 60 cadenas de farmacias y el índice es 900. En un distrito alejado hay dos farmacias, de la misma cadena. ¿Qué índice le importa a quien vive ahí?
:::opciones
- El de su distrito, que es 10 000 :: Correcto. No puede comprar en las otras 59 cadenas.
- El nacional, 900 :: Describe un mercado donde esa persona no compra.
- El promedio de los dos :: No corresponde a ningún lugar.
:::
:::pista
¿Entre cuántas empresas puede elegir?
:::
:::solución
La decisión más importante es qué se considera el mercado: qué productos se reemplazan entre sí y hasta dónde se desplaza la gente. Después viene la cuenta.
:::

## Cuándo no vale
- **Poca concentración no prueba competencia.** Muchas empresas pueden acordar los precios. Y dos pueden competir muy fuerte.
- **Con "otras: 18 %",** no se pone 18 al cuadrado. Si son muchas y chicas, casi no suman. Se calcula el mínimo y el máximo.
- **Las cuotas de una encuesta** tienen error, y en un mercado chico el índice lo tiene también.

## En R
```r
s <- c(40, 25, 20, 15)
sum(s^2)                                             # 2850
10000 / sum(s^2)                                     # 3.5
sum(c(40, 25, 20 + 15)^2) - sum(s^2)                 # 600, si se unen las dos últimas
```

## Para el informe
"El mercado tiene cuatro empresas y una concentración equivalente a 3.5 empresas iguales (índice de Herfindahl de 2850, con cuotas de ventas de 2024)."

## Dónde leerlo
El Departamento de Justicia de Estados Unidos lo explica en <a href="https://www.justice.gov/atr/Herfindahl-hirschman-index" target="_blank" rel="noreferrer">una página corta</a>, con los límites que usa hoy. En inglés.
