// =====================================================
// Класс для работы с XMLHttpRequest
// =====================================================
class XHRHandler {
    constructor() {
        this.resultElement = document.getElementById('result');
    }

    // Основная функция отправки данных через XMLHttpRequest
    sendData(url, data) {
        console.log('Начинаем отправку данных через XMLHttpRequest');

        // Создаем новый промис для асинхронной работы
        return new Promise((resolve, reject) => {
            // Создаем объект XMLHttpRequest
            const xhr = new XMLHttpRequest();

            // Настраиваем запрос (метод POST, асинхронный режим)
            xhr.open('POST', url, true);

            // Устанавливаем заголовок для JSON данных
            xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');

            // Обработчик успешного выполнения запроса
            xhr.onload = () => {
                console.log('Запрос выполнен, статус:', xhr.status);

                // Проверяем успешность запроса (статус 200-299)
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        // Парсим JSON ответ от сервера
                        const response = JSON.parse(xhr.responseText);
                        console.log('Успешный ответ:', response);

                        // Показываем результат на странице
                        this.showResult(response);

                        // Завершаем промис успешно
                        resolve(response);
                    } catch (error) {
                        // Ошибка парсинга JSON
                        console.error('Ошибка при разборе JSON:', error);
                        this.showError('Сервер вернул невалидный JSON');
                        reject(error);
                    }
                } else {
                    // Обработка HTTP ошибок (404, 500 и т.д.)
                    const error = new Error(`HTTP ошибка ${xhr.status}`);
                    console.error('Ошибка HTTP:', xhr.status, xhr.statusText);
                    this.showError(`Ошибка сервера: ${xhr.status} ${xhr.statusText}`);
                    reject(error);
                }
            };

            // Обработчик ошибок сети (сервер недоступен и т.п.)
            xhr.onerror = () => {
                console.error('Сетевая ошибка при выполнении запроса');
                this.showError('Не удалось подключиться к серверу');
                reject(new Error('Network error'));
            };

            // Обработчик таймаута (слишком долгий ответ)
            xhr.ontimeout = () => {
                console.error('Таймаут запроса');
                this.showError('Сервер не отвечает слишком долго');
                reject(new Error('Request timeout'));
            };

            // Устанавливаем таймаут 10 секунд
            xhr.timeout = 10000;

            // Преобразуем данные в JSON и отправляем
            const jsonData = JSON.stringify(data);
            console.log('Отправляемые данные:', jsonData);

            // Отправляем запрос
            xhr.send(jsonData);

            console.log('Запрос отправлен, ожидаем ответ...');
        });
    }

    // Функция для отображения успешного результата
    showResult(data) {
        this.resultElement.textContent = '✅ Данные успешно отправлены через XMLHttpRequest!\n\n' +
            'Сервер ответил:\n' +
            JSON.stringify(data, null, 2);
        this.resultElement.className = 'success';
    }

    // Функция для отображения ошибки
    showError(message) {
        this.resultElement.textContent = '❌ Ошибка: ' + message;
        this.resultElement.className = 'error';
    }
}

// =====================================================
// Главная логика выполнения усложненного задания
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Страница загружена, начинаем выполнение усложненного задания...');

    // Создаем экземпляр обработчика
    const xhrHandler = new XHRHandler();

    // Данные для отправки
    const dataToSend = {
        title: 'Данные через XMLHttpRequest',
        body: 'Это тестовые данные, отправленные через XMLHttpRequest',
        userId: 1,
        timestamp: new Date().toISOString(),
        method: 'XMLHttpRequest'
    };

    // Выполняем отправку данных
    console.log('=== Отправка данных через XMLHttpRequest ===');
    xhrHandler.sendData('https://jsonplaceholder.typicode.com/posts', dataToSend)
        .then(result => {
            console.log('✅ Задание выполнено! Ответ сервера:', result);
        })
        .catch(error => {
            console.error('❌ Задание не выполнено из-за ошибки:', error);
        });
});