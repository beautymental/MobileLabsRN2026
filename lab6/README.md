# Лабораторна робота №6

**Студент:** Домбровський Богдан, ІПЗк-24-1  
**Репозиторій:** [MobileLabsRN2026](https://github.com/beautymental/MobileLabsRN2026)

Тема: Хмарна інфраструктура мобільних застосунків: Firebase та Firestore.

Адаптація навчального прикладу [MobileLabsRN2025, lab6](https://github.com/kerosene2562/MobileLabsRN2025/tree/lab6) (Романець Олександр). Оригінальні скріншоти нижче ілюструють вихідний приклад, а не перевірений запуск адаптації.

## Запуск

1. Створіть власний проєкт у Firebase Console, увімкніть Email/Password та Cloud Firestore.
2. Зареєструйте вебзастосунок, скопіюйте `.env.example` у `.env` та заповніть параметри Firebase.
3. Опублікуйте правила з `firestore.rules` у Firebase Console.
4. Виконайте `npm ci` та `npx expo start`.

## Функціонал

Реєстрація, вхід, вихід, скидання пароля, редагування профілю (ім’я, вік, місто), повторна автентифікація перед видаленням акаунта.

## Демонстраційні скріншоти вихідного прикладу

![Приклад 1](screenshots/1.jpg)
![Приклад 2](screenshots/2.jpg)
![Приклад 3](screenshots/3.jpg)
![Приклад 4](screenshots/4.jpg)

## Контрольні запитання

1. Firebase Authentication: `createUserWithEmailAndPassword`, `signInWithEmailAndPassword`, `signOut`, `sendPasswordResetEmail`; `onAuthStateChanged` відстежує стан входу.
2. Firestore зберігає документи з полями в колекціях. Основні методи: `setDoc`, `getDoc`, `updateDoc`, `deleteDoc`.
3. Правило `request.auth != null && request.auth.uid == uid` обмежує доступ до власного документа. Клієнтські перевірки можна обійти, тому потрібні серверні правила.

## Стан адаптації

Запуск із власним Firebase ще не перевірено. Вихідний приклад використовує React Navigation замість рекомендованого Expo Router; видалення документа Firestore та нативне підтвердження видалення потребують доопрацювання.
