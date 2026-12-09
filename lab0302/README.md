# **Отчет по лабораторной работе №3: «Работа с удалёнными репозиториями. Совместная разработка в GitLab»**

## **Сведения о студенте**

**Дата:** 2026-12-09  
**Семестр:** 3 курс, 5 семестр  
**Группа:** ПИН-б-о-24-1  
**Дисциплина:** Системы контроля версий  
**Студент:** Макаров Роман Дмитриевич

### **Структура готового проекта**

```
lab0302/
├── README.md          # Отчёт о выполнении лабораторной работы
├── CONTRIBUTORS.md    # Итоговая таблица участников
├── MY_CONTRIBUTION.md # Описание вклада в проект
├── calc.py            # Функция сложения из ветки feature/calculator
├── history.txt        # Граф истории коммитов
└── img/               # Скриншоты выполнения работы
```

[Методические рекомендации к лабораторной работе №3](../other/tasks/0302_lab.md)

### **Ссылка на репозиторий GitLab**

```
https://gitlab.com/drrrm0471/collab-project
```

Форк — [drrrm0471/collab-project-fork](https://gitlab.com/drrrm0471/collab-project-fork).

### **1. ЦЕЛЬ РАБОТЫ**

> 1. Освоить работу с удалёнными репозиториями и настроить два адреса в одном локальном клоне.
> 2. Изучить порядок работы с форком, рабочей веткой и Merge Request в GitLab.
> 3. Научиться проверять изменения в Merge Request и отправлять исправления в уже открытый запрос.
> 4. Синхронизировать локальный репозиторий и форк с оригиналом и проверить защиту ветки `main`.

### **2. ЗАДАЧИ РАБОТЫ**

**Выполнены следующие задачи:**

> 1. Создание исходного проекта `collab-project` с файлом `CONTRIBUTORS.md`.
> 2. Создание и клонирование форка `collab-project-fork`, настройка `origin` и `upstream`.
> 3. Подготовка вклада в ветке `feature/add_contributor`, создание Merge Request, самопроверка и слияние.
> 4. Синхронизация ветки `main` оригинала, локального клона и форка.
> 5. Настройка защиты `main` оригинала и проверка отклонения прямого `push`.
> 6. Выполнение комплексного задания с функцией `add(a, b)`, слияние второго Merge Request и сохранение истории в `history.txt`.

### **3. ХОД ВЫПОЛНЕНИЯ РАБОТЫ**

**Окружение:** Windows 10, Git for Windows 2.51.0.windows.1, терминал Git Bash (MINGW64), Python 3.12.7, платформа gitlab.com. Оригинал и форк клонированы в отдельные каталоги внутри `vcs/lab-03`.

#### **3.1. Проверка Git и подключения к GitLab**

```bash
git --version
ssh -T git@gitlab.com
```

Вывод команд в терминале

```
git version 2.51.0.windows.1
Welcome to GitLab, @drrrm0471!
```

Подключение по SSH подтверждено. Этот способ использован при клонировании и отправке изменений.

![Проверка версии Git и подключения к GitLab по SSH](img/00-ssh.png)

*Рисунок 1. Проверка версии Git и подключения к GitLab по SSH*

#### **3.2. Создание исходного репозитория**

В GitLab создан публичный проект `collab-project` с начальным `README.md`. В локальном клоне создана таблица участников `CONTRIBUTORS.md`, после чего файл сохранён коммитом и отправлен в исходную ветку `main`.

```bash
git clone git@gitlab.com:drrrm0471/collab-project.git
cd collab-project
git add CONTRIBUTORS.md
git commit -m "add CONTRIBUTORS.md table"
git push origin main
```

Начальный коммит — `406d323`, коммит с таблицей — `180b478`. Форк создан после добавления таблицы, поэтому файл был доступен в обеих копиях проекта. [Файл в оригинале](https://gitlab.com/drrrm0471/collab-project/-/blob/main/CONTRIBUTORS.md)

![Исходный проект после создания](img/01-original.png)

*Рисунок 2. Исходный проект после создания*

#### **3.3. Создание форка и настройка удалённых репозиториев**

```bash
git clone git@gitlab.com:drrrm0471/collab-project-fork.git
cd collab-project-fork
git remote add upstream git@gitlab.com:drrrm0471/collab-project.git
git fetch upstream
git remote -v
git branch -a
```

Фрагмент вывода `git remote -v`

```
origin    git@gitlab.com:drrrm0471/collab-project-fork.git (fetch)
origin    git@gitlab.com:drrrm0471/collab-project-fork.git (push)
upstream  git@gitlab.com:drrrm0471/collab-project.git (fetch)
upstream  git@gitlab.com:drrrm0471/collab-project.git (push)
```

Ветка `upstream/main` появилась после `git fetch upstream`. В дальнейшем рабочие ветки отправлялись в `origin`, а принятые изменения загружались из `upstream`.

![Клонирование форка и проверка адресов origin и upstream](img/02-fork-remotes.png)

*Рисунок 3. Клонирование форка и проверка адресов origin и upstream*

#### **3.4. Создание ветки и подготовка вклада**

В клоне форка от `main` создана ветка `feature/add_contributor`. В таблице участников уточнена роль, а в новом файле `MY_CONTRIBUTION.md` описан вклад в проект.

```bash
git switch -c feature/add_contributor
git add CONTRIBUTORS.md MY_CONTRIBUTION.md
git diff --staged --stat
git commit -m "docs: add contributor profile"
git push -u origin feature/add_contributor
```

Фрагмент вывода команд в терминале

```
[feature/add_contributor e412229] docs: add contributor profile
 2 files changed, 4 insertions(+), 1 deletion(-)
 create mode 100644 MY_CONTRIBUTION.md
 * [new branch]      feature/add_contributor -> feature/add_contributor
```

Параметр `-u` связал локальную ветку с веткой в форке. При отправке следующего коммита с этой ветки было достаточно команды `git push`.

![Создание коммита и отправка ветки feature/add_contributor](img/03-contributor-push.png)

*Рисунок 4. Создание коммита и отправка ветки feature/add_contributor*

#### **3.5. Создание, проверка и слияние Merge Request !1**

[Merge Request !1](https://gitlab.com/drrrm0471/collab-project/-/merge_requests/1) создан из `feature/add_contributor` форка в `main` исходного проекта. На вкладке Changes проверены оба файла. При самопроверке оставлено замечание с просьбой подробнее описать работу с форком.

![Изменения в файлах на вкладке Changes первого Merge Request](img/04-mr1-changes.png)

*Рисунок 5. Изменения в файлах на вкладке Changes первого Merge Request*

В `MY_CONTRIBUTION.md` добавлены сведения о клонировании форка, настройке `upstream` и отправке ветки. Исправление `7128a4b` отправлено в существующий MR.

```bash
git add MY_CONTRIBUTION.md
git commit -m "docs: describe fork workflow"
git push
```

После закрытия обсуждения выполнено слияние с сохранением обоих рабочих коммитов. GitLab добавил в `main` коммит слияния `93775daa` и удалил рабочую ветку в форке.

![Принятие первого Merge Request и закрытое обсуждение](img/04-mr1-merged.png)

*Рисунок 6. Принятие первого Merge Request и закрытое обсуждение*

#### **3.6. Обновление локального репозитория и форка**

```bash
git switch main
git fetch upstream
git log --oneline main..upstream/main
git merge --ff-only upstream/main
git push origin main
git rev-parse main origin/main upstream/main
```

До обновления `git log` показал коммит слияния и два коммита рабочей ветки. `git merge --ff-only` продвинул локальную `main` до вершины оригинала без дополнительного коммита слияния. После отправки в форк все три ссылки указывали на `93775daa`.

![Синхронизация ветки main после первого слияния](img/05-fork-sync.png)

*Рисунок 7. Синхронизация ветки main после первого слияния*

#### **3.7. Настройка и проверка защиты ветки main**

В настройках `collab-project` для `main` установлен запрет прямой и принудительной отправки. Слияние через Merge Request разрешено роли Maintainer.

![Правило защиты ветки main в исходном репозитории](img/06-main-rule.png)

*Рисунок 8. Правило защиты ветки main в исходном репозитории*

Для проверки создана локальная ветка `check/protection` с пустым коммитом.

```bash
git switch --no-track -c check/protection upstream/main
git commit --allow-empty -m "test: verify main protection"
git push upstream HEAD:main
```

Фрагмент вывода команды в терминале

```
remote: GitLab: You are not allowed to push code to protected branches on this project.
 ! [remote rejected] HEAD -> main (pre-receive hook declined)
```

Прямое обновление `main` отклонено. Повторная попытка дала тот же результат. Оба тестовых коммита остались в локальной ветке `check/protection`.

![Отказ GitLab при прямой отправке в main](img/06-push-rejected.png)

*Рисунок 9. Отказ GitLab при прямой отправке в main*

#### **3.8. Комплексное задание**

От `main` создана ветка `feature/calculator`, в которой добавлен файл `calc.py` с функцией `add(a, b)`. Проверка `add(2, 3)` вывела `5`. Изменение сохранено коммитом `504f22b` и отправлено в форк.

```bash
git switch main
git switch -c feature/calculator
python -B -c "from calc import add; assert add(2, 3) == 5; print(add(2, 3))"
git add calc.py
git commit -m "feat: add calculator"
git push -u origin feature/calculator
```

![Первый запуск калькулятора, результат сложения равен 5](img/07-calc-test.png)

*Рисунок 10. Первый запуск калькулятора, результат сложения равен 5*

[Merge Request !2](https://gitlab.com/drrrm0471/collab-project/-/merge_requests/2) создан в `main` оригинала. При самопроверке оставлено замечание о документации функции и проверке отрицательного аргумента. Коммитом `fe0cd3d5` добавлено описание функции. Проверены оба случая сложения.

```bash
python -B -c "from calc import add; assert add(2, 3) == 5; assert add(2, -3) == -1; print(add(2, 3), add(2, -3))"
```

Вывод команды в терминале

```
5 -1
```

После проверки обсуждение закрыто, а оба рабочих коммита включены в `main` оригинала. Коммит слияния — `10a5acc0`.

![Принятие Merge Request с калькулятором](img/07-mr2-merged.png)

*Рисунок 11. Принятие Merge Request с калькулятором*

#### **3.9. Итоговая синхронизация и сохранение истории**

После слияния MR !2 повторена синхронизация по п. 3.6. Команда `git rev-parse main origin/main upstream/main` вывела один и тот же идентификатор для всех трёх ссылок.

```
10a5acc085be488335b68e95c8a06611c0171183
10a5acc085be488335b68e95c8a06611c0171183
10a5acc085be488335b68e95c8a06611c0171183
```

Граф истории сохранён командой `git log --oneline --graph --all > history.txt`. Параметр `--all` включает локальную ветку `check/protection`, поэтому в графе видны также пустые тестовые коммиты. [Полный граф истории](history.txt)

![Итоговая синхронизация трёх ссылок и граф коммитов](img/07-final-history.png)

*Рисунок 12. Итоговая синхронизация трёх ссылок и граф коммитов*

#### **3.10. Результаты работы**

> 1. В исходный проект приняты [Merge Request !1](https://gitlab.com/drrrm0471/collab-project/-/merge_requests/1) с вкладом участника и [Merge Request !2](https://gitlab.com/drrrm0471/collab-project/-/merge_requests/2) с калькулятором. После каждой проверки в исходную ветку отправлен дополнительный коммит.
> 2. Защита ветки `main` подтверждена серверным отказом при прямом `push`.
> 3. После второго слияния `main`, `origin/main` и `upstream/main` синхронизированы на коммите `10a5acc0`.
> 4. В комплект отчёта включены копии файлов [CONTRIBUTORS.md](CONTRIBUTORS.md), [MY_CONTRIBUTION.md](MY_CONTRIBUTION.md), [calc.py](calc.py), [history.txt](history.txt) и [скриншоты выполнения](img/).

Работа выполнена индивидуально. Замечания и последующие правки в обоих MR относятся к самопроверке. Взаимное ревью с другим студентом не проводилось.

### **4. ОТВЕТЫ НА КОНТРОЛЬНЫЕ ВОПРОСЫ**

#### **1. Что такое форк репозитория и зачем он нужен?**

Форк — самостоятельная копия репозитория на сервере, связанная с исходным проектом. Участник может отправлять коммиты в свой форк и предлагать их для включения в оригинал через Merge Request. В работе форком был `collab-project-fork`, а его локальная копия получена командой `git clone`.

#### **2. В чём разница между `git fetch` и `git pull`?**

`git fetch` загружает коммиты и обновляет ссылки на удалённые ветки. Текущая локальная ветка при этом остаётся на прежнем коммите. `git pull` после получения данных интегрирует изменения в текущую ветку. Способ интеграции зависит от параметров и настроек Git. В работе операции выполнены отдельно через `git fetch upstream` и `git merge --ff-only upstream/main`.

#### **3. Зачем добавлять `upstream` при работе с форком?**

В клоне форка `origin` указывает на форк. Адрес исходного проекта добавляется отдельно под именем `upstream`, чтобы получать принятые в оригинале изменения. Команда `git fetch upstream` обновляет ссылку `upstream/main`, по которой можно синхронизировать локальную ветку.

#### **4. Что такое Merge Request (Pull Request) и какова его роль в совместной разработке?**

Merge Request — запрос на включение изменений из исходной ветки в целевую. На странице запроса собраны изменённые строки, коммиты, замечания и результаты автоматических проверок, если они настроены. В GitHub аналогичный запрос называется Pull Request. В работе оба MR были направлены из рабочих веток форка в `main` исходного проекта.

#### **5. Какие этапы проходит MR от создания до слияния?**

Автор публикует рабочую ветку, открывает MR и указывает целевую ветку и цель изменений. Затем просматривают различия, выполняют предусмотренные проектом проверки и обсуждают замечания. Исправления отправляются новыми коммитами в ту же исходную ветку и появляются в уже открытом MR. После завершения требуемых проверок и обсуждений уполномоченный участник выполняет слияние.

#### **6. Что такое Code Review и зачем он нужен?**

Code Review — проверка предлагаемых изменений другим участником до слияния. При проверке оценивают правильность решения, понятность кода и достаточность тестов. Замечания можно привязать к отдельной строке и закрыть после исправления. В данной работе этот порядок продемонстрирован в режиме самопроверки.

#### **7. Как обновить форк, если исходный репозиторий изменился?**

В локальном клоне форка нужно переключиться на `main`, выполнить `git fetch upstream`, затем `git merge --ff-only upstream/main` и `git push origin main`. В работе локальная ветка и форк не содержали отдельных изменений в `main`, поэтому fast-forward прошёл успешно. Если истории разошлись, сначала сравнивают коммиты обеих веток и выбирают способ объединения.

#### **8. Что такое защищённые ветки (Protected Branches) и зачем они нужны?**

Защищённые ветки — ветки, для которых GitLab ограничивает прямую отправку, слияние и принудительную отправку. Такие правила позволяют контролировать изменения в основной ветке. В исходном `collab-project` прямой `push` в `main` запрещён, а слияние через MR разрешено роли Maintainer. Попытка прямого `push` была отклонена сервером.

#### **9. В чём разница между методами слияния: "Merge commit", "Squash commits", "Rebase and merge"?**

При Merge commit сохраняются исходные коммиты и добавляется коммит, связывающий две линии истории. При Squash commits изменения исходной ветки объединяются в один новый коммит. При Rebase and merge коммиты повторно применяются поверх целевой ветки, при необходимости получают новые идентификаторы и затем включаются в неё. В лабораторной выбран вариант с коммитом слияния, а Squash выключен.

#### **10. Как добавить нескольких участников в GitLab-проект?**

Владелец проекта или участник с нужными правами открывает **Manage → Members**, выбирает **Invite members** и указывает имена пользователей или адреса электронной почты. Для каждого приглашения задаётся роль и, при необходимости, срок доступа. Например, роль Reporter подходит для просмотра, а Developer даёт право работать с обычными ветками согласно настройкам проекта.

### **5. ИСПОЛЬЗУЕМЫЕ КОМАНДЫ**

```bash
# Проверка подключения и клонирование форка
ssh -T git@gitlab.com
git clone git@gitlab.com:drrrm0471/collab-project-fork.git
git remote add upstream git@gitlab.com:drrrm0471/collab-project.git
git remote -v
git branch -a

# Рабочие ветки и отправка изменений
git switch -c feature/add_contributor
git push -u origin feature/add_contributor
git switch -c feature/calculator
git push -u origin feature/calculator

# Синхронизация и сохранение истории
git switch main
git fetch upstream
git merge --ff-only upstream/main
git push origin main
git rev-parse main origin/main upstream/main
git log --oneline --graph --all > history.txt

# Проверка защиты main
git switch --no-track -c check/protection upstream/main
git commit --allow-empty -m "test: verify main protection"
git push upstream HEAD:main
```

### **6. ВЫВОДЫ**

> 1. Настроена работа с двумя удалёнными репозиториями в одном локальном клоне. Рабочие ветки отправлялись в `origin`, а изменения исходного проекта получались из `upstream`.
> 2. На примере двух Merge Request проверено, что новый коммит в исходной ветке добавляется в уже открытый запрос. После слияния оба рабочих коммита каждого MR сохранились в истории `main`.
> 3. Запрет прямого `push` в `main` подтверждён экспериментом. Обновление оригинала выполнено через Merge Request.
> 4. Работа калькулятора проверена на положительных и отрицательных аргументах. Совпадение трёх итоговых хешей подтвердило синхронизацию, а граф коммитов сохранил ход работы.
