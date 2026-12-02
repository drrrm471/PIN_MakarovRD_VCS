# **Отчет по лабораторной работе №2: «Ветвление, слияние и разрешение конфликтов в Git»**

## **Сведения о студенте**

**Дата:** 2026-10-12  
**Семестр:** 3 курс, 5 семестр  
**Группа:** ПИН-б-о-24-1  
**Дисциплина:** Системы контроля версий  
**Студент:** Макаров Роман Дмитриевич

### **Структура готового проекта**

```
hello-git/
├── .git/          # Локальная база данных репозитория Git
├── .gitignore     # Правила игнорирования файлов (ЛР №1)
├── README.md      # Описание проекта (ЛР №1)
├── features.txt   # Файл для экспериментов с ветками и конфликтами
├── config.txt     # Конфигурация БД (rebase с конфликтом)
├── version.txt    # Версия релиза (Git Flow)
├── diff.txt       # Разница между двумя последними коммитами
└── history.txt    # Граф истории всех веток
```

### **Ссылка на репозиторий GitLab**

```
https://gitlab.com/drrrm0471/hello-git
```

### **1. ЦЕЛЬ РАБОТЫ**

> 1. Освоить работу с ветками в Git: создание, переключение, удаление.
> 2. Научиться выполнять слияние веток (`git merge`) в различных сценариях.
> 3. Изучить механизм возникновения конфликтов и освоить их разрешение.
> 4. Познакомиться с перебазированием (`git rebase`) и сравнить его со слиянием.
> 5. Закрепить навыки работы с удалённым репозиторием GitLab.

### **2. ЗАДАЧИ РАБОТЫ**

**Выполнены следующие задачи:**

> 1. Создание файла `features.txt` — общего предка для экспериментов с ветками.
> 2. Создание веток `feature/payment` и `feature/notifications`, внесение в них расходящихся изменений.
> 3. Слияние без конфликта с сохранением ветки в истории (`git merge --no-ff`).
> 4. Слияние с конфликтом и его ручное разрешение.
> 5. Перебазирование ветки `feature/database` на `main` (`git rebase`) с разрешением конфликта.
> 6. Сравнение истории после merge и rebase.
> 7. Отправка всех веток в GitLab, создание и слияние Merge Request.
> 8. Создание релизной ветки `release/v1.0` (Git Flow) и Merge Request «Release v1.0.0».
> 9. Выполнение комплексного задания: коммиты фич, `git diff`, откат через `git revert`, rebase и fast-forward слияние, ветка `release/v1.1`, сохранение истории в `history.txt`.

### **3. ХОД ВЫПОЛНЕНИЯ РАБОТЫ**

**Окружение:** Windows, Git for Windows 2.51.0, терминал Git Bash (MINGW64), платформа gitlab.com. Работа выполнена в репозитории `hello-git` из лабораторной работы №1.

#### **3.1. Подготовка репозитория**

```bash
cd /c/Users/MSI/Documents/Projects/Working/vcs/lab-01/hello-git
git status
```

Вывод команды в терминале:

```
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
```

Рабочий каталог чистый, локальная ветка `main` совпадает с `origin/main` — можно начинать эксперименты с ветками.

#### **3.2. Создание файла для экспериментов**

```bash
echo "Основные функции приложения:" > features.txt
echo "1. Авторизация пользователя" >> features.txt
echo "2. Просмотр профиля" >> features.txt
echo "3. Редактирование профиля" >> features.txt

git add features.txt
git commit -m "feat: add features.txt with core features"
```

Вывод команд в терминале:

```
[main 500e618] feat: add features.txt with core features
 1 file changed, 4 insertions(+)
 create mode 100644 features.txt
```

Коммит `500e618` станет общим предком для веток, создаваемых далее: при слиянии Git сравнивает изменения каждой ветки именно с ним.

#### **3.3. Создание ветки и переключение**

```bash
git branch feature/payment
git checkout feature/payment
git branch
```

Вывод команд в терминале:

```
Switched to branch 'feature/payment'

$ git branch
* feature/payment
  main
```

`git branch <имя>` создаёт новый указатель на текущий коммит, `git checkout` переключает `HEAD` на эту ветку. Звёздочка отмечает текущую ветку.

#### **3.4. Изменения в ветке feature/payment**

```bash
echo "4. Оплата банковской картой" >> features.txt
echo "5. История платежей" >> features.txt
cat features.txt
git add features.txt
git commit -m "feat(payment): add payment and history features"
```

Вывод команд в терминале:

```
$ cat features.txt
Основные функции приложения:
1. Авторизация пользователя
2. Просмотр профиля
3. Редактирование профиля
4. Оплата банковской картой
5. История платежей

$ git commit -m "feat(payment): add payment and history features"
[feature/payment 7efa7a9] feat(payment): add payment and history features
 1 file changed, 2 insertions(+)
```

Коммит существует только в ветке `feature/payment`. В сообщении использован scope `(payment)` — указание части проекта по соглашению Conventional Commits.

#### **3.5. Создание второй ветки с конфликтующими изменениями**

```bash
git checkout main
git checkout -b feature/notifications

echo "1. Авторизация с двухфакторной аутентификацией" > features.txt
echo "2. Просмотр профиля с аватаркой" >> features.txt
echo "3. Редактирование профиля" >> features.txt
echo "4. Система уведомлений" >> features.txt

git add features.txt
git commit -m "feat(notifications): add 2FA and notification system"
```

Вывод команд в терминале:

```
Switched to branch 'main'
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

Switched to a new branch 'feature/notifications'

[feature/notifications de322e5] feat(notifications): add 2FA and notification system
 1 file changed, 3 insertions(+), 3 deletions(-)
```

Ключ `-b` создаёт ветку и сразу переключается на неё. Первая команда `echo` с `>` перезаписывает файл: удалены заголовок и прежние строки 1–2, добавлены новые строки 1, 2 и 4. После этого от общего предка `500e618` расходятся две ветки:

```
          7efa7a9  ← feature/payment
         /
500e618 ← main
         \
          de322e5  ← feature/notifications
```

#### **3.6. Слияние без конфликта**

```bash
git checkout main
git merge feature/payment --no-ff -m "Merge branch 'feature/payment'"
git log --oneline --graph --all
```

Вывод команд в терминале:

```
Merge made by the 'ort' strategy.
 features.txt | 2 ++
 1 file changed, 2 insertions(+)

$ git log --oneline --graph --all
*   e260c70 (HEAD -> main) Merge branch 'feature/payment'
|\
| * 7efa7a9 (feature/payment) feat(payment): add payment and history features
|/
| * de322e5 (feature/notifications) feat(notifications): add 2FA and notification system
|/
* 500e618 feat: add features.txt with core features
* 68a4024 (origin/main) chore: add .gitignore
* 0eb5c91 feat: add README.md with project description
```

Ветка `main` с момента ответвления не менялась, поэтому Git мог бы выполнить fast-forward — просто передвинуть указатель `main` на `7efa7a9` без нового коммита. Ключ `--no-ff` запрещает перемотку: создан merge-коммит `e260c70` с двумя родителями, и в истории сохранился факт существования отдельной ветки. Конфликта нет — в `feature/payment` строки только добавлены в конец файла.

#### **3.7. Слияние с конфликтом**

```bash
git merge feature/notifications
git status
cat features.txt
```

Вывод команд в терминале:

```
Auto-merging features.txt
CONFLICT (content): Merge conflict in features.txt
Automatic merge failed; fix conflicts and then commit the result.

$ git status
On branch main
Your branch is ahead of 'origin/main' by 3 commits.
  (use "git push" to publish your local commits)

You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
        both modified:   features.txt

no changes added to commit (use "git add" and/or "git commit -a")

$ cat features.txt
1. Авторизация с двухфакторной аутентификацией
2. Просмотр профиля с аватаркой
3. Редактирование профиля
<<<<<<< HEAD
4. Оплата банковской картой
5. История платежей
=======
4. Система уведомлений
>>>>>>> feature/notifications
```

Слияние остановлено, в приглашении терминала отображается состояние `(main|MERGING)`. Маркеры конфликта: от `<<<<<<< HEAD` до `=======` — версия текущей ветки `main`, от `=======` до `>>>>>>> feature/notifications` — версия сливаемой ветки.

**Отличие от методички.** В методичке конфликт показан одним блоком на весь файл. Фактически Git выполняет слияние построчно относительно общего предка `500e618`: заголовок и строки 1–2 менялись только в `feature/notifications`, поэтому эти изменения применены автоматически (заголовок удалён, строки 1–2 заменены). Конфликт возник только в месте после строки 3, где новые строки добавили обе ветки.

#### **3.8. Разрешение конфликта вручную**

Файл отредактирован в редакторе `nano features.txt`: возвращена строка заголовка, удалены маркеры конфликта, строка «4. Система уведомлений» перенумерована в «6. Система уведомлений».

```bash
cat features.txt
git add features.txt
git commit -m "merge: resolve conflict between payment and notifications"
git log --oneline --graph --all
```

Вывод команд в терминале:

```
$ cat features.txt
Основные функции приложения:
1. Авторизация с двухфакторной аутентификацией
2. Просмотр профиля с аватаркой
3. Редактирование профиля
4. Оплата банковской картой
5. История платежей
6. Система уведомлений

$ git commit -m "merge: resolve conflict between payment and notifications"
[main 3323b3c] merge: resolve conflict between payment and notifications

$ git log --oneline --graph --all
*   3323b3c (HEAD -> main) merge: resolve conflict between payment and notifications
|\
| * de322e5 (feature/notifications) feat(notifications): add 2FA and notification system
* |   e260c70 Merge branch 'feature/payment'
|\ \
| |/
|/|
| * 7efa7a9 (feature/payment) feat(payment): add payment and history features
|/
* 500e618 feat: add features.txt with core features
* 68a4024 (origin/main) chore: add .gitignore
* 0eb5c91 feat: add README.md with project description
```

Команда `git add` после редактирования отмечает конфликт в файле как разрешённый, `git commit` завершает слияние merge-коммитом `3323b3c` с двумя родителями (`e260c70` и `de322e5`). Отменить незавершённое слияние можно командой `git merge --abort`.

#### **3.9. Создание ситуации для rebase**

```bash
git checkout main
git checkout -b feature/database
echo "database: SQLite" > config.txt
echo "database: PostgreSQL" >> config.txt
git add config.txt
git commit -m "feat(db): add database configuration"

git checkout main
echo "database: MySQL" > config.txt
git add config.txt
git commit -m "fix(db): change default database to MySQL"
```

Вывод команд в терминале:

```
Switched to a new branch 'feature/database'

[feature/database 3fa95af] feat(db): add database configuration
 1 file changed, 2 insertions(+)
 create mode 100644 config.txt

Switched to branch 'main'
Your branch is ahead of 'origin/main' by 5 commits.
  (use "git push" to publish your local commits)

[main b009a11] fix(db): change default database to MySQL
 1 file changed, 1 insertion(+)
 create mode 100644 config.txt
```

Обе ветки создали файл `config.txt` с разным содержимым — подготовлен конфликт для перебазирования.

#### **3.10. Перебазирование (rebase)**

```bash
git checkout feature/database
git rebase main
git status
cat config.txt
```

Вывод команд в терминале:

```
Switched to branch 'feature/database'

$ git rebase main
Auto-merging config.txt
CONFLICT (add/add): Merge conflict in config.txt
error: could not apply 3fa95af... feat(db): add database configuration
hint: Resolve all conflicts manually, mark them as resolved with
hint: "git add/rm <conflicted_files>", then run "git rebase --continue".
hint: You can instead skip this commit: run "git rebase --skip".
hint: To abort and get back to the state before "git rebase", run "git rebase --abort".
Could not apply 3fa95af... # feat(db): add database configuration

$ git status
interactive rebase in progress; onto b009a11
Last command done (1 command done):
   pick 3fa95af # feat(db): add database configuration
No commands remaining.
You are currently rebasing branch 'feature/database' on 'b009a11'.
  (fix conflicts and then run "git rebase --continue")
  (use "git rebase --skip" to skip this patch)
  (use "git rebase --abort" to check out the original branch)

Unmerged paths:
  (use "git restore --staged <file>..." to unstage)
  (use "git add <file>..." to mark resolution)
        both added:      config.txt

$ cat config.txt
<<<<<<< HEAD
database: MySQL
=======
database: SQLite
database: PostgreSQL
>>>>>>> 3fa95af (feat(db): add database configuration)
```

Rebase переносит коммиты ветки на вершину `main` (`b009a11`). Тип конфликта `add/add` — обе стороны создали один и тот же файл. При rebase роли маркеров обратны слиянию: `HEAD` — это ветка `main`, на которую выполняется перенос, а нижняя часть — переносимый коммит ветки.

Конфликт разрешён в `nano`: сохранены все три варианта БД, маркеры удалены.

```bash
cat config.txt
git add config.txt
git rebase --continue
```

Вывод команд в терминале:

```
$ cat config.txt
database: MySQL
database: SQLite
database: PostgreSQL

$ git rebase --continue
[detached HEAD f5e3624] feat(db): add database configuration
 1 file changed, 2 insertions(+)
Successfully rebased and updated refs/heads/feature/database.
```

При `git rebase --continue` открылся редактор с сообщением коммита — оно оставлено без изменений. Перенесённый коммит получил новый хеш `f5e3624` (был `3fa95af`), так как у него сменился родитель.

#### **3.11. Сравнение merge и rebase**

```bash
git log --oneline --graph --all
```

Вывод команды в терминале:

```
* f5e3624 (HEAD -> feature/database) feat(db): add database configuration
* b009a11 (main) fix(db): change default database to MySQL
*   3323b3c merge: resolve conflict between payment and notifications
|\
| * de322e5 (feature/notifications) feat(notifications): add 2FA and notification system
* |   e260c70 Merge branch 'feature/payment'
|\ \
| |/
|/|
| * 7efa7a9 (feature/payment) feat(payment): add payment and history features
|/
* 500e618 feat: add features.txt with core features
* 68a4024 (origin/main) chore: add .gitignore
* 0eb5c91 feat: add README.md with project description
```

В верхней части графа после rebase история линейна: `f5e3624` идёт прямо за `b009a11` без ответвления и merge-коммита. В нижней части видны «ромбы» от двух слияний.

| | merge | rebase |
|:---|:---|:---|
| История | ветвистая, видны ветки | линейная |
| Новый коммит | merge-коммит с двумя родителями | нет, коммиты ветки пересоздаются |
| Хеши коммитов ветки | сохраняются | изменяются |
| Применение | допустим на общих ветках | только для локальных, неопубликованных коммитов |

#### **3.12. Отправка изменений в GitLab и Merge Request**

```bash
git push --all origin
```

Вывод команды в терминале:

```
Enumerating objects: 20, done.
Counting objects: 100% (20/20), done.
Delta compression using up to 16 threads
Compressing objects: 100% (18/18), done.
Writing objects: 100% (19/19), 1.88 KiB | 213.00 KiB/s, done.
Total 19 (delta 9), reused 0 (delta 0), pack-reused 0 (from 0)
remote:
remote: To create a merge request for feature/database, visit:
remote:   https://gitlab.com/drrrm0471/hello-git/-/merge_requests/new?merge_request%5Bsource_branch%5D=feature%2Fdatabase
remote:
remote: To create a merge request for feature/notifications, visit:
remote:   https://gitlab.com/drrrm0471/hello-git/-/merge_requests/new?merge_request%5Bsource_branch%5D=feature%2Fnotifications
remote:
remote: To create a merge request for feature/payment, visit:
remote:   https://gitlab.com/drrrm0471/hello-git/-/merge_requests/new?merge_request%5Bsource_branch%5D=feature%2Fpayment
remote:
To gitlab.com:drrrm0471/hello-git.git
   68a4024..b009a11  main -> main
 * [new branch]      feature/database -> feature/database
 * [new branch]      feature/notifications -> feature/notifications
 * [new branch]      feature/payment -> feature/payment
```

Ключ `--all` отправляет все локальные ветки. Тегов в работе не создавалось, поэтому `git push --tags` не требовался.

В веб-интерфейсе GitLab создан Merge Request **!1**:

| Параметр | Значение |
|:---|:---|
| Source branch | `feature/database` (`f5e36240`) |
| Target branch | `main` (`b009a112`) |
| Title | `feat(db): add database configuration` |
| Description | Добавлена конфигурация БД (SQLite, PostgreSQL) |
| Merge options | Delete source branch when merge request is accepted |
| Результат | **Merged**, «Changes merged into main with 90b70fda», «Deleted the source branch» |

GitLab по умолчанию создаёт merge-коммит («1 commit and 1 merge commit will be added to main»). Над формой MR отображалось предупреждение «Verify your identity to run this pipeline» — оно относится к запуску пайплайнов CI/CD и на слияние не влияет.

#### **3.13. Релизная ветка (Git Flow)**

```bash
git checkout main
git checkout -b release/v1.0
echo "version: 1.0.0" > version.txt
git add version.txt
git commit -m "chore(release): bump version to 1.0.0"
git push origin release/v1.0
```

Вывод команд в терминале:

```
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

Switched to a new branch 'release/v1.0'

[release/v1.0 53fca24] chore(release): bump version to 1.0.0
 1 file changed, 1 insertion(+)
 create mode 100644 version.txt

$ git push origin release/v1.0
...
To gitlab.com:drrrm0471/hello-git.git
 * [new branch]      release/v1.0 -> release/v1.0
```

Сообщение «up to date with 'origin/main'» основано на локальной копии `origin/main`, которая не обновлялась после слияния MR на сайте: Git не обращается к серверу без `git fetch`/`git pull`.

В GitLab создан Merge Request **!2** «Release v1.0.0» из `release/v1.0` в `main` (описание: «Релиз версии 1.0.0: добавлен файл version.txt»). Результат: **Merged**, «Changes merged into main with b10f1fee», исходная ветка удалена.

#### **3.14. Комплексное задание**

**Синхронизация `main` с GitLab** — перед продолжением работы локальная ветка `main` отставала от серверной на коммиты двух Merge Request:

```bash
git checkout main
git pull
```

```
From gitlab.com:drrrm0471/hello-git
   b009a11..b10f1fe  main       -> origin/main
Updating b009a11..b10f1fe
Fast-forward
 config.txt  | 2 ++
 version.txt | 1 +
 2 files changed, 3 insertions(+)
 create mode 100644 version.txt
```

**Задачи 1–2. Две фичи в `main`:**

```bash
echo "первая фича" >> features.txt
git add features.txt
git commit -m "feat: add first feature"
echo "вторая фича" >> features.txt
git add features.txt
git commit -m "feat: add second feature"
```

```
[main e7ebac3] feat: add first feature
 1 file changed, 1 insertion(+)
[main e1a9a79] feat: add second feature
 1 file changed, 1 insertion(+)
```

**Задача 3. Ветка `feature/third`:**

```bash
git checkout -b feature/third
echo "третья фича" >> features.txt
git add features.txt
git commit -m "feat: add third feature"
```

```
[feature/third adcb8f6] feat: add third feature
 1 file changed, 1 insertion(+)
```

**Задача 4. Разница между двумя последними коммитами:**

```bash
git diff HEAD~2 HEAD > diff.txt
cat diff.txt
```

```
diff --git a/features.txt b/features.txt
index 01070de..3853fc4 100644
--- a/features.txt
+++ b/features.txt
@@ -6,3 +6,5 @@
 5. История платежей
 6. Система уведомлений
 первая фича
+вторая фича
+третья фича
```

`HEAD~2` — коммит на два шага раньше текущего. Строки с `+` добавлены, без знака — контекст; `@@ -6,3 +6,5 @@` — было 3 строки начиная с 6-й, стало 5.

**Задача 5. Откат и исправленная фича.** Методичка допускает `git reset --hard HEAD~3` или `git revert`. Выбран `git revert`: `reset --hard HEAD~3` удалил бы из `main` merge-коммит `b10f1fe`, уже опубликованный в GitLab, и последующий `git push` был бы отклонён. `git revert` не переписывает историю, а создаёт новый коммит, отменяющий изменения указанного.

```bash
git checkout main
git revert HEAD
cat features.txt
echo "исправленная фича" >> features.txt
git add features.txt
git commit -m "fix: add corrected feature"
```

```
[main ed80364] Revert "feat: add second feature"
 1 file changed, 1 deletion(-)

$ cat features.txt
Основные функции приложения:
1. Авторизация с двухфакторной аутентификацией
2. Просмотр профиля с аватаркой
3. Редактирование профиля
4. Оплата банковской картой
5. История платежей
6. Система уведомлений
первая фича

[main 0b821cf] fix: add corrected feature
 1 file changed, 1 insertion(+)
```

**Задача 6. Rebase `feature/third` на `main`:**

```bash
git checkout feature/third
git rebase main
cat features.txt
```

```
Auto-merging features.txt
CONFLICT (content): Merge conflict in features.txt
error: could not apply adcb8f6... feat: add third feature

$ cat features.txt
...
6. Система уведомлений
первая фича
<<<<<<< HEAD
исправленная фича
=======
вторая фича
третья фича
>>>>>>> adcb8f6 (feat: add third feature)
```

Переносится только коммит «третья фича» — первая и вторая фичи уже есть в `main`. Строка «вторая фича» попала в конфликтный блок, так как третья фича добавлялась после неё, а в `main` она отменена. Конфликт разрешён в `nano`: оставлены «исправленная фича» и «третья фича», маркеры и «вторая фича» удалены.

```bash
git add features.txt
git rebase --continue
```

```
[detached HEAD 8564cc7] feat: add third feature
 1 file changed, 1 insertion(+)
Successfully rebased and updated refs/heads/feature/third.
```

**Задача 7. Слияние в `main`:**

```bash
git checkout main
git merge feature/third
```

```
Updating 0b821cf..8564cc7
Fast-forward
 features.txt | 1 +
 1 file changed, 1 insertion(+)
```

После rebase ветка `feature/third` является прямым продолжением `main`, поэтому слияние выполнено перемоткой (fast-forward) без merge-коммита.

**Задача 8. Релизная ветка от `main`:**

```bash
git checkout -b release/v1.1
git push origin release/v1.1
```

```
Switched to a new branch 'release/v1.1'
...
To gitlab.com:drrrm0471/hello-git.git
 * [new branch]      release/v1.1 -> release/v1.1
```

**Сохранение истории и отправка в GitLab:**

```bash
git checkout main
git log --oneline --graph --all > history.txt
git add diff.txt history.txt
git commit -m "docs: add diff and history"
git push origin main feature/third
```

```
[main fc4f600] docs: add diff and history
 2 files changed, 37 insertions(+)
 create mode 100644 diff.txt
 create mode 100644 history.txt
...
To gitlab.com:drrrm0471/hello-git.git
   b10f1fe..fc4f600  main -> main
 * [new branch]      feature/third -> feature/third
```

Ветки отправлены явно, а не через `--all`: локальные `feature/database` и `release/v1.0` уже удалены на GitLab после слияния MR и не должны создаваться повторно.

Содержимое `history.txt` (при выводе в файл `git log` не добавляет метки веток):

```
* 8564cc7 feat: add third feature
* 0b821cf fix: add corrected feature
* ed80364 Revert "feat: add second feature"
* e1a9a79 feat: add second feature
* e7ebac3 feat: add first feature
*   b10f1fe Merge branch 'release/v1.0' into 'main'
|\
| * 53fca24 chore(release): bump version to 1.0.0
* |   90b70fd Merge branch 'feature/database' into 'main'
|\ \
| |/
|/|
| * f5e3624 feat(db): add database configuration
|/
* b009a11 fix(db): change default database to MySQL
*   3323b3c merge: resolve conflict between payment and notifications
|\
| * de322e5 feat(notifications): add 2FA and notification system
* |   e260c70 Merge branch 'feature/payment'
|\ \
| |/
|/|
| * 7efa7a9 feat(payment): add payment and history features
|/
* 500e618 feat: add features.txt with core features
* 68a4024 chore: add .gitignore
* 0eb5c91 feat: add README.md with project description
```

Итоговое содержимое `features.txt`:

```
Основные функции приложения:
1. Авторизация с двухфакторной аутентификацией
2. Просмотр профиля с аватаркой
3. Редактирование профиля
4. Оплата банковской картой
5. История платежей
6. Система уведомлений
первая фича
исправленная фича
третья фича
```

### **4. ОТВЕТЫ НА КОНТРОЛЬНЫЕ ВОПРОСЫ**

#### **1. Что такое ветка в Git и как она реализована технически?**

Ветка — это подвижный указатель на коммит. Технически это файл `.git/refs/heads/<имя>`, содержащий 40-символьный хеш коммита, поэтому ветки создаются мгновенно и не копируют файлы. При новом коммите указатель текущей ветки автоматически сдвигается на него. Указатель `HEAD` хранит, на какой ветке находится пользователь.

#### **2. В чём разница между `git merge` и `git rebase`? Когда что применять?**

`git merge` объединяет истории, создавая merge-коммит с двумя родителями; существующие коммиты не меняются, история остаётся ветвистой. `git rebase` переносит коммиты ветки на вершину другой ветки, пересоздавая их с новыми хешами; история становится линейной. Merge применяют для слияния общих и опубликованных веток, rebase — для обновления своей локальной ветки перед слиянием (как `feature/database` и `feature/third` в работе).

#### **3. Что такое конфликт слияния и как он возникает?**

Конфликт возникает, когда две ветки по-разному изменили одно и то же место файла относительно общего предка, и Git не может выбрать вариант автоматически. Если место изменено только в одной ветке, Git применяет изменение сам. В работе конфликты возникли при слиянии `feature/notifications` (обе ветки добавили строки после строки 3) и при rebase (`add/add` — обе ветки создали `config.txt`).

#### **4. Как разрешить конфликт вручную? Что означают маркеры `<<<<<<<`, `=======`, `>>>>>>>`?**

Между `<<<<<<< HEAD` и `=======` находится версия текущей ветки, между `=======` и `>>>>>>> <ветка>` — версия сливаемой ветки (при rebase роли меняются: `HEAD` — ветка, на которую выполняется перенос). Нужно отредактировать файл, оставив нужный вариант, удалить маркеры, выполнить `git add <файл>` и завершить операцию: `git commit` при слиянии или `git rebase --continue` при rebase. Отмена — `git merge --abort` / `git rebase --abort`.

#### **5. В чём отличие `git reset` от `git revert`? Когда какой использовать?**

`git reset` перемещает указатель ветки назад, «выбрасывая» последующие коммиты (`--soft` сохраняет изменения в индексе, `--mixed` — в рабочем каталоге, `--hard` удаляет их полностью); история переписывается. `git revert` создаёт новый коммит, отменяющий изменения указанного, история не переписывается. `reset` допустим для локальных неопубликованных коммитов, `revert` — для коммитов, уже отправленных на сервер (поэтому в задаче 5 выбран `revert`).

#### **6. Что такое fast-forward merge и чем он отличается от трёхстороннего слияния?**

Fast-forward выполняется, когда целевая ветка не изменялась после ответвления: Git просто передвигает её указатель вперёд, новый коммит не создаётся (задача 7 комплексного задания). Трёхстороннее слияние нужно, когда обе ветки ушли вперёд: Git сравнивает три версии — общего предка и вершины обеих веток — и создаёт merge-коммит с двумя родителями (шаг 3.8). Ключ `--no-ff` принудительно создаёт merge-коммит даже там, где возможна перемотка (шаг 3.6).

#### **7. Зачем нужна ветка `release` в Git Flow?**

Ветка `release/*` отводится от основной ветки для подготовки выпуска версии: в ней выполняются только финальные правки (номер версии, исправления), а разработка новых функций продолжается в других ветках. После подготовки релиз вливается в `main` (в работе — MR «Release v1.0.0» с файлом `version.txt`).

#### **8. Как отправить все локальные ветки в удалённый репозиторий?**

Командой `git push --all origin`; теги отправляются отдельно — `git push --tags origin`. Для отправки отдельных веток они перечисляются явно: `git push origin main feature/third`.

#### **9. Почему rebase считается опасной операцией на общих ветках?**

Rebase пересоздаёт коммиты с новыми хешами (в работе `3fa95af` → `f5e3624`, `adcb8f6` → `8564cc7`). Если старые коммиты уже получили другие участники, их история разойдётся с переписанной: обычный `push` будет отклонён, потребуется `push --force`, который может уничтожить чужую работу, а при последующих слияниях появятся дубли коммитов. Поэтому rebase применяют только к своим ещё не опубликованным коммитам.

### **5. ИСПОЛЬЗУЕМЫЕ КОМАНДЫ**

```bash
# Ветки
git branch feature/payment
git checkout feature/payment
git checkout -b feature/notifications
git branch

# Слияние
git merge feature/payment --no-ff -m "Merge branch 'feature/payment'"
git merge feature/notifications
git merge feature/third

# Разрешение конфликтов
git status
cat features.txt
nano features.txt
git add features.txt
git commit -m "merge: resolve conflict between payment and notifications"

# Перебазирование
git rebase main
git rebase --continue

# История и сравнение
git log --oneline --graph --all
git diff HEAD~2 HEAD > diff.txt
git log --oneline --graph --all > history.txt

# Отмена изменений
git revert HEAD

# Удалённый репозиторий
git push --all origin
git push origin release/v1.0
git pull
git push origin main feature/third
```

### **6. ВЫВОДЫ**

> 1. Освоена работа с ветками: создание (`git branch`, `git checkout -b`), переключение и просмотр; ветки `feature/database` и `release/v1.0` удалены на GitLab при принятии Merge Request.
> 2. Выполнены слияния в разных сценариях: с принудительным merge-коммитом (`--no-ff`), трёхстороннее слияние с конфликтом и fast-forward после rebase.
> 3. Изучен механизм конфликтов: Git сливает файлы построчно относительно общего предка и останавливается только там, где изменения внесены в обеих ветках; конфликты разрешены вручную.
> 4. Выполнено перебазирование с разрешением конфликта; сравнение графов показало линейную историю после rebase и смену хешей перенесённых коммитов.
> 5. Ветки отправлены в GitLab, созданы и приняты Merge Request !1 и !2 (релиз v1.0.0 по Git Flow); для отмены опубликованного коммита применён безопасный `git revert`.
