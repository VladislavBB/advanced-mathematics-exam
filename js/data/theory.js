// Теоретические разделы и практикум по 40 билетам

const THEORY_SECTIONS = [
      {
        id: 'sec-1',
        num: 1,
        badge: '7 тем билетов',
        title: 'Элементы линейной алгебры',
        summary: 'Матрицы и операции, определители 2-го, 3-го и n-го порядков, обратная матрица, методы Крамера и Гаусса.',
        cards: [
          {
            heading: '1. Понятие матрицы и виды матриц',
            formula: '$$A = \\begin{pmatrix} a_{11} & a_{12} & \\dots & a_{1n} \\\\ a_{21} & a_{22} & \\dots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\dots & a_{mn} \\end{pmatrix}$$',
            text: 'Матрица размера $m \\times n$ — прямоугольная таблица чисел ($m$ строк, $n$ столбцов). Основные виды: <strong>квадратная</strong> ($m = n$), <strong>нулевая</strong> (все элементы $0$), <strong>единичная</strong> $E$ (на главной диагонали $1$, остальные $0$), <strong>диагональная</strong>, <strong>верхне-/нижнетреугольная</strong>, <strong>матрица-строка</strong>, <strong>матрица-столбец</strong> и <strong>симметричная</strong> ($A^T = A$).'
          },
          {
            heading: '2. Операции над матрицами и их свойства',
            formula: '$$(A+B)_{ij} = a_{ij}+b_{ij}, \\quad (AB)_{ij} = \\sum_{k=1}^n a_{ik}b_{kj}, \\quad (AB)^T = B^T A^T$$',
            text: 'Сложение и вычитание выполняют поэлементно (только для матриц одинакового размера). Умножение на число — каждый элемент умножают на это число. Произведение $A_{m\\times k} \\cdot B_{k\\times n} = C_{m\\times n}$ определено, если число столбцов $A$ равно числу строк $B$. <strong>Важно:</strong> в общем случае $AB \\ne BA$, но $(AB)C = A(BC)$ и $A(B+C)=AB+AC$. Транспонирование $A^T$ меняет строки и столбцы местами, $(A^T)^T = A$.'
          },
          {
            heading: '3. Определители 2-го и 3-го порядков',
            formula: '$$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$$',
            text: '<strong>Определитель 2-го порядка</strong> — это число $\\det A = ad - bc$, ставящееся в соответствие квадратной матрице $2\\times 2$ (произведение элементов главной диагонали минус произведение побочной). Для <strong>определителя 3-го порядка</strong> используют <strong>правило треугольников</strong> (главная диагональ и два параллельных ей треугольника со знаком «+», побочная и её треугольники со знаком «–») или <strong>правило Саррюса</strong> (справа приписывают первые два столбца и перемножают диагонали).'
          },
          {
            heading: '4. Определитель n-го порядка и свойства',
            formula: '$$\\det(A^T) = \\det A$$',
            text: 'Число, ставящееся в соответствие квадратной матрице $n \\times n$. Свойства: при перестановке двух строк/столбцов знак меняется; при нулевой или двух одинаковых/пропорциональных строках $\\det A = 0$; общий множитель строки выносится за знак определителя; прибавление к строке другой строки, умноженной на число, не меняет определитель; для треугольной матрицы $\\det$ равен произведению диагональных элементов.'
          },
          {
            heading: '5. Миноры, алгебраические дополнения и разложение',
            formula: '$$A_{ij} = (-1)^{i+j} M_{ij}, \\quad \\det A = \\sum_{j=1}^n a_{ij} A_{ij}$$',
            text: '<strong>Минор</strong> $M_{ij}$ элемента $a_{ij}$ — определитель матрицы, полученной вычёркиванием $i$-й строки и $j$-го столбца. <strong>Алгебраическое дополнение</strong> $A_{ij} = (-1)^{i+j} M_{ij}$. <strong>Разложение определителя по строке (или столбцу)</strong> — это представление определителя в виде суммы произведений элементов выбранной строки (столбца) на их алгебраические дополнения (теорема Лапласа): $\\det A = \\sum_{j=1}^n a_{ij}A_{ij} = \\sum_{i=1}^n a_{ij}A_{ij}$. Удобнее раскладывать там, где больше всего нулей.'
          },
          {
            heading: '6. Обратная матрица и алгоритм её нахождения',
            formula: '$$A^{-1} = \\frac{1}{\\det A} \\cdot \\tilde{A}^T, \\quad A \\cdot A^{-1} = A^{-1} \\cdot A = E$$',
            text: '<strong>Определение:</strong> матрица $A^{-1}$, для которой $AA^{-1}=A^{-1}A=E$. Существует тогда и только тогда, когда $A$ квадратная и невырожденная ($\\det A \\ne 0$).<ul class="stack-sm mt-xs"><li><strong>Метод алгебраических дополнений (присоединённой матрицы):</strong> 1) вычислить $\\det A$; 2) найти все $A_{ij}$; 3) составить матрицу $\\tilde{A}$ и <strong>транспонировать</strong> её (строки в столбцы); 4) разделить на $\\det A$.</li><li><strong>Метод Гаусса (элементарных преобразований):</strong> записать расширенную матрицу $(A\\mid E)$ и элементарными преобразованиями строк привести её к виду $(E\\mid A^{-1})$. Правая часть после преобразований даст обратную матрицу.</li></ul>'
          },
          {
            heading: '7. СЛАУ: совместность, Крамер, Гаусс и проверка',
            formula: '$$AX = B, \\quad x_i = \\frac{\\Delta_i}{\\Delta} \\; (m=n, \\; \\Delta \\ne 0)$$',
            text: '<strong>Определение:</strong> <em>система линейных алгебраических уравнений (СЛАУ)</em> — система из $m$ линейных уравнений с $n$ неизвестными ($AX=B$), где $A$ — основная матрица коэффициентов, $(A\\mid B)$ — расширенная матрица, $B$ — столбец свободных членов. <strong>Решение СЛАУ</strong> — набор чисел $(x_1;\\dots;x_n)$, обращающий каждое уравнение в верное равенство. Если $B=0$, система <em>однородная</em>, иначе — <em>неоднородная</em>.<ul class="stack-sm mt-xs"><li><strong>Совместная</strong> — есть хотя бы 1 решение (<strong>определённая</strong> — ровно одно, <strong>неопределённая</strong> — бесконечно много); <strong>несовместная</strong> — решений нет.</li><li><strong>Кронекер — Капелли:</strong> совместна $\\iff \\operatorname{rang}(A)=\\operatorname{rang}(A\\mid B)$.</li><li><strong>Матричный метод:</strong> при $\\det A \\ne 0$ решение $X = A^{-1}B$.</li><li><strong>Правило Крамера</strong> (для квадратной СЛАУ $m=n$): $\\Delta=\\det A$ — главный определитель, $\\Delta_i$ получается заменой $i$-го столбца матрицы $A$ на столбец свободных членов $B$. При $\\Delta\\ne 0$ решение единственно: $x_i = \\frac{\\Delta_i}{\\Delta}$ (для $3\\times 3$: $x=\\frac{\\Delta_x}{\\Delta},\\; y=\\frac{\\Delta_y}{\\Delta},\\; z=\\frac{\\Delta_z}{\\Delta}$). Если $\\Delta=0$ и есть $\\Delta_i\\ne 0$ — решений нет.</li><li><strong>Метод Гаусса</strong> (универсален): последовательное исключение неизвестных элементарными преобразованиями строк (перестановка, умножение на $c\\ne 0$, прибавление кратной строки). Этапы: <em>прямой ход</em> (приведение расширенной матрицы к ступенчатому виду) и <em>обратный ход</em> (нахождение неизвестных снизу вверх). <strong>Сравнение:</strong> Крамер работает лишь при $m=n$ и $\\Delta\\ne 0$ (удобен для $2\\times 2$ и $3\\times 3$); Гаусс универсален и экономичнее при $n\\ge 4$. <strong>Проверка:</strong> подстановка во все уравнения.</li></ul>'
          }
        ]
      },
      {
        id: 'sec-2',
        num: 2,
        badge: '10 тем билетов',
        title: 'Элементы аналитической геометрии',
        summary: 'Векторы и произведения, прямая на плоскости, кривые второго порядка и их построение.',
        cards: [
          {
            heading: '1. Векторы, координаты и длина вектора',
            formula: '$$\\vec{a} = \\vec{AB} = (x_2 - x_1;\\; y_2 - y_1;\\; z_2 - z_1), \\quad |\\vec{a}| = \\sqrt{a_x^2 + a_y^2 + a_z^2}$$',
            text: '<strong>Вектор</strong> — направленный отрезок. Основные характеристики: длина (модуль) $|\\vec{a}|$ и направление. Чтобы найти координаты вектора $\\vec{AB}$, из координат конца $B$ вычитают координаты начала $A$.'
          },
          {
            heading: '2. Линейные операции над векторами',
            formula: '$$\\vec{a} \\pm \\vec{b} = (a_x \\pm b_x;\\; a_y \\pm b_y;\\; a_z \\pm b_z), \\quad \\lambda\\vec{a} = (\\lambda a_x;\\; \\lambda a_y;\\; \\lambda a_z)$$',
            text: 'Сложение выполняют по правилу треугольника или параллелограмма; вычитание — к концу вычитаемого в конец уменьшаемого; умножение на число $\\lambda$ меняет длину в $|\\lambda|$ раз (при $\\lambda < 0$ направление меняется на противоположное). Свойства: коммутативность, ассоциативность, дистрибутивность.'
          },
          {
            heading: '3. Скалярное произведение, угол и перпендикулярность',
            diagram: '<svg viewBox="0 0 220 76" width="220" height="76" class="svg-diagram-md"><defs><marker id="arrV" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker><marker id="arrT" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0d9488"/></marker></defs><line x1="28" y1="60" x2="178" y2="60" stroke="#0d9488" stroke-width="2.2" marker-end="url(#arrT)"/><line x1="28" y1="60" x2="132" y2="16" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#arrV)"/><path d="M 60 60 A 32 32 0 0 0 53 47" fill="none" stroke="#475569" stroke-width="1.3"/><line x1="132" y1="16" x2="132" y2="60" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/><text x="64" y="54" font-size="11" fill="#334155" font-weight="600">φ</text><text x="72" y="29" font-size="11" fill="#7c3aed" font-weight="700">a</text><text x="155" y="54" font-size="11" fill="#0d9488" font-weight="700">b</text><text x="14" y="64" font-size="9" fill="#64748b">O</text><text x="137" y="42" font-size="8.5" fill="#64748b">a·b = 0 ⇔ φ = 90°</text></svg>',
            formula: '$$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\varphi = x_1x_2 + y_1y_2 + z_1z_2, \\quad \\cos\\varphi = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$$',
            text: '<strong>Определение:</strong> число, равное произведению длин векторов на косинус угла между ними. <strong>Свойства:</strong> <em>коммутативность</em> ($\\vec{a}\\cdot\\vec{b} = \\vec{b}\\cdot\\vec{a}$), <em>ассоциативность</em> относительно числа ($(\\lambda\\vec{a})\\cdot\\vec{b} = \\lambda(\\vec{a}\\cdot\\vec{b})$), <em>дистрибутивность</em> ($(\\vec{a}+\\vec{b})\\cdot\\vec{c} = \\vec{a}\\cdot\\vec{c}+\\vec{b}\\cdot\\vec{c}$), <em>скалярный квадрат</em> ($\\vec{a}\\cdot\\vec{a} = |\\vec{a}|^2$). <strong>Геометрический смысл:</strong> длина одного вектора, умноженная на проекцию другого на его направление. Критерий перпендикулярности ненулевых векторов: $\\vec{a} \\perp \\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0$.'
          },
          {
            heading: '4. Векторное произведение и площадь',
            formula: '$$\\vec{a}\\times\\vec{b} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ x_1 & y_1 & z_1 \\\\ x_2 & y_2 & z_2 \\end{vmatrix}, \\quad S_{\\text{пар}} = |\\vec{a}\\times\\vec{b}|, \\; S_{\\triangle} = \\frac{1}{2}|\\vec{a}\\times\\vec{b}|$$',
            text: '<strong>Определение:</strong> вектор $\\vec{c} = \\vec{a}\\times\\vec{b}$, для которого: 1) длина $|\\vec{c}|=|\\vec{a}||\\vec{b}|\\sin\\varphi$; 2) $\\vec{c}\\perp\\vec{a}$ и $\\vec{c}\\perp\\vec{b}$; 3) направление — по правилу правой руки (правая тройка). <strong>Свойства:</strong> антикоммутативность ($\\vec{a}\\times\\vec{b}=-\\vec{b}\\times\\vec{a}$), дистрибутивность, $\\vec{a}\\times\\vec{a}=\\vec{0}$.'
          },
          {
            heading: '5. Смешанное произведение, коллинеарность и компланарность',
            formula: '$$(\\vec{a},\\vec{b},\\vec{c}) = \\begin{vmatrix} a_x & a_y & a_z \\\\ b_x & b_y & b_z \\\\ c_x & c_y & c_z \\end{vmatrix}, \\quad V_{\\text{пар}} = |(\\vec{a},\\vec{b},\\vec{c})|$$',
            text: '<strong>Определение:</strong> скалярное произведение векторного произведения двух векторов на третий: $(\\vec{a},\\vec{b},\\vec{c}) = (\\vec{a}\\times\\vec{b})\\cdot\\vec{c}$ (равно определителю $3\\times 3$ из координат векторов). <strong>Коллинеарность</strong> (лежат на параллельных прямых): координаты пропорциональны или $\\vec{a}\\times\\vec{b}=\\vec{0}$. <strong>Компланарность</strong> (лежат в параллельных плоскостях): $(\\vec{a},\\vec{b},\\vec{c}) = 0$.'
          },
          {
            heading: '6. Прямая на плоскости и расстояние до прямой',
            formula: '$$Ax + By + C = 0, \\quad y = kx + b, \\quad \\operatorname{tg}\\varphi = \\left|\\frac{k_2-k_1}{1+k_1k_2}\\right|, \\quad d = \\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$$',
            text: '<ul class="stack-sm mt-xs"><li><strong>Общее:</strong> $Ax+By+C=0$ ($A,B$ не равны нулю одновременно, нормаль $\\vec{n}=(A;B)$).</li><li><strong>С угловым коэффициентом:</strong> $y=kx+b$ ($k=\\operatorname{tg}\\alpha$, $b$ — пересечение с $Oy$).</li><li><strong>Через точку с угловым коэффициентом:</strong> $y-y_0=k(x-x_0)$.</li><li><strong>Через две точки $M_1, M_2$:</strong> $\\frac{x-x_1}{x_2-x_1}=\\frac{y-y_1}{y_2-y_1}$; <strong>каноническое:</strong> $\\frac{x-x_0}{l}=\\frac{y-y_0}{m}$.</li></ul><div class="mt-xs"><strong>Угол между прямыми</strong> — наименьший (острый) угол $\\varphi\\in[0;\\frac{\\pi}{2}]$ между двумя пересекающимися прямыми (если прямые параллельны, $\\varphi=0$). Находится по формуле $\\operatorname{tg}\\varphi=\\left|\\frac{k_2-k_1}{1+k_1k_2}\\right|$ (при $1+k_1k_2=0$ прямые перпендикулярны) или через нормали $\\cos\\varphi=\\frac{|A_1A_2+B_1B_2|}{\\sqrt{A_1^2+B_1^2}\\sqrt{A_2^2+B_2^2}}$. <strong>Условие параллельности:</strong> $k_1=k_2$ (или $\\frac{A_1}{A_2}=\\frac{B_1}{B_2}$). <strong>Условие перпендикулярности:</strong> $k_1k_2=-1$ (или $A_1A_2+B_1B_2=0$). <strong>Расстояние от точки $M_0(x_0;y_0)$ до прямой</strong> $Ax+By+C=0$ ($A,B$ не $0$ одновременно): $d=\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$ — длина перпендикуляра из $M_0$ на прямую.<br><strong>Применение:</strong> 1) расстояние (модуль гарантирует $d\\ge 0$); 2) проверка принадлежности точки прямой ($d=0 \\iff Ax_0+By_0+C=0$); 3) расстояние между параллельными прямыми $Ax+By+C_1=0$ и $Ax+By+C_2=0$: $d=\\frac{|C_1-C_2|}{\\sqrt{A^2+B^2}}$; 4) уравнение биссектрисы (точки, равноудалённые от двух прямых).</div>'
          },
          {
            heading: '7. Кривые второго порядка и алгоритм построения',
            diagram: '<div class="curves-grid"><div class="curve-tile"><svg viewBox="0 0 120 82" width="120" height="82" class="svg-curve"><line x1="10" y1="44" x2="110" y2="44" stroke="#cbd5e1" stroke-width="1"/><line x1="60" y1="8" x2="60" y2="76" stroke="#cbd5e1" stroke-width="1"/><circle cx="60" cy="44" r="24" fill="#ede9fe" fill-opacity="0.45" stroke="#7c3aed" stroke-width="2"/><line x1="60" y1="44" x2="80" y2="30" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/><circle cx="60" cy="44" r="2.2" fill="#0f172a"/><text x="72" y="33" font-size="9" fill="#0f172a" font-weight="600">R</text><text x="64" y="54" font-size="7.5" fill="#475569">O</text></svg><span class="curve-caption">Окружность</span></div><div class="curve-tile"><svg viewBox="0 0 120 82" width="120" height="82" class="svg-curve"><line x1="8" y1="44" x2="112" y2="44" stroke="#cbd5e1" stroke-width="1"/><line x1="60" y1="8" x2="60" y2="76" stroke="#cbd5e1" stroke-width="1"/><ellipse cx="60" cy="44" rx="38" ry="22" fill="#e0e7ff" fill-opacity="0.45" stroke="#4f46e5" stroke-width="2"/><circle cx="32" cy="44" r="2.4" fill="#e11d48"/><circle cx="88" cy="44" r="2.4" fill="#e11d48"/><text x="27" y="56" font-size="8" fill="#e11d48" font-weight="600">F₁</text><text x="84" y="56" font-size="8" fill="#e11d48" font-weight="600">F₂</text><text x="91" y="40" font-size="8.5" fill="#334155" font-weight="600">a</text><text x="63" y="29" font-size="8.5" fill="#334155" font-weight="600">b</text></svg><span class="curve-caption">Эллипс</span></div><div class="curve-tile"><svg viewBox="0 0 120 82" width="120" height="82" class="svg-curve"><line x1="8" y1="44" x2="112" y2="44" stroke="#cbd5e1" stroke-width="1"/><line x1="60" y1="8" x2="60" y2="76" stroke="#cbd5e1" stroke-width="1"/><line x1="16" y1="14" x2="104" y2="74" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/><line x1="16" y1="74" x2="104" y2="14" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/><path d="M 18 19 Q 48 44 18 69" fill="none" stroke="#0d9488" stroke-width="2"/><path d="M 102 19 Q 72 44 102 69" fill="none" stroke="#0d9488" stroke-width="2"/><circle cx="29" cy="44" r="2.2" fill="#e11d48"/><circle cx="91" cy="44" r="2.2" fill="#e11d48"/><text x="20" y="40" font-size="7.5" fill="#e11d48" font-weight="600">F₁</text><text x="91" y="40" font-size="7.5" fill="#e11d48" font-weight="600">F₂</text></svg><span class="curve-caption">Гипербола</span></div><div class="curve-tile"><svg viewBox="0 0 120 82" width="120" height="82" class="svg-curve"><line x1="8" y1="44" x2="112" y2="44" stroke="#cbd5e1" stroke-width="1"/><line x1="48" y1="8" x2="48" y2="76" stroke="#cbd5e1" stroke-width="1"/><line x1="28" y1="10" x2="28" y2="74" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/><path d="M 96 14 Q 0 44 96 74" fill="none" stroke="#7c3aed" stroke-width="2"/><circle cx="68" cy="44" r="2.4" fill="#e11d48"/><text x="64" y="56" font-size="8" fill="#e11d48" font-weight="600">F</text><text x="12" y="20" font-size="7" fill="#64748b">дир.</text></svg><span class="curve-caption">Парабола</span></div></div>',
            formula: '$$(x-x_0)^2+(y-y_0)^2=R^2, \\quad \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1, \\quad \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1, \\quad y^2=2px$$',
            text: '<ul class="stack-sm mt-xs"><li><strong>Общее уравнение</strong> (без поворота): $Ax^2+Cy^2+Dx+Ey+F=0$.</li><li><strong>Окружность:</strong> точки на расстоянии $R$ от центра $(x_0;y_0)$.</li><li><strong>Эллипс:</strong> сумма расстояний до фокусов $F_{1,2}(\\pm c;0)$ постоянна ($=2a$); $c=\\sqrt{a^2-b^2}$, $\\varepsilon=c/a<1$.</li><li><strong>Гипербола:</strong> модуль разности расстояний до фокусов $F_{1,2}(\\pm c;0)$ постоянен ($=2a$); $c=\\sqrt{a^2+b^2}$, $\\varepsilon=c/a>1$, асимптоты $y=\\pm\\frac{b}{a}x$.</li><li><strong>Парабола ($\\varepsilon=1$):</strong> точки, равноудалённые от фокуса $F$ и директрисы:<div class="callout-line"><div>$y^2=2px$: фокус $F(\\frac{p}{2};\\,0)$, дир. $x=-\\frac{p}{2}$</div><div>$x^2=2py$: фокус $F(0;\\,\\frac{p}{2})$, дир. $y=-\\frac{p}{2}$</div></div></li><li><strong>Построение:</strong> выделить полные квадраты по $x, y$, найти центр/вершину, полуоси/фокусы/асимптоты/директрису и построить по характерным точкам.</li></ul>'
          }
        ]
      },
      {
        id: 'sec-3',
        num: 3,
        badge: '7 тем билетов',
        title: 'Комплексные числа',
        summary: 'Алгебраическая, тригонометрическая и показательная формы, формула Эйлера и Муавра.',
        cards: [
          {
            heading: '1. Алгебраическая форма и сопряжённое число',
            formula: '$$z = a + bi, \\quad i^2 = -1, \\quad \\bar{z} = a - bi$$',
            text: '<strong>Определение:</strong> комплексным числом называется выражение вида $z = a + bi$ (алгебраическая форма), где $a, b \\in \\mathbb{R}$, $i$ — мнимая единица ($i^2 = -1$). $a = \\operatorname{Re} z$ — действительная часть, $b = \\operatorname{Im} z$ — мнимая часть. <strong>Равенство:</strong> $a_1 + b_1 i = a_2 + b_2 i \\iff a_1 = a_2$ и $b_1 = b_2$. Число $\\bar{z} = a - bi$ называется комплексно сопряжённым к $z$.'
          },
          {
            heading: '2. Геометрическая интерпретация: модуль и аргумент',
            diagram: '<svg viewBox="0 0 210 96" width="210" height="96" class="svg-diagram-sm"><defs><marker id="arrAx" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill="#64748b"/></marker><marker id="arrZ" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#4f46e5"/></marker></defs><line x1="20" y1="76" x2="188" y2="76" stroke="#64748b" stroke-width="1.2" marker-end="url(#arrAx)"/><line x1="40" y1="88" x2="40" y2="10" stroke="#64748b" stroke-width="1.2" marker-end="url(#arrAx)"/><line x1="138" y1="76" x2="138" y2="24" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/><line x1="40" y1="24" x2="138" y2="24" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/><line x1="40" y1="76" x2="136" y2="25" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#arrZ)"/><circle cx="138" cy="24" r="3" fill="#4f46e5"/><path d="M 68 76 A 28 28 0 0 0 64 63" fill="none" stroke="#0d9488" stroke-width="1.5"/><text x="72" y="71" font-size="10" fill="#0d9488" font-weight="700">φ</text><text x="82" y="45" font-size="10" fill="#4f46e5" font-weight="700">r = |z|</text><text x="142" y="21" font-size="9.5" fill="#0f172a" font-weight="600">M(a; b)</text><text x="135" y="88" font-size="9" fill="#475569" font-weight="600">a</text><text x="27" y="27" font-size="9" fill="#475569" font-weight="600">b</text><text x="174" y="88" font-size="8.5" fill="#64748b">Re</text><text x="45" y="16" font-size="8.5" fill="#64748b">Im</text></svg>',
            formula: '$$|z| = \\sqrt{a^2 + b^2}, \\quad \\cos\\varphi = \\frac{a}{|z|}, \\; \\sin\\varphi = \\frac{b}{|z|}, \\; \\operatorname{tg}\\varphi = \\frac{b}{a} \\; (a \\ne 0)$$',
            text: 'Пусть $z = a + bi$ ($a, b \\in \\mathbb{R}$) изображается точкой $M(a;b)$ или радиус-вектором $\\vec{OM}$ на комплексной плоскости ($Ox$ — $\\operatorname{Re}$, $Oy$ — $\\operatorname{Im}$).<ul class="stack-sm mt-xs"><li><strong>Модуль $|z|$</strong> — расстояние от $(0;0)$ до точки $M(a;b)$ (геометрически — длина вектора $\\vec{OM}$). Всегда $|z|\\ge 0$, причём $|z|=0$ только при $z=0$.</li><li><strong>Аргумент $\\arg z = \\varphi$</strong> — угол (в радианах) между $+Ox$ и $\\vec{OM}$, отсчитываемый против часовой стрелки; определяется по формулам выше с учётом четверти.</li><li><strong>Формы:</strong> тригонометрическая $z=|z|(\\cos\\varphi+i\\sin\\varphi)$, показательная $z=|z|e^{i\\varphi}$.</li><li><strong>Сопряжённые</strong> $z=a+bi$ и $\\bar{z}=a-bi$ симметричны относительно оси $Ox$.</li></ul>'
          },
          {
            heading: '3. Действия в алгебраической форме',
            formula: '$$(a+bi)(c+di) = (ac-bd)+(ad+bc)i, \\quad \\frac{a+bi}{c+di} = \\frac{(a+bi)(c-di)}{c^2+d^2}$$',
            text: 'Сложение и вычитание: $(a+bi)\\pm(c+di) = (a\\pm c)+(b\\pm d)i$. Умножение — по правилам алгебры с заменой $i^2 = -1$. При делении числитель и знаменатель домножают на сопряжённое знаменателю $\\bar{z}_2 = c - di$, чтобы в знаменателе получить $c^2 + d^2$.'
          },
          {
            heading: '4. Тригонометрическая форма и переход к ней',
            formula: '$$z = r(\\cos\\varphi + i\\sin\\varphi), \\quad \\cos\\varphi = \\frac{a}{r}, \\; \\sin\\varphi = \\frac{b}{r}, \\; \\operatorname{tg}\\varphi = \\frac{b}{a} \\; (a\\ne 0)$$',
            text: 'Где $r = |z| = \\sqrt{a^2+b^2}$ — модуль комплексного числа, $\\varphi = \\arg z$ — аргумент (угол между $+Ox$ и радиус-вектором точки $z$). <strong>Переход от $z = a + bi$ к тригонометрической форме:</strong><ol class="compact-ol"><li>Найти модуль: $r = \\sqrt{a^2 + b^2}$.</li><li>Найти аргумент $\\varphi$ из соотношений $\\cos\\varphi = \\frac{a}{r}$, $\\sin\\varphi = \\frac{b}{r}$, $\\operatorname{tg}\\varphi = \\frac{b}{a}$ ($a\\ne 0$) с учётом четверти:</li></ol><div class="mini-grid-3 mt-sm"><div class="mini-card"><span class="accent-violet">I, IV четв.</span><br>$\\varphi = \\operatorname{arctg}\\!\\left(\\frac{b}{a}\\right)$</div><div class="mini-card"><span class="accent-violet">II четв.</span><br>$\\varphi = \\pi + \\operatorname{arctg}\\!\\left(\\frac{b}{a}\\right)$</div><div class="mini-card"><span class="accent-violet">III четв.</span><br>$\\varphi = -\\pi + \\operatorname{arctg}\\!\\left(\\frac{b}{a}\\right)$</div></div>'
          },
          {
            heading: '5. Показательная форма и формула Эйлера',
            formula: '$$e^{i\\varphi} = \\cos\\varphi + i\\sin\\varphi, \\quad z = r e^{i\\varphi}$$',
            text: '<strong>Показательная форма:</strong> $z = r e^{i\\varphi}$, где $r=|z|$ — модуль, $\\varphi=\\arg z$ — аргумент (всегда в радианах). Связь с тригонометрической формой $z=r(\\cos\\varphi+i\\sin\\varphi)$ задаёт <strong>формула Эйлера:</strong> $e^{i\\varphi}=\\cos\\varphi+i\\sin\\varphi$.'
          },
          {
            heading: '6. Действия в тригонометрической и показательной формах',
            formula: '$$z_1 z_2 = r_1 r_2 e^{i(\\varphi_1+\\varphi_2)}, \\quad z^n = r^n(\\cos n\\varphi + i\\sin n\\varphi)$$',
            text: '<ul class="stack-md mt-xs"><li><strong>Умножение:</strong> модули перемножаются, аргументы складываются:<br><span class="sub-formula">$z_1 z_2 = r_1 r_2(\\cos(\\varphi_1+\\varphi_2)+i\\sin(\\varphi_1+\\varphi_2))$</span></li><li><strong>Деление:</strong> модули делятся, аргументы вычитаются:<br><span class="sub-formula">$\\frac{z_1}{z_2} = \\frac{r_1}{r_2}(\\cos(\\varphi_1-\\varphi_2)+i\\sin(\\varphi_1-\\varphi_2))$</span></li><li><strong>Степень (Муавр):</strong> модуль в степень $n$, аргумент умножается на $n$.</li><li><strong>Корень $n$-й степени ($k=0,\\dots,n-1$):</strong><br><span class="sub-formula">$\\sqrt[n]{z} = \\sqrt[n]{r}\\left(\\cos\\frac{\\varphi+2\\pi k}{n} + i\\sin\\frac{\\varphi+2\\pi k}{n}\\right)$</span></li></ul>'
          }
        ]
      },
      {
        id: 'sec-4',
        num: 4,
        badge: '19 тем билетов',
        title: 'Основы математического анализа',
        summary: 'Пределы, непрерывность, производные, интегралы, функции нескольких переменных, двойные интегралы и числовые ряды.',
        cards: [
          {
            heading: '1. Числовые последовательности и предел функции',
            formula: '$$\\lim_{n\\to\\infty} a_n = A \\iff \\forall\\varepsilon>0\\;\\exists N: \\forall n>N \\Rightarrow |a_n - A| < \\varepsilon$$',
            text: '<strong>Числовая последовательность</strong> — функция, заданная на множестве натуральных чисел ($a_n = f(n),\\; n \\in \\mathbb{N}$). <strong>Предел функции (по Коши):</strong> $\\lim_{x\\to x_0} f(x) = L$, если $\\forall\\varepsilon>0\\;\\exists\\delta>0: 0<|x-x_0|<\\delta \\Rightarrow |f(x)-L|<\\varepsilon$ (аналогично при $x\\to\\infty$). <ul class="stack-sm mt-xs"><li><strong>Свойства предела:</strong> единственность; локальная ограниченность; арифметические ($\\lim(f\\pm g)=A\\pm B$, $\\lim(f\\cdot g)=AB$, $\\lim(f/g)=A/B$ при $B\\ne 0$, $\\lim(cf)=cA$); <em>переход к пределу в неравенствах</em> ($f\\le g \\Rightarrow \\lim f\\le\\lim g$).</li><li><strong>Теорема о двух милиционерах (сжатой функции):</strong> если $f(x)\\le h(x)\\le g(x)$ и $\\lim f=\\lim g=L$, то $\\lim h=L$ (аналогично для последовательностей $a_n\\le c_n\\le b_n$).</li><li><strong>Правила вычисления:</strong> подстановка (для непрерывных функций); раскрытие $\\frac{0}{0}$ (множители, сопряжённое, Лопиталь) и $\\frac{\\infty}{\\infty}$ (старшая степень, Лопиталь); замечательные пределы: $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$, $\\lim_{x\\to\\infty}(1+\\frac{1}{x})^x = \\lim_{x\\to 0}(1+x)^{1/x} = e$.</li></ul>'
          },
          {
            heading: '2. Замечательные пределы и неопределённости',
            formula: '$$\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1, \\quad \\lim_{x\\to\\infty}\\left(1 + \\frac{1}{x}\\right)^x = e \\approx 2{,}718$$',
            text: 'Виды неопределённостей: $\\frac{0}{0}, \\frac{\\infty}{\\infty}, \\infty-\\infty, 0\\cdot\\infty, 1^\\infty, 0^0, \\infty^0$. Способы раскрытия: разложение на множители, умножение на сопряжённое выражение, деление на старшую степень $x$, замечательные пределы (1-й для $\\frac{0}{0}$ с тригонометрией, 2-й для $1^\\infty$) и правило Лопиталя.'
          },
          {
            heading: '3. Односторонние пределы, непрерывность и разрывы',
            formula: '$$\\lim_{x\\to x_0-0} f(x) = \\lim_{x\\to x_0+0} f(x) = f(x_0)$$',
            text: '<strong>Односторонние пределы:</strong> <em>левый</em> $f(x_0-0)=\\lim_{x\\to x_0-0}f(x)$ ($x<x_0$) и <em>правый</em> $f(x_0+0)=\\lim_{x\\to x_0+0}f(x)$ ($x>x_0$). Общий предел существует $\\iff$ они конечны и равны (а при равенстве ещё и $f(x_0)$ функция <strong>непрерывна</strong> в $x_0$). <strong>Точки разрыва:</strong>  <strong>устранимый</strong> (пределы конечны и равны, но $\\ne f(x_0)$), <strong>I рода (скачок)</strong> (конечны, но не равны), <strong>II рода</strong> (хотя бы один предел бесконечен или не существует).'
          },
          {
            heading: '4. Производная: смысл и таблица производных',
            formula: '$$f\'(x_0) = \\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x} = k = \\operatorname{tg}\\alpha$$',
            text: '<strong>Определение:</strong> предел отношения приращения функции к приращению аргумента при $\\Delta x\\to 0$. Геом. смысл: угловой коэффициент касательной; физ.: скорость $v(t)=s\'(t)$.<div class="ref-grid-2"><div>$(C)\'=0$</div><div>$(\\ln x)\'=\\frac{1}{x}$</div><div>$(x^n)\'=nx^{n-1}$</div><div>$(\\sin x)\'=\\cos x$</div><div>$(e^x)\'=e^x$</div><div>$(\\cos x)\'=-\\sin x$</div><div>$(a^x)\'=a^x\\ln a$</div><div>$(\\operatorname{tg} x)\'=\\frac{1}{\\cos^2 x}$</div></div>'
          },
          {
            heading: '5. Правила дифференцирования, сложная функция и Лопиталь',
            formula: '$$(uv)\'=u\'v+uv\', \\quad \\left(\\frac{u}{v}\\right)\'=\\frac{u\'v-uv\'}{v^2}, \\quad [f(u(x))]\' = f\'_u\\cdot u\'_x$$',
            text: 'Также $(u\\pm v)\'=u\'\\pm v\'$ и $(Cu)\'=Cu\'$. <strong>Правило Лопиталя:</strong> если $f, g$ дифференцируемы, $g\'(x)\\ne 0$ в окрестности $x_0$ и есть неопределённость $\\frac{0}{0}$ или $\\frac{\\infty}{\\infty}$, то $\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f\'(x)}{g\'(x)}$ (дифференцируются отдельно числитель и знаменатель!).'
          },
          {
            heading: '6. Дифференциал и производные высших порядков',
            formula: '$$dy = f\'(x)\\,dx, \\quad f(x_0+\\Delta x) \\approx f(x_0) + f\'(x_0)\\Delta x, \\quad d^2 y = f\'\'(x)(dx)^2$$',
            text: '<strong>Дифференциал</strong> $dy=f\'(x)\\,dx$ — главная линейная часть приращения функции; при малых $\\Delta x$ даёт формулу приближённых вычислений $f(x_0+\\Delta x)\\approx f(x_0)+f\'(x_0)\\Delta x$. <strong>Производная $n$-го порядка</strong> определяется рекуррентно: $f^{(n)}(x)=(f^{(n-1)}(x))\'$, а дифференциал 2-го порядка — $d^2y=f\'\'(x)\\,(dx)^2$.'
          },
          {
            heading: '7. Неопределённый интеграл и методы вычисления',
            formula: '$$\\int f(x)\\,dx = F(x) + C, \\quad \\int u\\,dv = uv - \\int v\\,du$$',
            text: '<strong>Определение:</strong> множество всех первообразных данной функции ($F\'(x)=f(x)$). <strong>Свойства:</strong> линейность, $(\\int f\\,dx)\'=f$.<div class="ref-grid-2-sm"><div>$\\int dx = x+C$</div><div>$\\int\\sin x\\,dx = -\\cos x+C$</div><div>$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}+C$ ($n\\ne -1$)</div><div>$\\int\\cos x\\,dx = \\sin x+C$</div><div>$\\int\\frac{dx}{x} = \\ln|x|+C$</div><div>$\\int\\frac{dx}{\\cos^2 x} = \\operatorname{tg} x+C$</div><div>$\\int e^x\\,dx = e^x+C$</div><div>$\\int\\frac{dx}{\\sin^2 x} = -\\operatorname{ctg} x+C$</div><div class="span-2">$\\int a^x\\,dx = \\frac{a^x}{\\ln a}+C$</div></div><ul class="compact-list mt-sm"><li><strong>Замена переменной:</strong> подстановка $t=\\psi(x),\\; dt=\\psi\'(x)\\,dx$ сводит интеграл к табличному (после интегрирования — обязательный возврат к $x$).</li><li><strong>По частям</strong> ($\\int u\\,dv=uv-\\int v\\,du$): применяют для $P(x)\\cdot e^x/\\sin x/\\cos x$ и $\\ln x,\\; \\arcsin x,\\; \\operatorname{arctg} x$.</li></ul>'
          },
          {
            heading: '8. Определённый и несобственный интегралы',
            diagram: '<svg viewBox="0 0 210 86" width="210" height="86" class="svg-diagram-sm"><defs><marker id="arrI" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill="#64748b"/></marker></defs><path d="M 52 70 L 52 44 Q 95 10 154 28 L 154 70 Z" fill="#7c3aed" fill-opacity="0.16"/><line x1="16" y1="70" x2="196" y2="70" stroke="#64748b" stroke-width="1.2" marker-end="url(#arrI)"/><line x1="28" y1="80" x2="28" y2="10" stroke="#64748b" stroke-width="1.2" marker-end="url(#arrI)"/><line x1="52" y1="44" x2="52" y2="70" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3,2"/><line x1="154" y1="28" x2="154" y2="70" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3,2"/><path d="M 32 54 Q 95 6 178 36" fill="none" stroke="#7c3aed" stroke-width="2.2"/><text x="96" y="54" font-size="12" fill="#6d28d9" font-weight="700">S</text><text x="48" y="81" font-size="9.5" fill="#334155" font-weight="600">a</text><text x="150" y="81" font-size="9.5" fill="#334155" font-weight="600">b</text><text x="158" y="23" font-size="9" fill="#6d28d9" font-weight="600">y = f(x)</text></svg>',
            formula: '$$\\int_a^b f(x)\\,dx = F(b) - F(a), \\quad \\int_a^{+\\infty} f(x)\\,dx = \\lim_{b\\to+\\infty}\\int_a^b f(x)\\,dx$$',
            text: '<ul class="stack-sm mt-xs"><li><strong>Определённый интеграл:</strong> предел интегральных сумм $\\lim \\sum f(\\xi_i)\\Delta x_i$ на $[a;b]$; при $f(x)\\ge 0$ равен площади под кривой. <strong>Свойства:</strong> линейность, $\\int_a^a=0$, перестановка пределов меняет знак, аддитивность $\\int_a^b=\\int_a^c+\\int_c^b$. <strong>Методы:</strong> Ньютон — Лейбниц, замена (пересчитать пределы $u_1=\\varphi(a),\\; u_2=\\varphi(b)$) и по частям: $\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du$.</li><li><strong>Несобственный интеграл:</strong> $\\int_a^{+\\infty} f(x)\\,dx = \\lim_{b\\to+\\infty}\\int_a^b f(x)\\,dx$; конечный предел означает сходимость, иначе — расходимость.</li><li><strong>Эталон:</strong> $\\int_1^{+\\infty}\\frac{dx}{x^p}$ — сход. при $p>1$, расх. при $p\\le 1$.</li><li><strong>Приложения:</strong> площадь криволинейной трапеции $S = \\int_a^b f(x)\\,dx$, путь, работа.</li></ul>'
          },
          {
            heading: '9. Функции нескольких переменных и двойные интегралы',
            formula: '$$dz = \\frac{\\partial z}{\\partial x}dx + \\frac{\\partial z}{\\partial y}dy, \\quad \\iint_D f(x,y)\\,dx\\,dy = \\int_a^b dx \\int_{y_1(x)}^{y_2(x)} f(x,y)\\,dy$$',
            text: '<ul class="stack-sm mt-xs"><li><strong>ФНП:</strong> <em>область определения</em> $z=f(x,y)$ — множество точек $(x;y)$ плоскости, где выражение имеет смысл. Предел одинаков по любому пути $(x,y)\\to(x_0,y_0)$; непрерывность — $\\lim f(x,y)=f(x_0,y_0)$. $z\'_x$ берут по $x$ при $y=\\text{const}$; высшие: $z\'\'_{xx}, z\'\'_{xy}, z\'\'_{yx}, z\'\'_{yy}$ ($z\'\'_{xy}=z\'\'_{yx}$), полный дифференциал 2-го порядка $d^2z=z\'\'_{xx}dx^2+2z\'\'_{xy}dx\\,dy+z\'\'_{yy}dy^2$.</li><li><strong>Двойной интеграл</strong> — предел интегральных сумм $\\iint_D f(x,y)\\,dx\\,dy$; <strong>повторный интеграл</strong> — последовательное вычисление одномерных интегралов (изнутри наружу) (в полярных: $dx\\,dy=r\\,dr\\,d\\varphi$). <strong>Применения:</strong> площадь $S=\\iint_D dx\\,dy$, объём $V=\\iint_D f\\,dx\\,dy$, масса $M=\\iint_D \\gamma\\,dx\\,dy$.</li><li><strong>Линейность:</strong> $\\iint_D(f\\pm g)=\\iint_D f\\pm\\iint_D g$, $\\iint_D Cf=C\\iint_D f$.</li><li><strong>Аддитивность:</strong> $\\iint_{D_1\\cup D_2} f = \\iint_{D_1} f + \\iint_{D_2} f$.</li></ul>'
          },
          {
            heading: '10. Числовые ряды и признаки сходимости',
            formula: '$$\\lim_{n\\to\\infty} u_n = 0, \\qquad \\sum_{n=1}^{\\infty} \\frac{1}{n^p} \\; (p > 1 \\text{ — сходится})$$',
            text: '<ul class="stack-sm mt-xs"><li><strong>Определение:</strong> сумма $\\sum_{n=1}^{\\infty} u_n = u_1 + u_2 + \\dots$; частичная сумма $S_n = \\sum_{k=1}^{n} u_k$. Ряд сходится, если $\\lim_{n\\to\\infty} S_n = S$ конечен. <strong>Свойство:</strong> отбрасывание конечного числа членов не влияет на сходимость. <strong>Необходимый признак:</strong> $\\lim u_n = 0$.</li><li><strong>Даламбер:</strong> $D=\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}$ ($D<1$ сход., $D>1$ расх.).</li><li><strong>Радик. Коши:</strong> $L=\\lim_{n\\to\\infty}\\sqrt[n]{u_n}$ ($L<1$ сход., $L>1$ расх.).</li><li><strong>Интегр. Коши:</strong> сравнивают с $\\int_1^{+\\infty} f(x)\\,dx$.</li><li><strong>Ряд Дирихле:</strong> $\\sum \\frac{1}{n^p}$ ($p>1$ сход., $p\\le 1$ расх.).</li><li><strong>Знакочередующиеся</strong> $\\sum(-1)^{n-1}b_n$: по <em>признаку Лейбница</em> сходятся, если $b_n$ убывает и $\\lim b_n=0$. <em>Абсолютная сходимость</em> — сходится $\\sum|u_n|$; <em>условная</em> — сходится сам ряд, но расходится $\\sum|u_n|$.</li></ul>'
          },
          {
            heading: '11. Функциональные ряды и дифференциальные уравнения',
            formula: '$$g(y)\\,dy = f(x)\\,dx, \\quad y\'+p(x)y = q(x), \\quad ay\'\'+by\'+cy = 0$$',
            text: '<ul class="stack-sm mt-xs"><li><strong>Функциональные последовательности и ряды:</strong> члены зависят от $x$ ($u_n(x)$); <em>область сходимости</em> — множество $x$, при которых числовой ряд сходится (напр., степенной ряд $\\sum c_n(x-x_0)^n$).</li><li><strong>Дифференциальное уравнение (ОДУ)</strong> связывает $x, y$ и производные $y\', y\'\',\\dots$; <em>порядок</em> — порядок старшей производной. <strong>Общее решение</strong> содержит константу $C$, <strong>частное</strong> находится по начальным условиям (задача Коши).</li><li><strong>ОДУ 1-го порядка:</strong> <em>с разделяющимися переменными</em> ($g(y)\\,dy=f(x)\\,dx$ — интегрируют обе части); <em>линейное</em> ($y\'+p(x)y=q(x)$ — подстановка $y=uv$ или вариация постоянной).</li><li><strong>ОДУ 2-го и высших порядков:</strong> решают понижением порядка, а линейные однородные с постоянными коэффициентами ($ay\'\'+by\'+cy=0$) — через характеристическое уравнение $a\\lambda^2+b\\lambda+c=0$.</li></ul>'
          }
        ]
      }
    ];

const PRACTICE_GUIDES = [
  {
    "id": "psec-1",
    "num": 1,
    "badge": "6 алгоритмов · Билеты 1–3, 7–9, 13–15, 19–21, 25–27, 31–33, 37–39",
    "title": "Практикум: Линейная алгебра",
    "summary": "Пошаговые алгоритмы решения матриц, определителей, обратной матрицы, метода Крамера и метода Гаусса.",
    "cards": [
      {
        "heading": "1. Линейные операции и умножение матриц",
        "steps": [
          "Для $2A - B$ сначала умножьте <strong>каждый элемент</strong> матрицы $A$ на $2$, затем поэлементно вычтите $B$.",
          "Для $A \\cdot B$: элемент $c_{ij}$ равен сумме произведений элементов <strong>$i$-й строки $A$</strong> на <strong>$j$-й столбец $B$</strong>.",
          "Помните: порядок важен — в общем случае $AB \\ne BA$."
        ],
        "formula": "$$(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j}$$",
        "example": "Строка $(2,\\,1)$ на столбец $(0,\\,2)^T$: $2\\cdot 0 + 1\\cdot 2 = 2$.",
        "workedExample": "<div class=\"stack-sm\"><div class=\"math-scroll\">$$A=\\begin{pmatrix}1&2\\\\0&3\\end{pmatrix},\\quad B=\\begin{pmatrix}2&0\\\\1&1\\end{pmatrix}$$</div><div><strong>1. Находим $2A$ (каждый элемент × 2):</strong></div><div class=\"math-scroll\">$$2A=\\begin{pmatrix}2&4\\\\0&6\\end{pmatrix}$$</div><div><strong>2. Вычитаем $B$ поэлементно:</strong></div><div class=\"math-scroll\">$$2A-B=\\begin{pmatrix}2-2&4-0\\\\0-1&6-1\\end{pmatrix}=\\begin{pmatrix}0&4\\\\-1&5\\end{pmatrix}$$</div><div><strong>3. Пример умножения $A\\cdot B$ (строка × столбец):</strong></div><div>$(AB)_{11} = 1\\cdot 2 + 2\\cdot 1 = 2 + 2 = 4$</div><div>$(AB)_{12} = 1\\cdot 0 + 2\\cdot 1 = 0 + 2 = 2$</div></div>",
        "legend": "$c_{ij}$ — элемент на пересечении $i$-й строки и $j$-го столбца.",
        "goal": "получить новую матрицу по правилам умножения на число, вычитания или «строка × столбец».",
        "intro": "Матрица — это просто таблица чисел. Складывать и вычитать можно только таблицы одинакового размера — ячейка с ячейкой. А вот умножают матрицы не поэлементно, а <strong>строку первой на столбец второй</strong> (как сумму произведений)."
      },
      {
        "heading": "2. Определитель 3×3 (правило треугольников / Саррюса)",
        "diagram": "<div class=\"sarrus-grid\"><div class=\"sarrus-tile\"><svg viewBox=\"0 0 120 110\" width=\"120\" height=\"110\" class=\"svg-sarrus\"><line x1=\"25\" y1=\"22\" x2=\"95\" y2=\"88\" stroke=\"#0d9488\" stroke-width=\"2.5\"/><polygon points=\"60,22 95,55 25,88\" fill=\"#0d9488\" fill-opacity=\"0.12\" stroke=\"#0d9488\" stroke-width=\"1.6\"/><polygon points=\"25,55 60,88 95,22\" fill=\"#0d9488\" fill-opacity=\"0.12\" stroke=\"#0d9488\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><line x1=\"12\" y1=\"10\" x2=\"12\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"108\" y1=\"10\" x2=\"108\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.8\"/><circle cx=\"25\" cy=\"22\" r=\"5\" fill=\"#0f766e\"/><circle cx=\"60\" cy=\"22\" r=\"5\" fill=\"#0f766e\"/><circle cx=\"95\" cy=\"22\" r=\"5\" fill=\"#0f766e\"/><circle cx=\"25\" cy=\"55\" r=\"5\" fill=\"#0f766e\"/><circle cx=\"60\" cy=\"55\" r=\"5\" fill=\"#0f766e\"/><circle cx=\"95\" cy=\"55\" r=\"5\" fill=\"#0f766e\"/><circle cx=\"25\" cy=\"88\" r=\"5\" fill=\"#0f766e\"/><circle cx=\"60\" cy=\"88\" r=\"5\" fill=\"#0f766e\"/><circle cx=\"95\" cy=\"88\" r=\"5\" fill=\"#0f766e\"/></svg><span class=\"sarrus-plus\">Со знаком «+» (главная)</span></div><div class=\"sarrus-tile\"><svg viewBox=\"0 0 120 110\" width=\"120\" height=\"110\" class=\"svg-sarrus\"><line x1=\"95\" y1=\"22\" x2=\"25\" y2=\"88\" stroke=\"#e11d48\" stroke-width=\"2.5\"/><polygon points=\"60,22 25,55 95,88\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><polygon points=\"95,55 60,88 25,22\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><line x1=\"12\" y1=\"10\" x2=\"12\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"108\" y1=\"10\" x2=\"108\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.8\"/><circle cx=\"25\" cy=\"22\" r=\"5\" fill=\"#be123c\"/><circle cx=\"60\" cy=\"22\" r=\"5\" fill=\"#be123c\"/><circle cx=\"95\" cy=\"22\" r=\"5\" fill=\"#be123c\"/><circle cx=\"25\" cy=\"55\" r=\"5\" fill=\"#be123c\"/><circle cx=\"60\" cy=\"55\" r=\"5\" fill=\"#be123c\"/><circle cx=\"95\" cy=\"55\" r=\"5\" fill=\"#be123c\"/><circle cx=\"25\" cy=\"88\" r=\"5\" fill=\"#be123c\"/><circle cx=\"60\" cy=\"88\" r=\"5\" fill=\"#be123c\"/><circle cx=\"95\" cy=\"88\" r=\"5\" fill=\"#be123c\"/></svg><span class=\"sarrus-minus\">Со знаком «–» (побочная)</span></div></div>",
        "steps": [
          "Сложите со знаком <strong>«+»</strong> главную диагональ и два треугольника с основаниями, параллельными ей.",
          "Вычтите (со знаком <strong>«–»</strong>) побочную диагональ и два параллельных ей треугольника.",
          "Для самопроверки можно приписать справа первые 2 столбца и сложить 3 нисходящие диагонали минус 3 восходящие."
        ],
        "formula": "$$\\det A = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33}$$",
        "example": "Внимательно следите за минусами при перемножении отрицательных элементов.",
        "workedExample": "<div class=\"stack-sm\"><div class=\"math-scroll\">$$\\det A = \\begin{vmatrix}1&0&2\\\\-1&3&1\\\\0&2&1\\end{vmatrix}$$</div><div><strong>1. Со знаком «+» (главная диаг. и 2 треугольника):</strong></div><div>$1\\cdot 3\\cdot 1 + 0\\cdot 1\\cdot 0 + 2\\cdot(-1)\\cdot 2 = 3 + 0 - 4 = \\mathbf{-1}$</div><div><strong>2. Со знаком «–» (побочная диаг. и 2 треугольника):</strong></div><div>$2\\cdot 3\\cdot 0 + 0\\cdot(-1)\\cdot 1 + 1\\cdot 1\\cdot 2 = 0 + 0 + 2 = \\mathbf{2}$</div><div><strong>3. Вычитаем («+» минус «–»):</strong></div><div>$\\det A = -1 - 2 = \\mathbf{-3}$.</div></div>",
        "legend": "$\\det A$ — определитель матрицы $A$ (число, вычисляемое из её элементов).",
        "goal": "свести таблицу чисел $3\\times 3$ к одному числу $\\det A$ (определителю матрицы).",
        "intro": "Определитель — это одно число, которое считают из квадратной таблицы чисел (нужно, например, для решения систем уравнений). Для таблицы $3\\times 3$ удобно «правило треугольников»: три произведения берём с «+» и три с «–»."
      },
      {
        "heading": "3. Разложение определителя det A по строке (столбцу)",
        "steps": [
          "Выберите строку или столбец (удобнее ту, где больше нулей). <strong>$\\det A$</strong> — определитель квадратной матрицы $A$ (число).",
          "Определите знаки по <strong>шахматной таблице</strong> алгебраических дополнений:<div class=\"inline-row\"><table class=\"sign-table\"><tr><td class=\"sign-plus\">+</td><td class=\"sign-minus\">−</td><td class=\"sign-plus\">+</td></tr><tr><td class=\"sign-minus\">−</td><td class=\"sign-plus\">+</td><td class=\"sign-minus\">−</td></tr><tr><td class=\"sign-plus\">+</td><td class=\"sign-minus\">−</td><td class=\"sign-plus\">+</td></tr></table><span class=\"muted-text\">Знак определяется формулой<br>$(-1)^{i+j}$, где $i$ — строка, $j$ — столбец.</span></div>",
          "Для каждого элемента $a_{ij}$ мысленно <strong>вычеркните $i$-ю строку и $j$-й столбец</strong> — оставшаяся матрица $2\\times 2$ даёт <strong>минор $M_{ij}$</strong>.",
          "Вычислите алгебраические дополнения $A_{ij} = (-1)^{i+j} M_{ij}$ и подставьте их в формулу разложения."
        ],
        "formula": "$$\\det A = a_{21}A_{21} + a_{22}A_{22} + a_{23}A_{23}$$",
        "example": "Если элемент равен $0$ (как $a_{21}=0$), его слагаемое $a_{21}A_{21}$ сразу обнуляется — минор $M_{21}$ можно даже не считать!",
        "workedExample": "<div class=\"stack-lg\"><div>Вычислим $\\det A$ (определитель матрицы $A$), разложив по <strong>2-й строке</strong> ($a_{21}=0,\\; a_{22}=4,\\; a_{23}=-1$):</div><div class=\"math-scroll\">$$A = \\begin{pmatrix}2&1&3\\\\0&4&-1\\\\1&0&2\\end{pmatrix}$$</div><div class=\"step-label\">1. Находим миноры $M_{2j}$ (красным зачёркнуты удаляемые строка и столбец):</div><div class=\"mini-grid-3 gap-md\"><div class=\"minor-box\"><div class=\"minor-title\">$M_{21}$ (без 2-й стр., 1-го ст.)</div><table class=\"minor-table\"><tr><td class=\"cell-cut\">2</td><td class=\"cell-keep\">1</td><td class=\"cell-keep\">3</td></tr><tr><td class=\"cell-cut\">0</td><td class=\"cell-cut\">4</td><td class=\"cell-cut\">-1</td></tr><tr><td class=\"cell-cut\">1</td><td class=\"cell-keep\">0</td><td class=\"cell-keep\">2</td></tr></table><div class=\"text-small\">$\\begin{vmatrix}1&3\\\\0&2\\end{vmatrix} = 2-0 = \\mathbf{2}$</div></div><div class=\"minor-box\"><div class=\"minor-title\">$M_{22}$ (без 2-й стр., 2-го ст.)</div><table class=\"minor-table\"><tr><td class=\"cell-keep\">2</td><td class=\"cell-cut\">1</td><td class=\"cell-keep\">3</td></tr><tr><td class=\"cell-cut\">0</td><td class=\"cell-cut\">4</td><td class=\"cell-cut\">-1</td></tr><tr><td class=\"cell-keep\">1</td><td class=\"cell-cut\">0</td><td class=\"cell-keep\">2</td></tr></table><div class=\"text-small\">$\\begin{vmatrix}2&3\\\\1&2\\end{vmatrix} = 4-3 = \\mathbf{1}$</div></div><div class=\"minor-box\"><div class=\"minor-title\">$M_{23}$ (без 2-й стр., 3-го ст.)</div><table class=\"minor-table\"><tr><td class=\"cell-keep\">2</td><td class=\"cell-keep\">1</td><td class=\"cell-cut\">3</td></tr><tr><td class=\"cell-cut\">0</td><td class=\"cell-cut\">4</td><td class=\"cell-cut\">-1</td></tr><tr><td class=\"cell-keep\">1</td><td class=\"cell-keep\">0</td><td class=\"cell-cut\">2</td></tr></table><div class=\"text-small\">$\\begin{vmatrix}2&1\\\\1&0\\end{vmatrix} = 0-1 = \\mathbf{-1}$</div></div></div><div class=\"step-label\">2. Алгебраические дополнения $A_{ij} = (-1)^{i+j} M_{ij}$:</div><ul class=\"compact-list\"><li>$A_{21} = (-1)^{2+1} \\cdot M_{21} = (-1) \\cdot 2 = \\mathbf{-2}$</li><li>$A_{22} = (-1)^{2+2} \\cdot M_{22} = (+1) \\cdot 1 = \\mathbf{1}$</li><li>$A_{23} = (-1)^{2+3} \\cdot M_{23} = (-1) \\cdot (-1) = \\mathbf{1}$</li></ul><div class=\"step-label\">3. Подставляем в формулу разложения по 2-й строке:</div><div class=\"result-box\">$$\\det A = a_{21}A_{21} + a_{22}A_{22} + a_{23}A_{23}$$$$\\det A = 0\\cdot(-2) + 4\\cdot 1 + (-1)\\cdot 1 = 0 + 4 - 1 = \\mathbf{3}$$</div></div>",
        "legend": "$\\det A$ — определитель матрицы $A$; $a_{ij}$ — элемент $i$-й строки, $j$-го столбца; $M_{ij}$ — минор (определитель $2\\times 2$ без $i$-й строки и $j$-го столбца); $A_{ij} = (-1)^{i+j} M_{ij}$ — алгебраическое дополнение.",
        "goal": "свести определитель $3\\times 3$ к простым определителям $2\\times 2$ и получить число $\\det A$.",
        "intro": "Разложение по строке — способ свести большой определитель $3\\times 3$ к нескольким маленьким $2\\times 2$ (их считать легко: «крест-накрест»). Выгодно выбирать строку, где есть нули — тогда часть действий сразу пропадает."
      },
      {
        "heading": "4. Обратная матрица 2×2 с проверкой",
        "steps": [
          "Найдите определитель $\\det A = ad - bc$. Если $\\det A = 0$ — обратной матрицы нет.",
          "Для матрицы $2\\times 2$ работает быстрый приём: <strong>поменяйте местами $a$ и $d$</strong>, у $b$ и $c$ <strong>поменяйте знаки</strong>.",
          "Разделите полученную матрицу на $\\det A$ и выполните проверку $A \\cdot A^{-1} = E$."
        ],
        "formula": "$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$",
        "example": "Если $A=\\begin{pmatrix}2&1\\\\3&2\\end{pmatrix}$, то $\\det A = 1$ и $A^{-1}=\\begin{pmatrix}2&-1\\\\-3&2\\end{pmatrix}$.",
        "workedExample": "<div class=\"stack-md\"><div>Дана матрица:</div><div class=\"math-scroll\">$$A = \\begin{pmatrix}3&1\\\\5&2\\end{pmatrix}$$</div><div><strong>1. Определитель:</strong> $\\det A = 3\\cdot 2 - 1\\cdot 5 = 6 - 5 = 1 \\ne 0$ (обратная существует).</div><div><strong>2. Меняем $3\\leftrightarrow 2$ и знаки у $1, 5$, делим на $\\det A$:</strong></div><div class=\"math-scroll\">$$A^{-1} = \\frac{1}{1}\\begin{pmatrix}2&-1\\\\-5&3\\end{pmatrix} = \\begin{pmatrix}2&-1\\\\-5&3\\end{pmatrix}$$</div><div><strong>3. Проверка $A \\cdot A^{-1} = E$:</strong></div><div class=\"result-box\">$$\\begin{pmatrix}3&1\\\\5&2\\end{pmatrix}\\begin{pmatrix}2&-1\\\\-5&3\\end{pmatrix} = \\begin{pmatrix}6-5&-3+3\\\\10-10&-5+6\\end{pmatrix} = \\begin{pmatrix}1&0\\\\0&1\\end{pmatrix} = E$$</div></div>",
        "legend": "$E = \\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$ — единичная матрица; $\\det A = ad - bc$ — определитель матрицы $A$.",
        "goal": "найти матрицу $A^{-1}$, которая при умножении на $A$ даёт единичную матрицу $E$.",
        "intro": "Для чисел обратное к $5$ — это $1/5$, потому что $5\\cdot\\frac{1}{5}=1$. Для матрицы $A$ обратная $A^{-1}$ работает так же: $A\\cdot A^{-1} = E$, где $E$ — «единица» среди матриц. Если $\\det A = 0$, обратной не существует (как нельзя делить на ноль)."
      },
      {
        "heading": "5. СЛАУ по правилу Крамера (2×2)",
        "steps": [
          "Выпишите главный определитель $\\Delta$ из коэффициентов при $x$ и $y$. Убедитесь, что $\\Delta \\ne 0$.",
          "Получите $\\Delta_x$, заменив 1-й столбец (при $x$) на столбец свободных членов.",
          "Получите $\\Delta_y$, заменив 2-й столбец (при $y$) на свободные члены. Найдите $x = \\Delta_x/\\Delta$, $y = \\Delta_y/\\Delta$."
        ],
        "formula": "$$x = \\frac{\\Delta_x}{\\Delta}, \\qquad y = \\frac{\\Delta_y}{\\Delta}$$",
        "example": "Обязательно подставьте найденные $(x; y)$ в оба исходных уравнения для проверки.",
        "workedExample": "<div class=\"stack-md\"><div>Дана система: $\\begin{cases} x + y = 5 \\\\ x - y = 1 \\end{cases}$</div><div><strong>1. Главный определитель $\\Delta$</strong> (из коэффициентов при $x, y$):</div><div class=\"math-scroll\">$$\\Delta = \\begin{vmatrix}1&1\\\\1&-1\\end{vmatrix} = 1\\cdot(-1) - 1\\cdot 1 = -1 - 1 = \\mathbf{-2} \\ne 0$$</div><div><strong>2. Определитель $\\Delta_x$</strong> (1-й столбец заменяем на правую часть $5, 1$):</div><div class=\"math-scroll\">$$\\Delta_x = \\begin{vmatrix}5&1\\\\1&-1\\end{vmatrix} = 5\\cdot(-1) - 1\\cdot 1 = -5 - 1 = \\mathbf{-6}$$</div><div><strong>3. Определитель $\\Delta_y$</strong> (2-й столбец заменяем на правую часть $5, 1$):</div><div class=\"math-scroll\">$$\\Delta_y = \\begin{vmatrix}1&5\\\\1&1\\end{vmatrix} = 1\\cdot 1 - 5\\cdot 1 = 1 - 5 = \\mathbf{-4}$$</div><div><strong>4. Находим неизвестные:</strong></div><div class=\"math-scroll\">$$x = \\frac{\\Delta_x}{\\Delta} = \\frac{-6}{-2} = \\mathbf{3}, \\qquad y = \\frac{\\Delta_y}{\\Delta} = \\frac{-4}{-2} = \\mathbf{2}$$</div><div><strong>5. Проверка:</strong> $3+2=5$ ✓, $\\;3-2=1$ ✓.</div></div>",
        "legend": "$\\Delta$ — главный определитель из коэффициентов; $\\Delta_x, \\Delta_y$ — с заменой столбца при $x$ или $y$ на правую часть.",
        "goal": "найти значения неизвестных $x$ и $y$ через отношение трёх определителей.",
        "intro": "Правило Крамера — готовая формула для решения системы уравнений без подстановок. Мы считаем главный определитель $\\Delta$ из коэффициентов и по одному вспомогательному ($\\Delta_x, \\Delta_y$), куда вместо столбца неизвестной ставим правые числа."
      },
      {
        "heading": "6. СЛАУ методом Гаусса (3×3)",
        "steps": [
          "Запишите расширенную матрицу $(A \\mid B)$: слева — коэффициенты при $x, y, z$, справа за чертой — свободные числа.",
          "<strong>Прямой ход (получаем «треугольник»):</strong> вычитайте/прибавляйте строки, чтобы получить <strong>нули под главной диагональю</strong>. В нижней строке должно остаться только одно неизвестное ($z$).",
          "<strong>Обратный ход (находим корни снизу вверх):</strong> найдите $z$ из 3-й строки, подставьте во 2-ю — найдите $y$, подставьте в 1-ю — найдите $x$. Обязательно проверьте подстановкой."
        ],
        "formula": "$$\\left(\\begin{array}{ccc|c} a_{11} & a_{12} & a_{13} & b_1 \\\\ 0 & a'_{22} & a'_{23} & b'_2 \\\\ 0 & 0 & a''_{33} & b''_3 \\end{array}\\right)$$",
        "example": "Если в конце осталась строка $(0\\;0\\;0 \\mid c)$ с $c \\ne 0$ — решений нет; с $c=0$ — бесконечно много.",
        "workedExample": "<div class=\"stack-md\"><div>Дана система: $\\begin{cases} x + y + z = 6 \\\\ x + 2y + z = 8 \\\\ x + y + 2z = 9 \\end{cases}$</div><div><strong>1. Записываем расширенную матрицу $(A \\mid B)$:</strong></div><div class=\"math-scroll\">$$\\left(\\begin{array}{ccc|c}1&1&1&6\\\\1&2&1&8\\\\1&1&2&9\\end{array}\\right)$$</div><div><strong>2. Прямой ход (обнуляем числа под главной диагональю):</strong></div><div class=\"indent-list\"><div>• Из 2-й строки вычитаем 1-ю ($R_2 \\leftarrow R_2 - R_1$): $(1-1,\\; 2-1,\\; 1-1 \\mid 8-6) = (0,\\; 1,\\; 0 \\mid 2)$</div><div>• Из 3-й строки вычитаем 1-ю ($R_3 \\leftarrow R_3 - R_1$): $(1-1,\\; 1-1,\\; 2-1 \\mid 9-6) = (0,\\; 0,\\; 1 \\mid 3)$</div></div><div class=\"math-scroll\">$$\\left(\\begin{array}{ccc|c}1&1&1&6\\\\0&1&0&2\\\\0&0&1&3\\end{array}\\right)$$</div><div><strong>3. Обратный ход (снизу вверх):</strong></div><div class=\"indent-list\"><div>• Из 3-й строки: $1\\cdot z = 3 \\implies \\mathbf{z = 3}$</div><div>• Из 2-й строки: $1\\cdot y = 2 \\implies \\mathbf{y = 2}$</div><div>• Из 1-й строки: $x + 2 + 3 = 6 \\implies \\mathbf{x = 1}$</div></div><div><strong>4. Проверка:</strong> $1+2+3=6$ ✓, $\\;1+4+3=8$ ✓, $\\;1+2+6=9$ ✓.</div></div>",
        "legend": "$R_1, R_2, R_3$ — строки матрицы (от англ. <em>row</em>); например, $R_2 - 2R_1$ значит «из 2-й строки вычесть удвоенную 1-ю». $(A\\mid B)$ — расширенная матрица (коэффициенты и столбец свободных членов).",
        "goal": "превратить систему в «треугольник» с нулями под диагональю, чтобы легко найти $z$, потом $y$, потом $x$.",
        "intro": "Метод Гаусса — это привычное сложение и вычитание уравнений, только записанное аккуратно в таблицу без букв $x, y, z$. Мы вычитаем строки друг из друга, чтобы убрать лишние неизвестные и получить «лесенку», откуда ответы читаются снизу вверх."
      }
    ]
  },
  {
    "id": "psec-2",
    "num": 2,
    "badge": "10 типов задач · Билеты 1, 4–5, 7, 10–11, 13, 16–17, 19, 22–23, 25, 28–29, 31, 34–35, 37, 40",
    "title": "Практикум: Аналитическая геометрия",
    "summary": "Операции над векторами, углы, прямая на плоскости, расстояние до прямой и кривые второго порядка.",
    "cards": [
      {
        "heading": "1. Линейные операции и скалярное произведение векторов",
        "steps": [
          "Чтобы найти $2\\vec{a} - 3\\vec{b}$, умножьте каждую координату $\\vec{a}$ на $2$, каждую координату $\\vec{b}$ на $3$ и вычтите покомпонентно.",
          "Скалярное произведение — это <strong>число</strong>: перемножьте одноимённые координаты и сложите их."
        ],
        "formula": "$$\\vec{a}\\cdot\\vec{b} = x_1x_2 + y_1y_2 + z_1z_2$$",
        "example": "Если $\\vec{a}\\cdot\\vec{b} = 0$, векторы перпендикулярны.",
        "workedExample": "<div class=\"stack-sm\"><div>Дано: $\\vec{a} = (1;\\,2),\\;\\; \\vec{b} = (3;\\,-1)$.</div><div>$2\\vec{a} - \\vec{b} = (2-3;\\; 4-(-1)) = (-1;\\,5)$</div><div>$\\vec{a}\\cdot\\vec{b} = 1\\cdot 3 + 2\\cdot(-1) = 1$</div></div>",
        "goal": "получить новый вектор (при $2\\vec{a}-3\\vec{b}$) или одно число (при скалярном произведении).",
        "intro": "Вектор — это стрелка с длиной и направлением, заданная координатами $(x; y; z)$. Сложение, вычитание и умножение на число делаются по каждой координате отдельно. Скалярное произведение «сворачивает» два вектора в одно число."
      },
      {
        "heading": "2. Векторное произведение $\\vec{a}\\times\\vec{b}$",
        "steps": [
          "Составьте определитель $3\\times 3$: 1-я строка $(\\vec{i},\\vec{j},\\vec{k})$, 2-я — координаты $\\vec{a}$, 3-я — координаты $\\vec{b}$.",
          "Разложите по 1-й строке, помня про знак <strong>«–»</strong> перед $\\vec{j}$!",
          "Запишите коэффициенты при $\\vec{i}, \\vec{j}, \\vec{k}$ как координаты итогового вектора."
        ],
        "formula": "$$\\vec{a}\\times\\vec{b} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ a_x & a_y & a_z \\\\ b_x & b_y & b_z \\end{vmatrix}$$",
        "example": "Проверка: векторное произведение $\\perp \\vec{a}, \\vec{b}$ (скалярные $= 0$). Для смешанного $(\\vec{a},\\vec{b},\\vec{c})$: перестановка строк определителя <strong>меняет знак</strong>; векторы <strong>компланарны</strong> $\\iff (\\vec{a},\\vec{b},\\vec{c}) = 0$. Объём пирамиды: $V_{\\text{пир}} = \\frac{1}{6}|(\\vec{a},\\vec{b},\\vec{c})|$.",
        "workedExample": "<div class=\"stack-sm\"><div>Дано: $\\vec{a} = (1;\\,0;\\,2),\\;\\; \\vec{b} = (0;\\,1;\\,1)$.</div><div><strong>1. Раскладываем по 1-й строке (знаки «+, –, +»):</strong></div><div class=\"math-scroll\">$$\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\1&0&2\\\\0&1&1\\end{vmatrix} = \\vec{i}\\begin{vmatrix}0&2\\\\1&1\\end{vmatrix} - \\vec{j}\\begin{vmatrix}1&2\\\\0&1\\end{vmatrix} + \\vec{k}\\begin{vmatrix}1&0\\\\0&1\\end{vmatrix}$$</div><div><strong>2. Считаем каждый минор $2\\times 2$:</strong></div><div>$= \\vec{i}(0\\cdot 1 - 2\\cdot 1) - \\vec{j}(1\\cdot 1 - 2\\cdot 0) + \\vec{k}(1\\cdot 1 - 0\\cdot 0)$</div><div>$= -2\\vec{i} - 1\\vec{j} + 1\\vec{k} \\implies \\mathbf{(-2;\\,-1;\\,1)}$.</div></div>",
        "legend": "$\\vec{i}, \\vec{j}, \\vec{k}$ — единичные векторы (орты) по осям $Ox, Oy, Oz$.",
        "goal": "получить вектор, который одновременно перпендикулярен и $\\vec{a}$, и $\\vec{b}$.",
        "intro": "Векторное произведение двух векторов даёт <strong>новый вектор</strong> (а не число!), который торчит перпендикулярно обоим исходным. В задачах его считают через определитель $3\\times 3$, где сверху пишут буквы $\\vec{i}, \\vec{j}, \\vec{k}$."
      },
      {
        "heading": "3. Угол между векторами",
        "steps": [
          "Вычислите скалярное произведение $\\vec{a}\\cdot\\vec{b}$.",
          "Найдите длины векторов $|\\vec{a}| = \\sqrt{x_1^2 + y_1^2}$ и $|\\vec{b}| = \\sqrt{x_2^2 + y_2^2}$.",
          "Найдите $\\cos\\varphi = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$, затем $\\varphi = \\arccos(\\cos\\varphi)$.",
          "Посмотреть значение $\\sin$, $\\cos$, $\\operatorname{tg}$ и угла можно в <a href=\"#psec-trig\" class=\"trig-jump-link\">таблице тригонометрических функций</a> внизу практики."
        ],
        "formula": "$$\\cos\\varphi = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}$$",
        "example": "Если $\\cos\\varphi = 0{,}8$, то $\\varphi = \\arccos(0{,}8) \\approx 36{,}87^\\circ$.",
        "workedExample": "<div class=\"stack-sm\"><div>Дано: $\\vec{a} = (1;\\,0),\\;\\; \\vec{b} = (1;\\,1)$.</div><div>$\\vec{a}\\cdot\\vec{b} = 1,\\;\\; |\\vec{a}| = 1,\\;\\; |\\vec{b}| = \\sqrt{2}$</div><div class=\"math-scroll\">$$\\cos\\varphi = \\frac{1}{\\sqrt{2}} \\implies \\varphi = 45^\\circ$$</div></div>",
        "goal": "найти угол $\\varphi$ (в градусах) между двумя заданными векторами.",
        "intro": "Чтобы узнать угол между двумя стрелками (векторами), не нужен транспортир: достаточно разделить их скалярное произведение на произведение их длин. Получится косинус угла $\\cos\\varphi$, а если он равен $0$ — векторы перпендикулярны ($90^\\circ$)."
      },
      {
        "heading": "4. Уравнение прямой через две точки",
        "steps": [
          "Подставьте координаты $A(x_1; y_1)$ и $B(x_2; y_2)$ в формулу прямой через две точки.",
          "Перемножьте крест-накрест и приведите к виду $y = kx + b$ или $Ax + By + C = 0$.",
          "Проверьте подстановкой: обе точки $A$ и $B$ должны обращать уравнение в верное равенство."
        ],
        "formula": "$$\\frac{x - x_1}{x_2 - x_1} = \\frac{y - y_1}{y_2 - y_1}$$",
        "example": "Если $x_2 = x_1$, прямая вертикальная: $x = x_1$. Уравнение прямой в отрезках: $\\frac{x}{a} + \\frac{y}{b} = 1$ (где $a, b$ — отсекаемые отрезки на осях $Ox, Oy$).",
        "workedExample": "<div class=\"stack-sm\"><div>Точки: $A(0;\\,1)$ и $B(2;\\,5)$.</div><div class=\"math-scroll\">$$\\frac{x - 0}{2 - 0} = \\frac{y - 1}{5 - 1} \\implies \\frac{x}{2} = \\frac{y - 1}{4} \\implies y = 2x + 1$$</div></div>",
        "goal": "записать формулу прямой ($y = kx + b$), проходящей через две заданные точки.",
        "intro": "Через любые две разные точки на плоскости проходит ровно одна прямая. Специальная формула позволяет сразу превратить координаты этих точек в готовое уравнение прямой."
      },
      {
        "heading": "5. Угол между прямыми и расстояние до прямой",
        "steps": [
          "Из общих уравнений $A_1x+B_1y+C_1=0$ и $A_2x+B_2y+C_2=0$ выпишите нормали $\\vec{n}_1(A_1;\\,B_1)$ и $\\vec{n}_2(A_2;\\,B_2)$.",
          "Проверьте $A_1A_2 + B_1B_2$: если $0$, прямые <strong>перпендикулярны</strong> ($\\varphi=90^\\circ$). Иначе считайте:<div class=\"formula-chip\">$\\cos\\varphi = \\dfrac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}$</div>",
          "Для расстояния от точки $M_0(x_0;\\,y_0)$ до прямой подставьте её координаты в формулу ниже.",
          "Посмотреть значение $\\sin$, $\\cos$, $\\operatorname{tg}$ и угла можно в <a href=\"#psec-trig\" class=\"trig-jump-link\">таблице тригонометрических функций</a> внизу практики."
        ],
        "formula": "$$d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$$",
        "example": "Для $2x-y+3=0$ и $x+2y-4=0$: $2\\cdot 1 + (-1)\\cdot 2 = 0 \\Rightarrow 90^\\circ$.",
        "workedExample": "<div class=\"stack-sm\"><div>От точки $M(1;\\,2)$ до прямой $3x + 4y - 1 = 0$:</div><div class=\"math-scroll\">$$d = \\frac{|3\\cdot 1 + 4\\cdot 2 - 1|}{\\sqrt{3^2 + 4^2}} = \\frac{|10|}{5} = 2$$</div></div>",
        "legend": "$\\vec{n}_1(A_1; B_1)$ — вектор нормали (перпендикуляр к прямой); $M_0(x_0; y_0)$ — данная точка; $d$ — расстояние от точки до прямой.",
        "goal": "найти угол $\\varphi$ между прямыми или длину перпендикуляра $d$ от точки до прямой.",
        "intro": "В общем уравнении прямой $Ax + By + C = 0$ числа $(A; B)$ задают стрелку-перпендикуляр к прямой (нормаль). Зная нормали двух прямых, легко найти угол между ними, а по короткой формуле — расстояние от любой точки до прямой."
      },
      {
        "heading": "6. Приведение кривой 2-го порядка к каноническому виду",
        "steps": [
          "Сгруппируйте слагаемые с $x$ отдельно и с $y$ отдельно, свободный член перенесите вправо.",
          "Вынесите коэффициенты при $x^2$ и $y^2$ за скобки и <strong>выделите полные квадраты</strong>.",
          "Не забудьте прибавить те же числа (с учётом коэффициента перед скобкой!) в правую часть. Разделите обе части на число справа."
        ],
        "formula": "$$\\frac{(x - x_0)^2}{a^2} + \\frac{(y - y_0)^2}{b^2} = 1$$",
        "example": "Одинаковые знаки при квадратах и $a\\ne b$ — эллипс; разные знаки — гипербола.",
        "workedExample": "<div class=\"stack-sm\"><div>Дано: $x^2 + y^2 - 4x = 0$.</div><div><strong>1. Группируем $x$ отдельно:</strong> $(x^2 - 4x) + y^2 = 0$.</div><div><strong>2. Дополняем до полного квадрата:</strong> половина от $4$ — это $2$, а $2^2 = 4$. Прибавляем $4$ <strong>к обеим частям</strong>:</div><div>$(x^2 - 4x + 4) + y^2 = 0 + 4$</div><div><strong>3. Сворачиваем квадрат:</strong> $(x - 2)^2 + y^2 = 2^2$.</div><div><strong>Ответ:</strong> окружность, центр $(2;\\,0)$, радиус $R = 2$.</div></div>",
        "legend": "$(x_0; y_0)$ — координаты центра кривой; $a, b$ — полуоси.",
        "goal": "выделить полные квадраты, чтобы узнать тип фигуры (окружность/эллипс/гипербола), центр и полуоси.",
        "intro": "В общем уравнении кривой трудно сразу увидеть, что это за фигура. Приём «выделение полного квадрата» сворачивает $x^2 - 4x$ в $(x-2)^2$ — после этого сразу видны тип фигуры, её центр и размеры."
      },
      {
        "heading": "7. Параметры эллипса, гиперболы и параболы",
        "steps": [
          "<strong>Эллипс</strong> $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ ($a>b$):<div class=\"muted-note\">$c = \\sqrt{a^2 - b^2}$, фокусы $(\\pm c;\\,0)$, $\\varepsilon = c/a < 1$</div>",
          "<strong>Гипербола</strong> $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$:<div class=\"muted-note\">$c = \\sqrt{a^2 + b^2}$, фокусы $(\\pm c;\\,0)$, асимптоты $y = \\pm\\frac{b}{a}x$</div>",
          "<strong>Парабола</strong> $y^2 = 2px$:<div class=\"muted-note\">найдите $p$ из $2p$ при $x$; фокус $F(p/2;\\,0)$, дир. $x = -p/2$</div>"
        ],
        "formula": "<div class=\"formula-row\"><span>$c_{\\text{эл}} = \\sqrt{a^2 - b^2}$</span><span>$c_{\\text{гип}} = \\sqrt{a^2 + b^2}$</span><span>$F_{\\text{пар}}\\left(\\frac{p}{2};\\,0\\right)$</span></div>",
        "example": "Частая ошибка: перепутать знак в формуле $c$ для эллипса («–») и гиперболы («+»).",
        "workedExample": "<div class=\"stack-sm\"><div class=\"math-scroll\">$$\\frac{x^2}{25} + \\frac{y^2}{16} = 1 \\implies a = 5,\\; b = 4$$</div><div>$c = \\sqrt{25 - 16} = 3$, фокусы $(\\pm 3;\\,0)$, $\\varepsilon = \\frac{3}{5} = 0{,}6$.</div></div>",
        "legend": "$a, b$ — полуоси; $c$ — расстояние от центра до фокуса $F$; $\\varepsilon$ — эксцентриситет; $p$ — параметр параболы.",
        "goal": "по каноническому уравнению найти ключевые точки и линии фигуры (фокусы, асимптоты, директрису).",
        "intro": "У каждой кривой 2-го порядка есть свой «паспорт»: у эллипса — две полуоси и два фокуса (внутри), у гиперболы — две ветви и асимптоты (прямые, к которым они прижимаются), у параболы — фокус и прямая-директриса."
      }
    ]
  },
  {
    "id": "psec-3",
    "num": 3,
    "badge": "7 типов задач · Билеты 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40",
    "title": "Практикум: Комплексные числа",
    "summary": "Все действия в алгебраической форме, изображение на плоскости, модуль, аргумент, тригонометрическая и показательная формы.",
    "cards": [
      {
        "heading": "1. Сложение и умножение в алгебраической форме",
        "steps": [
          "<strong>Сложение:</strong> отдельно сложите действительные части и отдельно — мнимые.",
          "<strong>Умножение:</strong> раскройте скобки «фонтанчиком», замените <strong>$i^2 = -1$</strong> и приведите подобные."
        ],
        "formula": "$$(a+bi)(c+di) = (ac - bd) + (ad + bc)i$$",
        "example": "Не забывайте: $+2i\\cdot(-i) = -2i^2 = +2$.",
        "workedExample": "<div class=\"stack-sm\"><div><strong>Сумма:</strong> $(2+i) + (1-3i) = 3 - 2i$</div><div><strong>Произведение:</strong> $(2+i)(1-i) = 2 - 2i + i - i^2 = 3 - i$</div></div>",
        "goal": "привести выражение к стандартному виду $a + bi$ (отдельно число, отдельно часть с $i$).",
        "intro": "Комплексное число $a + bi$ — это обычная сумма «реального» числа $a$ и «мнимого» $bi$, где главное правило одно: <strong>$i^2 = -1$</strong>. Складывают их как подобные слагаемые, а умножают раскрытием скобок."
      },
      {
        "heading": "2. Деление комплексных чисел",
        "steps": [
          "Домножьте числитель и знаменатель дроби на <strong>сопряжённое</strong> знаменателю число $(c - di)$.",
          "В знаменателе всегда получается действительное число $c^2 + d^2$ (без $i$!).",
          "Разделите действительную и мнимую части числителя на это число."
        ],
        "formula": "$$\\frac{a+bi}{c+di} = \\frac{(a+bi)(c-di)}{c^2 + d^2}$$",
        "example": "Для знаменателя $1 - i$ сопряжённое — $1 + i$, произведение $(1-i)(1+i) = 2$.",
        "workedExample": "<div class=\"stack-sm\"><div><strong>1. Домножаем на сопряжённое $(1+i)$:</strong></div><div class=\"math-scroll\">$$\\frac{1+i}{1-i} = \\frac{(1+i)(1+i)}{(1-i)(1+i)}$$</div><div><strong>2. Раскрываем скобки (и заменяем $i^2 = -1$):</strong></div><div>• Числитель: $1 + i + i + i^2 = 1 + 2i + (-1) = 2i$</div><div>• Знаменатель: $1^2 - i^2 = 1 - (-1) = 2$</div><div><strong>3. Делим:</strong> $\\dfrac{2i}{2} = \\mathbf{i}$.</div></div>",
        "goal": "убрать мнимую единицу $i$ из знаменателя и получить ответ в виде $a + bi$.",
        "intro": "В ответе нельзя оставлять $i$ в знаменателе. Трюк простой: домножить верх и низ дроби на «двойник» знаменателя с противоположным знаком (сопряжённое). Тогда внизу $i$ всегда исчезает по формуле $(c-di)(c+di)=c^2+d^2$."
      },
      {
        "heading": "3. Изображение на комплексной плоскости",
        "steps": [
          "Для $z = a + bi$ действительная часть $a$ — это координата по оси $Ox$ ($\\operatorname{Re} z$).",
          "Мнимая часть $b$ — координата по оси $Oy$ ($\\operatorname{Im} z$).",
          "Отметьте точку $M(a; b)$ и проведите к ней радиус-вектор из $(0;0)$."
        ],
        "formula": "$$z = a + bi \\longleftrightarrow M(a;\\,b)$$",
        "example": "Для $z = -2 + 3i$: точка $(-2;\\,3)$ во II координатной четверти.",
        "workedExample": "<div class=\"stack-sm\"><div>Для $z = 3 - 2i$:</div><div>по оси $Ox$ вправо на $3$, по оси $Oy$ вниз на $2$ — точка $M(3;\\,-2)$ (IV четверть).</div></div>",
        "legend": "$\\operatorname{Re} z$ — действительная часть ($a$); $\\operatorname{Im} z$ — мнимая часть ($b$).",
        "goal": "перевести число $z = a + bi$ в обычную точку $M(a;\\,b)$ на координатной плоскости.",
        "intro": "Любое комплексное число $a + bi$ — это просто точка на плоскости: число $a$ откладывают по горизонтали ($Ox$), а число $b$ — по вертикали ($Oy$)."
      },
      {
        "heading": "4. Модуль и аргумент (с учётом четверти!)",
        "steps": [
          "Вычислите модуль: $r = |z| = \\sqrt{a^2 + b^2}$.",
          "Определите <strong>четверть</strong> по знакам $(a;\\,b)$:<div class=\"quarter-grid\"><div class=\"quarter-pill center\"><strong>I</strong> $(+,\\,+)$</div><div class=\"quarter-pill center\"><strong>II</strong> $(-,\\,+)$</div><div class=\"quarter-pill center\"><strong>III</strong> $(-,\\,-)$</div><div class=\"quarter-pill center\"><strong>IV</strong> $(+,\\,-)$</div></div>",
          "Найдите угол $\\varphi$ по четверти:<div class=\"mini-grid-3\"><div class=\"quarter-pill\"><strong class=\"accent-teal\">I, IV:</strong> $\\operatorname{arctg}(b/a)$</div><div class=\"quarter-pill\"><strong class=\"accent-teal\">II:</strong> $\\pi + \\operatorname{arctg}(b/a)$</div><div class=\"quarter-pill\"><strong class=\"accent-teal\">III:</strong> $-\\pi + \\operatorname{arctg}(b/a)$</div></div>",
          "Посмотреть значение $\\sin$, $\\cos$, $\\operatorname{tg}$ и угла можно в <a href=\"#psec-trig\" class=\"trig-jump-link\">таблице тригонометрических функций</a> внизу практики."
        ],
        "formula": "$$r = \\sqrt{a^2+b^2}, \\qquad \\cos\\varphi = \\frac{a}{r}, \\quad \\sin\\varphi = \\frac{b}{r}$$",
        "example": "Частая ошибка: забыть прибавить $\\pi$ во II четверти (например, для $z=-3+4i$).",
        "workedExample": "<div class=\"stack-sm\"><div>Для $z = -1 + i$ (II четверть):</div><div>$r = \\sqrt{(-1)^2 + 1^2} = \\sqrt{2}$</div><div>$\\varphi = \\pi + \\operatorname{arctg}(-1) = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$</div></div>",
        "legend": "$r = |z|$ — модуль (длина вектора); $\\varphi$ — аргумент (угол с положительной полуосью $Ox$).",
        "goal": "найти длину вектора $r = |z|$ и реальный угол $\\varphi$ с учётом того, в какой четверти лежит точка.",
        "intro": "Модуль $r$ — это длина стрелки от $(0;0)$ до точки $(a;b)$ по теореме Пифагора. Аргумент $\\varphi$ — угол поворота от положительной оси $Ox$. Калькулятор даёт арктангенс только для правой половины плоскости, поэтому для II и III четвертей угол поправляют на $\\pm\\pi$."
      },
      {
        "heading": "5. Переход в тригонометрическую и показательную формы",
        "steps": [
          "Вычислите модуль $r = |z| = \\sqrt{a^2 + b^2}$.",
          "Определите <strong>четверть</strong> по знакам $(a;\\,b)$:<div class=\"quarter-grid\"><div class=\"quarter-pill center\"><strong>I</strong> $(+,\\,+)$</div><div class=\"quarter-pill center\"><strong>II</strong> $(-,\\,+)$</div><div class=\"quarter-pill center\"><strong>III</strong> $(-,\\,-)$</div><div class=\"quarter-pill center\"><strong>IV</strong> $(+,\\,-)$</div></div>",
          "Найдите аргумент $\\varphi$ (в радианах!) по четверти:<div class=\"mini-grid-3\"><div class=\"quarter-pill\"><strong class=\"accent-teal\">I, IV:</strong> $\\operatorname{arctg}(b/a)$</div><div class=\"quarter-pill\"><strong class=\"accent-teal\">II:</strong> $\\pi + \\operatorname{arctg}(b/a)$</div><div class=\"quarter-pill\"><strong class=\"accent-teal\">III:</strong> $-\\pi + \\operatorname{arctg}(b/a)$</div></div>",
          "<strong>Тригонометрическая форма:</strong> $z = r(\\cos\\varphi + i\\sin\\varphi)$.",
          "<strong>Показательная форма:</strong> $z = r e^{i\\varphi}$ (связаны формулой Эйлера $e^{i\\varphi} = \\cos\\varphi + i\\sin\\varphi$).",
          "Посмотреть значение $\\sin$, $\\cos$, $\\operatorname{tg}$ и угла можно в <a href=\"#psec-trig\" class=\"trig-jump-link\">таблице тригонометрических функций</a> внизу практики."
        ],
        "formula": "$$z = r(\\cos\\varphi + i\\sin\\varphi) = r e^{i\\varphi}$$",
        "example": "Для $z = 1 - i$ (IV четв.): $r = \\sqrt{2}$, $\\varphi = -\\frac{\\pi}{4}$ (или $\\frac{7\\pi}{4}$).",
        "workedExample": "<div class=\"stack-sm\"><div>Для $z = 2i$: $\\;r = 2$, $\\;\\varphi = \\frac{\\pi}{2}$.</div><div class=\"math-scroll\">$$z = 2\\left(\\cos\\frac{\\pi}{2} + i\\sin\\frac{\\pi}{2}\\right) = 2e^{i\\pi/2}$$</div></div>",
        "goal": "перезаписать число $a + bi$ через длину $r$ и угол $\\varphi$ (в радианах).",
        "intro": "Одну и ту же точку можно записать тремя способами: через координаты ($a+bi$), через длину и угол с косинусом/синусом ($r(\\cos\\varphi+i\\sin\\varphi)$) или коротко через экспоненту ($r e^{i\\varphi}$). Все три формы обозначают одно и то же число."
      }
    ]
  },
  {
    "id": "psec-4",
    "num": 4,
    "badge": "18 типов задач · Билеты 3, 5–6, 9, 11–12, 15, 17–18, 21, 23–24, 27, 29–30, 33, 35–36, 39",
    "title": "Практикум: Математический анализ",
    "summary": "Пределы, производные, интегралы, площади, частные производные, двойные интегралы и сходимость рядов.",
    "cards": [
      {
        "heading": "1. Пределы: $\\frac{\\infty}{\\infty}$, $\\frac{0}{0}$, замечательный и односторонние",
        "steps": [
          "При $n\\to\\infty$ ($\\frac{\\infty}{\\infty}$): разделите числитель и знаменатель на старшую степень $n$ — ответ равен отношению старших коэффициентов (если степени равны).",
          "При $\\frac{0}{0}$ в дробях: разложите на множители и сократите общий множитель $(x - x_0)$.",
          "Для $\\lim_{x\\to 0}\\frac{\\sin(kx)}{mx}$ приведите к 1-му замечательному пределу $\\frac{\\sin t}{t} \\to 1$ — ответ $\\frac{k}{m}$.",
          "Для односторонних пределов раскройте $|x|$: при $x<0$ это $-x$, при $x>0$ это $+x$.",
          "Посмотреть значение $\\sin$, $\\cos$, $\\operatorname{tg}$ и угла можно в <a href=\"#psec-trig\" class=\"trig-jump-link\">таблице тригонометрических функций</a> внизу практики."
        ],
        "formula": "$$\\lim_{x\\to 0}\\frac{\\sin kx}{mx} = \\frac{k}{m}, \\qquad \\frac{|x|}{x} = \\begin{cases} -1, & x<0 \\\\ 1, & x>0 \\end{cases}$$",
        "example": "Если левый и правый пределы не равны — общего предела НЕ существует (разрыв I рода).",
        "workedExample": "<div class=\"stack-sm\"><div><strong>1. Деление на старшую степень ($\\frac{\\infty}{\\infty}$):</strong></div><div>$\\lim_{n\\to\\infty}\\frac{2n^2+5}{n^2-3} = \\lim_{n\\to\\infty}\\frac{2 + 5/n^2}{1 - 3/n^2} = \\frac{2+0}{1-0} = \\mathbf{2}$</div><div><strong>2. Разложение на множители ($\\frac{0}{0}$):</strong></div><div>$\\lim_{x\\to 2}\\frac{x^2-4}{x-2} = \\lim_{x\\to 2}\\frac{(x-2)(x+2)}{x-2} = \\lim_{x\\to 2}(x+2) = \\mathbf{4}$</div><div><strong>3. Замечательный предел:</strong></div><div>$\\lim_{x\\to 0}\\frac{\\sin 3x}{x} = 3\\cdot\\lim_{x\\to 0}\\frac{\\sin 3x}{3x} = 3\\cdot 1 = \\mathbf{3}$</div></div>",
        "goal": "убрать неопределённость ($\\frac{0}{0}$ или $\\frac{\\infty}{\\infty}$), чтобы получить конкретное число вместо бессмысленного деления.",
        "intro": "Предел отвечает на вопрос: «К какому числу приближается выражение?». Проблемы возникают, когда при подстановке выходит $\\frac{0}{0}$ или $\\frac{\\infty}{\\infty}$ — это неопределённость. Чтобы её убрать, выражение упрощают (раскладывают на множители или делят на старшую степень)."
      },
      {
        "heading": "2. Производные: многочлен, произведение, сложная и 2-я",
        "steps": [
          "<strong>Многочлен:</strong> используйте $(x^n)' = nx^{n-1}$ и $(C)' = 0$ по каждому слагаемому.",
          "<strong>Произведение:</strong> $(uv)' = u'v + uv'$, затем при желании раскройте скобки и приведите подобные.",
          "<strong>Сложная функция:</strong> сначала возьмите производную внешней степени $[u^n]' = n u^{n-1}$, затем <strong>умножьте на $u'$</strong>.",
          "<strong>Вторая производная:</strong> просто продифференцируйте $y'$ ещё раз."
        ],
        "formula": "$$[(2x^2+1)^5]' = 5(2x^2+1)^4 \\cdot (2x^2+1)' = 20x(2x^2+1)^4$$",
        "example": "Самая частая ошибка — забыть умножить на производную внутренней функции!",
        "workedExample": "<div class=\"stack-sm\"><div>Функция: $y = (3x + 1)^4$.</div><div>$y' = 4(3x + 1)^3 \\cdot 3 = 12(3x + 1)^3$</div><div>$y'' = 36(3x + 1)^2 \\cdot 3 = 108(3x + 1)^2$</div></div>",
        "goal": "найти функцию скорости изменения $y'$ (и при необходимости ускорения $y''$).",
        "intro": "Производная показывает, насколько быстро меняется функция. Для сложной функции (одна внутри другой, например $(3x+1)^4$) работает правило матрёшки: сначала берём производную снаружи, потом умножаем на производную того, что внутри скобок."
      },
      {
        "heading": "3. Неопределённый интеграл и замена переменной",
        "steps": [
          "По табличной формуле $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ проинтегрируйте каждое слагаемое и <strong>не забудьте $+C$</strong>.",
          "<strong>Метод замены:</strong> обозначьте выражение в скобках за $t$, найдите $dt = t'\\,dx$, подставьте, проинтегрируйте по $t$ и <strong>верните переменную $x$</strong>."
        ],
        "formula": "$$\\int 2x(x^2+1)^4\\,dx \\xrightarrow{t=x^2+1,\\; dt=2x\\,dx} \\int t^4\\,dt = \\frac{t^5}{5}+C$$",
        "example": "Проверка любого неопределённого интеграла — взять производную от ответа.",
        "workedExample": "<div class=\"stack-sm\"><div><strong>Табличный:</strong> $\\int (3x^2 - 2)\\,dx = 3\\cdot\\frac{x^3}{3} - 2x + C = x^3 - 2x + C$.</div><div><strong>Замена переменной:</strong> $\\int e^{2x}\\,dx$</div><div class=\"indent-list\"><div>• Пусть $t = 2x \\implies dt = 2\\,dx \\implies dx = \\frac{dt}{2}$</div><div>• Подставляем: $\\int e^t\\cdot\\frac{dt}{2} = \\frac{1}{2}\\int e^t\\,dt = \\frac{1}{2}e^t + C$</div><div>• Возвращаемся к $x$: $\\mathbf{\\frac{1}{2}e^{2x} + C}$</div></div></div>",
        "legend": "$C$ — произвольная постоянная (константа интегрирования); $t$ — новая переменная при замене.",
        "goal": "найти первообразную $F(x) + C$ — такую функцию, производная которой равна подынтегральному выражению.",
        "intro": "Интегрирование — это действие, обратное производной: мы ищем функцию, от которой взяли производную. Поскольку производная любого числа равна $0$, в конце всегда дописывают $+C$. Замена переменной прячет сложное выражение под одной буквой $t$."
      },
      {
        "heading": "4. Определённый, несобственный интеграл и площадь фигуры",
        "steps": [
          "<strong>Определённый:</strong> найдите первообразную $F(x)$ и вычислите $F(b) - F(a)$ (константа $C$ не пишется). При замене переменной <strong>обязательно пересчитайте пределы</strong> ($u_1=\\varphi(a),\\; u_2=\\varphi(b)$) — возвращаться к $x$ не нужно!",
          "<strong>Несобственный:</strong> замените $+\\infty$ на $b$ и возьмите $\\lim_{b\\to+\\infty}[F(b) - F(a)]$. Конечное число — сходится.",
          "<strong>Площадь под кривой:</strong> найдите точки пересечения с осью $Ox$ ($y=0$) — это пределы $a$ и $b$. Вычислите $\\int_a^b y\\,dx$."
        ],
        "formula": "$$S = \\int_a^b f(x)\\,dx = F(b) - F(a)$$",
        "example": "Для $y=4-x^2$ корни $x=-2$ и $x=2$; площадь всегда положительная. Доп. формулы: объём тела вращения $V=\\pi\\int_a^b y^2\\,dx$, длина дуги $L=\\int_a^b\\sqrt{1+(y')^2}\\,dx$.",
        "workedExample": "<div class=\"stack-sm\"><div><strong>1. Определённый (Ньютона — Лейбница):</strong></div><div class=\"math-scroll\">$$\\int_0^1 3x^2\\,dx = \\left.x^3\\right|_0^1 = 1^3 - 0^3 = \\mathbf{1}$$</div><div><strong>2. Несобственный (через предел):</strong></div><div class=\"math-scroll\">$$\\int_1^{+\\infty}\\frac{dx}{x^3} = \\lim_{b\\to+\\infty}\\left[-\\frac{1}{2x^2}\\right]_1^b = \\lim_{b\\to+\\infty}\\left(-\\frac{1}{2b^2} + \\frac{1}{2}\\right) = 0 + \\frac{1}{2} = \\mathbf{\\frac{1}{2}}$$</div></div>",
        "legend": "$F(x)$ — первообразная функции $f(x)$; $a, b$ — нижний и верхний пределы интегрирования.",
        "goal": "получить конкретное число (для площади $S$ или интеграла) либо проверить, существует ли конечный предел на бесконечности.",
        "intro": "Определённый интеграл $\\int_a^b f(x)\\,dx$ — это площадь под графиком функции между точками $a$ и $b$. Его считают по формуле Ньютона — Лейбница: находят первообразную и вычитают $F(b) - F(a)$. Если верхний предел $+\\infty$, его заменяют на $b$ и смотрят предел."
      },
      {
        "heading": "5. Частные производные 1-го и 2-го порядков",
        "steps": [
          "Для $z'_x$ считайте <strong>$y$ обычным числом (константой)</strong> и дифференцируйте только по $x$.",
          "Для $z'_y$ считайте $x$ константой и дифференцируйте только по $y$.",
          "Для вторых производных: $z''_{xx}=(z'_x)'_x$, $z''_{yy}=(z'_y)'_y$, $z''_{xy}=(z'_x)'_y$ (проверяйте: $z''_{xy}=z''_{yx}$)."
        ],
        "formula": "$$\\frac{\\partial}{\\partial x}(x^2 y) = 2xy, \\qquad \\frac{\\partial}{\\partial y}(x^2 y) = x^2$$",
        "example": "Если слагаемое не содержит нужную переменную (например, $-y^2$ при дифференцировании по $x$), его производная $= 0$.",
        "workedExample": "<div class=\"stack-sm\"><div>Функция: $z = x^3 + xy^2$.</div><div>$z'_x = 3x^2 + y^2$, $\\;\\; z'_y = 2xy$</div><div>$z''_{xy} = (3x^2 + y^2)'_y = 2y$</div></div>",
        "legend": "$z'_x$ — производная по $x$ ($y$ считается числом); $z''_{xy}$ — сначала по $x$, затем по $y$.",
        "goal": "найти скорость изменения $z$ отдельно по $x$ и отдельно по $y$ (считая вторую переменную обычным числом).",
        "intro": "Функция $z(x, y)$ зависит сразу от двух переменных. Чтобы взять частную производную $z'_x$, просто «заморозьте» $y$ (считайте, что это обычное число вроде $5$) и дифференцируйте как обычно по $x$. Для $z'_y$ — наоборот."
      },
      {
        "heading": "6. Двойной интеграл и сходимость рядов",
        "steps": [
          "<strong>Двойной интеграл:</strong> сведите к повторному $\\int_a^b dx \\int_{y_1(x)}^{y_2(x)} f(x,y)\\,dy$ и считайте <strong>изнутри наружу</strong>.",
          "Площадь области $D$ через двойной интеграл — это интеграл от единицы: $S = \\iint_D 1\\,dx\\,dy$.",
          "<strong>Ряд Дирихле (обобщённый гармонический)</strong> $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$: <strong>сходится при $p > 1$</strong> и расходится при $p \\le 1$."
        ],
        "formula": "$$\\sum_{n=1}^\\infty \\frac{1}{n^p}: \\quad p > 1 \\Rightarrow \\text{сходится}, \\quad p \\le 1 \\Rightarrow \\text{расходится}$$",
        "example": "В билете 39 дан ряд $\\sum 1/n^2$ ($p=2>1$) — он сходится (по интегральному признаку Коши).",
        "workedExample": "<div class=\"stack-sm\"><div><strong>1. Двойной интеграл</strong> (сначала внутренний по $y$, затем внешний по $x$):</div><div class=\"math-scroll\">$$\\int_0^1 dx \\int_0^2 3\\,dy = \\int_0^1 \\left.(3y)\\right|_0^2 dx = \\int_0^1 (6-0)\\,dx = \\left.(6x)\\right|_0^1 = \\mathbf{6}$$</div><div><strong>2. Ряд Дирихле:</strong> $\\sum_{n=1}^{\\infty}\\frac{1}{n^3}$ — здесь $p = 3 > 1 \\implies$ ряд <strong>сходится</strong>.</div></div>",
        "legend": "$D$ — область интегрирования на плоскости; $p$ — показатель степени в знаменателе ряда Дирихле.",
        "goal": "вычислить объём/площадь с помощью двух вложенных интегралов или ответить на вопрос, сходится ли ряд (даёт конечную сумму).",
        "intro": "Двойной интеграл — это интеграл внутри интеграла: сначала интегрируем по одной букве (считая вторую числом), а полученный результат — по второй. Для ряда $\\sum 1/n^p$ сходимость означает, что сумма всех бесконечных слагаемых не уходит в $\\infty$ (это бывает при $p > 1$)."
      }
    ]
  }
];
