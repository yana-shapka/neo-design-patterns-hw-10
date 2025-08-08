# Домашнє завдання до Теми Структурні патерни: Спостерігач

### Опис завдання

У цьому домашньому завданні необхідно буде реалізувати систему генерації документів, яка дозволяє створювати документ із кількох вкладених блоків. Буде три види блоків — параграфи, списки та секції. Документи необхідно зберігати і виводити у різних форматах: Markdown, HTML, plain text (чистий текст).

Архітектура застосунку повинна демонструвати чітке розділення відповідальностей:

- структура документа моделюється у вигляді дерева елементів, де `Section` є вузлом, який містить інші елементи;
- форматування виводу делегується окремим об'єктам — рендерерам, що реалізують єдиний інтерфейс;
- процес рендерингу відслідковується через реактивний шар з використанням патерну Observer.

Це завдання ілюструє три патерни проектування:

- **Composite** — має бути реалізовано в класі `Section`, який дозволяє створювати ієрархію елементів `DocNode`;
- **Bridge** — має бути реалізовано через інтерфейс `DocRenderer`, який можна підставляти у будь-який елемент для зміни формату виводу;
- **Observer** — має бути реалізовано для відслідковування процесу рендерингу кожного елемента документа.

## Структура проекту

```
src/
├── interfaces/          # Інтерфейси
│   ├── DocNode.ts              # Базовий інтерфейс для всіх елементів документа
│   ├── DocRenderer.ts          # Інтерфейс для рендерерів
│   ├── RenderEventSubscriber.ts # Інтерфейс для підписників подій
│   └── RenderContext.ts        # Контекст події рендерингу
├── renderers/          # Реалізації рендерерів
│   ├── BaseRenderer.ts         # Базовий клас для рендерерів
│   ├── HTMLRenderer.ts         # HTML формат
│   ├── MarkdownRenderer.ts     # Markdown формат
│   └── PlainTextRenderer.ts    # Простий текст
├── nodes/              # Елементи документа
│   ├── List.ts                 # Список
│   ├── Paragraph.ts            # Параграф
│   └── Section.ts              # Секція (Composite)
├── subscribers/        # Підписники подій (Observer)
│   ├── RenderLoggerSubscriber.ts   # Логування рендерингу
│   ├── SummaryCollector.ts         # Збір статистики
│   └── PerformanceSubscriber.ts    # Вимірювання продуктивності
├── factories/          # Фабрики
│   └── RendererFactory.ts      # Фабрика для створення рендерерів
├── RenderEventPublisher.ts    # Центральний публікатор подій
└── main.ts            # Точка входу
```

## Патерни проектування

### Composite (Компонувальник)

**Де застосовано:** Клас `Section` у файлі `src/nodes/Section.ts`

**Як працює:**
- `Section` реалізує інтерфейс `DocNode`, тому може використовуватись як звичайний елемент документа
- Водночас `Section` містить масив дочірніх елементів `children: DocNode[]`
- Метод `add(child: DocNode)` дозволяє додавати нові елементи до секції
- У методі `render()` спочатку рендериться власний заголовок, потім викликається `render()` для всіх дочірніх елементів
- Це дозволяє створювати деревоподібну структуру: секція може містити параграфи, списки та інші секції

**Переваги:**
- Уніфікована робота з простими та складними елементами
- Можливість створювати вкладені структури будь-якої глибини
- Легке додавання нових типів елементів

### Bridge (Міст)

**Де застосовано:** Інтерфейс `DocRenderer` та всі класи елементів документа

**Як працює:**
- Абстракція: всі елементи документа (`Paragraph`, `List`, `Section`) реалізують `DocNode`
- Реалізація: рендерери (`HTMLRenderer`, `MarkdownRenderer`, `PlainTextRenderer`) реалізують `DocRenderer`
- Кожен елемент отримує рендерер через конструктор і делегує йому форматування
- Той самий документ можна вивести у різних форматах, просто змінивши рендерер

**Переваги:**
- Незалежна зміна структури документа та способу форматування
- Легке додавання нових форматів виводу
- Розділення відповідальностей

### Observer (Спостерігач)

**Де застосовано:** `RenderEventPublisher` та підписники в папці `src/subscribers/`

**Як працює:**
- `RenderEventPublisher` — центральний об'єкт, який зберігає список підписників і розсилає їм події
- Кожен елемент документа (`Paragraph`, `List`, `Section`) після завершення рендерингу викликає `RenderEventPublisher.notify(context)`
- Всі підписники, що реалізують `RenderEventSubscriber`, отримують повідомлення через метод `update(context: RenderContext)`
- `RenderContext` містить деталі події: тип елемента, контент, час рендерингу тощо

**Переваги:**
- Слабкий зв'язок між елементами документа та системами моніторингу
- Легке додавання нових типів підписників без зміни основного коду
- Можливість відключати/підключати підписників динамічно

**Реалізовані підписники:**
- `RenderLoggerSubscriber` — виводить інформацію про кожен відрендерений елемент
- `SummaryCollector` — збирає статистику по типах елементів
- `PerformanceSubscriber` — вимірює загальний час рендерингу

## Встановлення

```bash
npm install
```

## Використання

### Запуск з виводом в консоль

```bash
npm start -- markdown  # Markdown формат
npm start -- plain    # Простий текст
npm start -- html     # HTML формат
```

### Збереження у файл

```bash
npm start -- html output.html     # Зберегти як HTML
npm start -- markdown output.md   # Зберегти як Markdown
npm start -- plain output.txt     # Зберегти як текст
```

## Приклад виклику та виводу

### Команда запуску:
```bash
npm start -- markdown output.md
```

### Вивід в консолі:
```
[Log] Rendered Paragraph (44 chars)
[Log] Rendered Paragraph (53 chars)
[Log] Rendered List (3 items)
[Log] Rendered Section ("Composite", level 2)
[Log] Rendered Paragraph (34 chars)
[Log] Rendered List (2 items)
[Log] Rendered Section ("Bridge", level 2)
[Log] Rendered Section ("Основні патерни", level 2)
[Log] Rendered Section ("Структурні патерни", level 1)
[Summary] Rendered 4 sections, 3 paragraphs, 2 lists
[Performance] Total render time: 5ms
```

### Створений файл `output.md`:
```markdown


## Створення нового підписника

Щоб створити новий підписник для відслідковування подій рендерингу:

### 1. Створіть клас, що реалізує `RenderEventSubscriber`:

```typescript
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";
import { RenderContext } from "../interfaces/RenderContext";

export class CustomSubscriber implements RenderEventSubscriber {
  update(context: RenderContext): void {
    // Ваша логіка обробки події
    console.log(`[Custom] Processing ${context.type}: ${context.content}`);
  }
}
```

### 2. Приклад складнішого підписника для експорту статистики:

```typescript
export class StatisticsExporter implements RenderEventSubscriber {
  private stats: { [key: string]: number } = {};
  
  update(context: RenderContext): void {
    this.stats[context.type] = (this.stats[context.type] || 0) + 1;
  }
  
  exportToFile(filename: string): void {
    const json = JSON.stringify(this.stats, null, 2);
    writeFileSync(filename, json);
    console.log(`[Statistics] Exported to ${filename}`);
  }
}
```

### 3. Підключіть підписника в `main.ts`:

```typescript
import { CustomSubscriber } from './subscribers/CustomSubscriber';

const customSubscriber = new CustomSubscriber();
RenderEventPublisher.subscribe(customSubscriber);
```

### 4. Для відключення підписника:

```typescript
RenderEventPublisher.unsubscribe(customSubscriber);
```

## Розширення

### Додавання нового формату виводу:

1. Створіть новий клас рендерера в `src/renderers/`
2. Успадкуйте його від `BaseRenderer`
3. Реалізуйте необхідні методи
4. Додайте новий формат у `RendererFactory`

### Додавання нового типу елемента документа:

1. Створіть новий клас в `src/nodes/`
2. Реалізуйте інтерфейс `DocNode`
3. Додайте виклик `RenderEventPublisher.notify()` в метод `render()`
4. Оновіть тип в `RenderContext` за необхідності

### Додавання нового підписника:

1. Створіть новий клас в `src/subscribers/`
2. Реалізуйте інтерфейс `RenderEventSubscriber`
3. Підключіть через `RenderEventPublisher.subscribe()` в `main.ts`