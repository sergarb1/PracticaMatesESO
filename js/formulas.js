/* Formularios de consulta rápida de ESO Mates.
   Cada curso tiene grupos por bloque; cada ítem es {n: nombre, f: LaTeX}.
   En la interfaz se renderiza como fórmula destacada. */
(function () {
  const L = String.raw;
  window.ESO_FORMULAS = {
    '1eso': [
      {
        bloque: 'numeros',
        titulo: 'Números, fracciones y porcentajes',
        items: [
          { n: 'Soluciones de la ecuación de segundo grado (no entra aún)', f: L`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}` },
          { n: 'Simplificar fracción', f: L`\frac{a}{b}=\frac{a:d}{b:d},\quad d=\operatorname{mcd}(a,b)` },
          { n: 'Suma de fracciones', f: L`\frac{a}{b}+\frac{c}{d}=\frac{ad+cb}{bd}` },
          { n: 'Producto de fracciones', f: L`\frac{a}{b}\cdot\frac{c}{d}=\frac{ac}{bd}` },
          { n: 'División de fracciones', f: L`\frac{a}{b}:\frac{c}{d}=\frac{ad}{bc}` },
          { n: 'Porcentaje', f: L`p\%\text{ de }N=\frac{p}{100}\cdot N` },
          { n: 'Proporcionalidad directa', f: L`\frac{a}{b}=\frac{c}{d}\Rightarrow c=\frac{a\cdot d}{b}` },
          { n: 'Potencia de la misma base', f: L`a^m\cdot a^n=a^{m+n},\qquad \frac{a^m}{a^n}=a^{m-n}` },
          { n: 'Notación científica', f: L`a\cdot 10^n,\quad 1\le |a|\lt 10` }
        ]
      },
      {
        bloque: 'algebra',
        titulo: 'Álgebra inicial',
        items: [
          { n: 'Ecuación de primer grado', f: L`ax+b=0\Rightarrow x=-\frac{b}{a}` },
          { n: 'Quitar paréntesis', f: L`a(b+c)=ab+ac` },
          { n: 'Suma de monomios semejantes', f: L`ax^n+bx^n=(a+b)x^n` },
          { n: 'Producto de monomios', f: L`ax^m\cdot bx^n=ab\,x^{m+n}` },
          { n: 'Ecuación de segundo grado incompleta', f: L`x^2=k\Rightarrow x=\pm\sqrt{k}` },
          { n: 'Sistema 2×2', f: L`\begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}` }
        ]
      },
      {
        bloque: 'medida',
        titulo: 'Unidades de medida',
        items: [
          { n: 'Longitud', f: L`1\text{ km}=1000\text{ m}=100\,000\text{ cm}` },
          { n: 'Masa', f: L`1\text{ kg}=1000\text{ g},\qquad 1\text{ t}=1000\text{ kg}` },
          { n: 'Capacidad', f: L`1\text{ L}=1000\text{ mL}=1\text{ dm}^3` },
          { n: 'Superficie', f: L`1\text{ m}^2=10\,000\text{ cm}^2,\qquad 1\text{ ha}=10\,000\text{ m}^2` },
          { n: 'Tiempo', f: L`1\text{ h}=60\text{ min},\qquad 1\text{ min}=60\text{ s}` }
        ]
      },
      {
        bloque: 'geometria',
        titulo: 'Figuras planas y cuerpos',
        items: [
          { n: 'Ángulos', f: L`\alpha+\beta=90^\circ\ \text{(complementarios)},\qquad \alpha+\beta=180^\circ\ \text{(suplementarios)}` },
          { n: 'Perímetro y área del rectángulo', f: L`P=2(a+b),\qquad A=a\cdot b` },
          { n: 'Área del triángulo', f: L`A=\frac{b\cdot h}{2}` },
          { n: 'Área del rombo', f: L`A=\frac{D\cdot d}{2}` },
          { n: 'Área del trapecio', f: L`A=\frac{(B+b)\cdot h}{2}` },
          { n: 'Circunferencia y círculo', f: L`L=2\pi r,\qquad A=\pi r^2` },
          { n: 'Teorema de Pitágoras', f: L`a^2=b^2+c^2` },
          { n: 'Volumen del cubo y del prisma', f: L`V_{\text{cubo}}=a^3,\qquad V_{\text{prisma}}=A_{\text{base}}\cdot h` },
          { n: 'Escala', f: L`\text{medida real}=\text{medida en plano}\cdot\text{denominador}` }
        ]
      },
      {
        bloque: 'estadistica',
        titulo: 'Estadística',
        items: [
          { n: 'Media aritmética', f: L`\bar x=\frac{x_1+x_2+\cdots+x_n}{n}` },
          { n: 'Mediana', f: L`\text{valor central de los datos ordenados}` },
          { n: 'Moda', f: L`\text{valor que más se repite}` },
          { n: 'Rango', f: L`R=\text{máximo}-\text{mínimo}` },
          { n: 'Gráfico de sectores', f: L`\text{ángulo}=\frac{\text{frecuencia}}{N}\cdot 360^\circ` }
        ]
      },
      {
        bloque: 'probabilidad',
        titulo: 'Probabilidad',
        items: [
          { n: 'Regla de Laplace', f: L`P(A)=\frac{\text{casos favorables}}{\text{casos posibles}}` },
          { n: 'Suceso contrario', f: L`P(\overline A)=1-P(A)` },
          { n: 'Dado de 6 caras', f: L`P(\text{par})=\frac{3}{6}=\frac{1}{2}` },
          { n: 'Moneda', f: L`P(\text{cara})=\frac{1}{2}` }
        ]
      }
    ],
    '2eso': [
      {
        bloque: 'numeros',
        titulo: 'Números: potencias, fracciones y proporcionalidad',
        items: [
          { n: 'Exponente negativo', f: L`a^{-n}=\left(\frac{1}{a}\right)^n` },
          { n: 'Potencia de potencia', f: L`(a^m)^n=a^{m\cdot n}` },
          { n: 'Radicales', f: L`\sqrt{a\cdot b}=\sqrt{a}\cdot\sqrt{b},\qquad \sqrt{\frac{a}{b}}=\frac{\sqrt{a}}{\sqrt{b}}` },
          { n: 'Fracción generatriz (periódico puro)', f: L`0{,}\widehat{a}=\frac{a}{9}` },
          { n: 'Fracción generatriz (periódico mixto)', f: L`0{,}b\widehat{a}=\frac{ba-b}{90}` },
          { n: 'Porcentajes encadenados', f: L`P_{\text{final}}=P\,(1+r_1)(1+r_2)` },
          { n: 'Proporcionalidad inversa', f: L`a\cdot b=c\cdot d` },
          { n: 'Interés simple', f: L`I=\frac{C\cdot r\cdot t}{100}` }
        ]
      },
      {
        bloque: 'algebra',
        titulo: 'Álgebra',
        items: [
          { n: 'Cuadrado de un binomio', f: L`(a\pm b)^2=a^2\pm 2ab+b^2` },
          { n: 'Diferencia de cuadrados', f: L`(a+b)(a-b)=a^2-b^2` },
          { n: 'Ecuación de segundo grado', f: L`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}` },
          { n: 'Suma y producto de raíces', f: L`x_1+x_2=-\frac{b}{a},\qquad x_1x_2=\frac{c}{a}` },
          { n: 'Sistema 2×2', f: L`\begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}` }
        ]
      },
      {
        bloque: 'medida',
        titulo: 'Volumen y capacidad',
        items: [
          { n: 'Volumen y capacidad', f: L`1\text{ m}^3=1000\text{ L},\qquad 1\text{ dm}^3=1\text{ L}=1000\text{ cm}^3` },
          { n: 'Hectáreas', f: L`1\text{ ha}=10\,000\text{ m}^2` }
        ]
      },
      {
        bloque: 'geometria',
        titulo: 'Geometría y cuerpos',
        items: [
          { n: 'Teorema de Pitágoras', f: L`a^2=b^2+c^2` },
          { n: 'Razón de semejanza y áreas', f: L`\frac{A_1}{A_2}=k^2` },
          { n: 'Volumen del ortoedro y del cubo', f: L`V=a\cdot b\cdot c,\qquad V_{\text{cubo}}=a^3` },
          { n: 'Volumen del cilindro', f: L`V=\pi r^2h` },
          { n: 'Volumen del cono', f: L`V=\frac{1}{3}\pi r^2h` },
          { n: 'Volumen de la pirámide', f: L`V=\frac{1}{3}A_{\text{base}}\cdot h` },
          { n: 'Área total del cubo', f: L`A=6a^2` },
          { n: 'Área del círculo', f: L`A=\pi r^2,\qquad L=2\pi r` }
        ]
      },
      {
        bloque: 'funciones',
        titulo: 'Funciones lineales',
        items: [
          { n: 'Función afín', f: L`y=mx+n` },
          { n: 'Pendiente por dos puntos', f: L`m=\frac{y_2-y_1}{x_2-x_1}` },
          { n: 'Ecuación punto-pendiente', f: L`y-y_1=m(x-x_1)` },
          { n: 'Proporcionalidad directa', f: L`y=kx` }
        ]
      },
      {
        bloque: 'estadistica',
        titulo: 'Estadística',
        items: [
          { n: 'Frecuencia relativa', f: L`f_i=\frac{n_i}{N}` },
          { n: 'Media con frecuencias', f: L`\bar x=\frac{\sum x_i f_i}{N}` },
          { n: 'Mediana', f: L`\text{valor central de los datos ordenados}` },
          { n: 'Rango', f: L`R=\text{máximo}-\text{mínimo}` }
        ]
      },
      {
        bloque: 'probabilidad',
        titulo: 'Probabilidad',
        items: [
          { n: 'Regla de Laplace', f: L`P(A)=\frac{\text{casos favorables}}{\text{casos posibles}}` },
          { n: 'Unión de sucesos', f: L`P(A\cup B)=P(A)+P(B)-P(A\cap B)` },
          { n: 'Suceso contrario', f: L`P(\overline A)=1-P(A)` },
          { n: 'Dos monedas', f: L`\Omega=\{CC,CX,XC,XX\}` }
        ]
      }
    ],
    '3eso': [
      {
        bloque: 'numeros',
        titulo: 'Números: potencias, radicales e intervalos',
        items: [
          { n: 'Exponente fraccionario', f: L`a^{m/n}=\left(\sqrt[n]{a}\right)^m` },
          { n: 'Simplificar radical', f: L`\sqrt{a^2\cdot b}=a\sqrt{b}` },
          { n: 'Operar radicales', f: L`\sqrt{a}\cdot\sqrt{b}=\sqrt{ab},\qquad \sqrt{a}:\sqrt{b}=\sqrt{\frac{a}{b}}` },
          { n: 'Notación científica', f: L`a\cdot 10^n,\quad 1\le |a|\lt 10` },
          { n: 'Intervalo', f: L`[a,b]=\{x\in\mathbb{R}:a\le x\le b\},\qquad (a,b)=\{x:a\lt x\lt b\}` },
          { n: 'Error absoluto y relativo', f: L`E_a=|x_{\text{real}}-x_{\text{aprox}}|,\qquad E_r=\frac{E_a}{|x_{\text{real}}|}` },
          { n: 'Fracción generatriz (periódico mixto)', f: L`\frac{\text{parte entera y anteperiodo}-\text{anteperiodo}}{\underbrace{99\cdots 9}_{periodo}\underbrace{0\cdots 0}_{anteperiodo}}` }
        ]
      },
      {
        bloque: 'algebra',
        titulo: 'Polinomios y ecuaciones',
        items: [
          { n: 'Teorema del resto', f: L`\text{resto de }P(x):(x-a)=P(a)` },
          { n: 'Teorema del factor', f: L`(x-a)\mid P(x)\iff P(a)=0` },
          { n: 'Ecuación de segundo grado', f: L`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}` },
          { n: 'Suma y producto de raíces', f: L`x_1+x_2=-\frac{b}{a},\qquad x_1x_2=\frac{c}{a}` },
          { n: 'Ecuación bicuadrada', f: L`ax^4+bx^2+c=0\ \Rightarrow\ t=x^2` },
          { n: 'Inecuación de primer grado', f: L`ax+b\gt 0\Rightarrow x\gt-\frac{b}{a}\ (\text{si }a\gt 0);\ \text{si }a\lt 0,\ \text{se gira}` },
          { n: 'Diferencia de cuadrados', f: L`a^2-b^2=(a+b)(a-b)` }
        ]
      },
      {
        bloque: 'geometria',
        titulo: 'Geometría del plano y del espacio',
        items: [
          { n: 'Teorema de Pitágoras', f: L`a^2=b^2+c^2` },
          { n: 'Teorema de Tales', f: L`\frac{a}{b}=\frac{c}{d}` },
          { n: 'Áreas', f: L`A_{\triangle}=\frac{bh}{2},\quad A_{\text{trap}}=\frac{(B+b)h}{2},\quad A_{\diamond}=\frac{Dd}{2}` },
          { n: 'Círculo', f: L`L=2\pi r,\qquad A=\pi r^2` },
          { n: 'Esfera', f: L`V=\frac{4}{3}\pi r^3,\qquad S=4\pi r^2` },
          { n: 'Cilindro y cono', f: L`V_{\text{cil}}=\pi r^2h,\qquad V_{\text{cono}}=\frac{1}{3}\pi r^2h` },
          { n: 'Distancia entre puntos', f: L`d(A,B)=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}` }
        ]
      },
      {
        bloque: 'funciones',
        titulo: 'Funciones',
        items: [
          { n: 'Función afín', f: L`y=mx+n` },
          { n: 'Pendiente por dos puntos', f: L`m=\frac{y_2-y_1}{x_2-x_1}` },
          { n: 'Vértice de la parábola', f: L`y=ax^2+bx+c\ \Rightarrow\ x_v=-\frac{b}{2a}` },
          { n: 'Cortes con el eje x', f: L`ax^2+bx+c=0` },
          { n: 'Proporcionalidad inversa', f: L`y=\frac{k}{x}` },
          { n: 'Dominio de una raíz', f: L`\sqrt{g(x)}\Rightarrow g(x)\ge 0` }
        ]
      },
      {
        bloque: 'sucesiones',
        titulo: 'Sucesiones',
        items: [
          { n: 'Aritmética', f: L`a_n=a_1+(n-1)d` },
          { n: 'Geométrica', f: L`a_n=a_1r^{\,n-1}` },
          { n: 'Suma aritmética', f: L`S_n=\frac{(a_1+a_n)n}{2}` },
          { n: 'Suma geométrica', f: L`S_n=a_1\frac{r^n-1}{r-1}\quad(r\ne 1)` },
          { n: 'Recurrencia', f: L`a_{n+1}=f(a_n)\Rightarrow\text{calcular término a término}` }
        ]
      },
      {
        bloque: 'estadistica',
        titulo: 'Estadística',
        items: [
          { n: 'Media', f: L`\bar x=\frac{\sum x_i f_i}{N}` },
          { n: 'Varianza', f: L`\sigma^2=\frac{\sum (x_i-\bar x)^2 f_i}{N}` },
          { n: 'Desviación típica', f: L`\sigma=\sqrt{\sigma^2}` },
          { n: 'Gráfico de sectores', f: L`\text{ángulo}=\frac{\text{frecuencia}}{N}\cdot 360^\circ` },
          { n: 'Porcentaje', f: L`\%=\frac{\text{frecuencia}}{N}\cdot 100` }
        ]
      },
      {
        bloque: 'probabilidad',
        titulo: 'Probabilidad',
        items: [
          { n: 'Regla de Laplace', f: L`P(A)=\frac{\text{casos favorables}}{\text{casos posibles}}` },
          { n: 'Unión e intersección', f: L`P(A\cup B)=P(A)+P(B)-P(A\cap B)` },
          { n: 'Contrario', f: L`P(\overline A)=1-P(A)` },
          { n: 'Independientes', f: L`P(A\cap B)=P(A)\cdot P(B)` },
          { n: 'Incompatibles', f: L`P(A\cap B)=0` }
        ]
      }
    ],
    '4eso': [
      {
        bloque: 'numeros',
        titulo: 'Números reales, radicales y logaritmos',
        items: [
          { n: 'Potencias fraccionarias', f: L`a^{m/n}=\left(\sqrt[n]{a}\right)^m` },
          { n: 'Racionalizar', f: L`\frac{1}{\sqrt a-1}=\frac{\sqrt a+1}{a-1}` },
          { n: 'Logaritmo', f: L`\log_a x=y\iff a^y=x` },
          { n: 'Propiedades de logaritmos', f: L`\log(ab)=\log a+\log b,\quad \log\frac ab=\log a-\log b,\quad \log a^n=n\log a` },
          { n: 'Cambio de base', f: L`\log_a b=\frac{\ln b}{\ln a}` },
          { n: 'Notación científica', f: L`a\cdot 10^n,\quad 1\le |a|\lt 10` },
          { n: 'Interés compuesto', f: L`C_f=C(1+i)^n,\qquad i=\frac{r}{100}` },
          { n: 'Interés simple', f: L`I=\frac{C\cdot r\cdot t}{100}` },
          { n: 'Intervalo y valor absoluto', f: L`|x-a|\lt r\iff a-r\lt x\lt a+r` }
        ]
      },
      {
        bloque: 'algebra',
        titulo: 'Álgebra',
        items: [
          { n: 'Cuadrado de un binomio', f: L`(a\pm b)^2=a^2\pm 2ab+b^2` },
          { n: 'Diferencia de cuadrados', f: L`a^2-b^2=(a+b)(a-b)` },
          { n: 'Ecuación de segundo grado', f: L`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}` },
          { n: 'Bicuadrada', f: L`ax^4+bx^2+c=0\ \Rightarrow\ t=x^2` },
          { n: 'Inecuación de primer grado', f: L`ax+b\gt 0\ \Rightarrow\ x\gt-\frac ba\ (\text{si }a\gt 0)` },
          { n: 'Ecuación con radicales', f: L`\sqrt{A}=B\ \Rightarrow\ A=B^2\ \text{y comprobar}` },
          { n: 'Sistema 2×2', f: L`\begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}` }
        ]
      },
      {
        bloque: 'funciones',
        titulo: 'Funciones',
        items: [
          { n: 'Función afín', f: L`y=mx+n` },
          { n: 'Pendiente por dos puntos', f: L`m=\frac{y_2-y_1}{x_2-x_1}` },
          { n: 'Función cuadrática: vértice', f: L`y=ax^2+bx+c\ \Rightarrow\ x_v=-\frac{b}{2a}` },
          { n: 'Función exponencial', f: L`y=a^x,\qquad a\gt 0,\ a\ne 1` },
          { n: 'Proporcionalidad inversa', f: L`y=\frac{k}{x}` },
          { n: 'Dominio de una raíz', f: L`\sqrt{g(x)}\Rightarrow g(x)\ge 0` },
          { n: 'Dominio de una fracción', f: L`\frac{1}{g(x)}\Rightarrow g(x)\ne 0` }
        ]
      },
      {
        bloque: 'trigonometria',
        titulo: 'Trigonometría',
        items: [
          { n: 'Razones en el triángulo rectángulo', f: L`\operatorname{sen}\alpha=\frac{\text{opuesto}}{\text{hipotenusa}},\quad \cos\alpha=\frac{\text{contiguo}}{\text{hipotenusa}},\quad \operatorname{tg}\alpha=\frac{\text{opuesto}}{\text{contiguo}}` },
          { n: 'Identidad fundamental', f: L`\operatorname{sen}^2\alpha+\cos^2\alpha=1` },
          { n: 'Relación con la tangente', f: L`\operatorname{tg}\alpha=\frac{\operatorname{sen}\alpha}{\cos\alpha}` },
          { n: 'Ángulos notables', f: L`\operatorname{sen}30^\circ=\frac12,\quad \cos30^\circ=\frac{\sqrt3}{2},\quad \operatorname{tg}45^\circ=1` },
          { n: 'Altura con ángulo de elevación', f: L`h=d\cdot\operatorname{tg}\alpha` },
          { n: 'Teorema del seno', f: L`\frac{a}{\operatorname{sen}A}=\frac{b}{\operatorname{sen}B}=\frac{c}{\operatorname{sen}C}` }
        ]
      },
      {
        bloque: 'geometria',
        titulo: 'Geometría analítica y cuerpos',
        items: [
          { n: 'Vector entre dos puntos', f: L`\overrightarrow{AB}=(x_2-x_1,\ y_2-y_1)` },
          { n: 'Módulo de un vector', f: L`|\vec u|=\sqrt{u_1^2+u_2^2}` },
          { n: 'Distancia entre dos puntos', f: L`d(A,B)=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}` },
          { n: 'Punto medio', f: L`M=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)` },
          { n: 'Pendiente y ecuación de la recta', f: L`m=\frac{y_2-y_1}{x_2-x_1},\qquad y-y_1=m(x-x_1)` },
          { n: 'Paralelas y perpendiculares', f: L`m_1=m_2,\qquad m_1\cdot m_2=-1` },
          { n: 'Esfera', f: L`V=\frac43\pi r^3,\qquad S=4\pi r^2` },
          { n: 'Pitágoras', f: L`a^2=b^2+c^2` }
        ]
      },
      {
        bloque: 'estadistica',
        titulo: 'Estadística',
        items: [
          { n: 'Media', f: L`\bar x=\frac{\sum x_i f_i}{N}` },
          { n: 'Varianza y desviación típica', f: L`\sigma^2=\frac{\sum(x_i-\bar x)^2f_i}{N},\qquad \sigma=\sqrt{\sigma^2}` },
          { n: 'Coeficiente de variación', f: L`CV=\frac{\sigma}{\bar x}` },
          { n: 'Correlación', f: L`r\in[-1,1];\ |r|\text{ cerca de }1\Rightarrow\text{relación fuerte}` },
          { n: 'Recta de regresión', f: L`\hat y=ax+b` },
          { n: 'Mediana', f: L`\text{valor central (o media de los dos centrales)}` }
        ]
      },
      {
        bloque: 'probabilidad',
        titulo: 'Probabilidad',
        items: [
          { n: 'Regla de Laplace', f: L`P(A)=\frac{\text{casos favorables}}{\text{casos posibles}}` },
          { n: 'Unión', f: L`P(A\cup B)=P(A)+P(B)-P(A\cap B)` },
          { n: 'Condicionada', f: L`P(A\mid B)=\frac{P(A\cap B)}{P(B)}` },
          { n: 'Independientes', f: L`P(A\cap B)=P(A)\cdot P(B)` },
          { n: 'Probabilidad total', f: L`P(B)=\sum_i P(A_i)\,P(B\mid A_i)` },
          { n: 'Permutaciones', f: L`P_n=n!` },
          { n: 'Combinaciones', f: L`\binom{n}{k}=\frac{n!}{k!(n-k)!}` }
        ]
      },
      {
        bloque: 'sucesiones',
        titulo: 'Sucesiones',
        items: [
          { n: 'Sucesión aritmética', f: L`a_n=a_1+(n-1)d` },
          { n: 'Sucesión geométrica', f: L`a_n=a_1r^{\,n-1}` },
          { n: 'Suma geométrica', f: L`S_n=a_1\frac{r^n-1}{r-1}\quad(r\ne 1)` },
          { n: 'Límite', f: L`|r|\lt 1\Rightarrow r^n\to 0` }
        ]
      }
    ]
  };
})();
