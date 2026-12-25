---
en: women's land rights, SDG 5.a.1
simbolos: []
alias: [tierra de las mujeres, propiedad de la tierra por sexo, derechos sobre la tierra, título a nombre de la mujer, women land rights, 5.a.1]
preguntas: ["¿Cuántas mujeres son dueñas de tierra?", "¿Basta con preguntar si es dueña?"]
respuesta: "Son dos cifras: qué parte de las mujeres del campo tiene derechos sobre la tierra, y qué parte de los dueños son mujeres. No basta decir que es suya."
formula: |
  $$\frac{\n{1}{m}}{\n{2}{M}}\qquad\frac{m}{\n{3}{m+h}}$$
  1 arriba | mujeres con derechos sobre la tierra
  2 abajo | todas las mujeres del campo
  3 abajo | mujeres y hombres con derechos
  lee | la primera es la parte de las mujeres que tiene tierra. La segunda, la parte de los dueños que son mujeres.
figura: tierra-mujeres
confunde:
  - [empoderamiento, "**\"El título está a nombre de los dos: ella decide sobre la tierra.\"** Es falso como conclusión: puede estar en el papel y no poder venderla. La otra ficha mide lo que ella decide. Esta, qué derecho tiene."]
---
## La idea
Si se pregunta al jefe del hogar "¿de quién es la tierra?", dice "mía" o "de la familia". El indicador de Naciones Unidas no se queda con eso. **Cuenta a una persona si cumple al menos una de tres:**

1. **Su nombre está en un documento** reconocido por la ley.
1. **Puede venderla.**
1. **Puede dejarla en herencia.**

**Decir "es mía" no alcanza por sí solo.** Lo que la gente entiende por "mía" cambia mucho.

**Se mira a los adultos de hogares agropecuarios:** los que en el año trabajaron tierra o criaron animales por su cuenta. Quien solo trabaja por un jornal queda fuera.

**Las dos cifras contestan cosas distintas.** La primera, si una mujer cualquiera tiene derechos. La segunda, cuánto de los dueños son mujeres. Donde casi nadie tiene títulos, la primera es baja y la segunda puede ser la mitad.

**Quién contesta importa.** Lo mejor es que cada adulto hable por sí mismo. Cuando uno solo contesta por todos, salen menos dueños.

## Un ejemplo resuelto
Son datos inventados, de hogares agropecuarios de una provincia:

| | Mujeres | Hombres |
|---|--:|--:|
| Adultos | 400 | 380 |
| Con derechos | 90 | 190 |

:::anota
$$\frac{90}{400}=22.5\,\%\qquad\frac{190}{380}=50\,\%\qquad\frac{\n{1}{90}}{\n{2}{280}}=32.1\,\%$$
1 arriba | mujeres
2 abajo | todos los que tienen derechos
:::
**Una de cada cinco mujeres, y uno de cada dos hombres.** De los dueños, una de cada tres es mujer.

**No dice cuánta tierra ni qué tierra.** Esas 90 pueden tener la mitad de una parcela de altura. Si el estudio lo permite, se suman las hectáreas por sexo.

## Problemas
### Mujeres con derechos
De 500 mujeres de hogares agropecuarios, 140 tienen su nombre en un documento o pueden vender o heredar tierra. ¿Qué porcentaje es?
:::respuesta 28
Correcto.
:::
:::si 72
Esas son las que no tienen.
:::
:::si 140
Ese es el número de mujeres.
:::
:::pista
$140/500$.
:::
:::solución
$$\frac{140}{500}=28\,\%$$
:::
### Mujeres entre los dueños
En la misma zona hay 140 mujeres y 210 hombres con derechos sobre la tierra. ¿Qué porcentaje de ellos son mujeres?
:::respuesta 40
Correcto.
:::
:::si 66.7
Dividiste entre los hombres.
:::
:::si 28
Ese es entre todas las mujeres, con o sin tierra.
:::
:::pista
$140/(140+210)$.
:::
:::solución
$$\frac{140}{350}=40\,\%$$
:::
### Programa de titulación
Un programa entregó títulos a nombre de las parejas. La cifra de mujeres con documento pasa de 20 a 55 %. ¿Qué más se mira?
:::opciones
- Si pueden vender y heredar, y si participan en decidir qué se siembra :: Correcto. El papel abre la puerta. Hay que ver si se usa.
- Nada más: ya tienen el título :: Muchas pueden no saber que su nombre está ahí.
- Cuántas hectáreas hay en la provincia :: No dice nada de quién decide.
:::
:::pista
¿Cuántas de las tres condiciones cambió el programa?
:::
:::solución
La primera. Se pregunta a ella, a solas, y no a su pareja.
:::

## Cuándo no vale
- **Tierra de la comunidad.** Nadie la puede vender. Se pregunta quién está en el padrón de comuneros y con qué derechos.
- **Alquiler o préstamo.** La trabaja y no tiene esos derechos.
- **Comparar con "¿usted es propietaria?".** Es otra pregunta, y da otra cifra.

## En R
```r
d <- data.frame(sexo = c("mujer", "hombre"), adultos = c(400, 380), derechos = c(90, 190))
round(100 * d$derechos / d$adultos, 1)                         # 22.5 50.0
round(100 * d$derechos / sum(d$derechos), 1)                   # 32.1 67.9
```

## Para el informe
:::anota
"{1:El 22.5 % de las mujeres de hogares agropecuarios tiene derechos sobre la tierra}, {2:frente al 50 % de los hombres}. {3:Se cuenta a quien figura en un documento, puede vender o puede dejar en herencia}."
1 arriba | entre todas las mujeres
2 abajo | la comparación
3 abajo | qué son derechos
:::

## Dónde leerlo
- <a href="https://unstats.un.org/sdgs/metadata/files/Metadata-05-0A-01.pdf" target="_blank" rel="noreferrer">Naciones Unidas, indicador 5.a.1</a>, abierto, en inglés. Las tres condiciones, las dos cuentas y quién debe contestar.
