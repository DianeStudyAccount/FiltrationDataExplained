const filterByType = (type, ...values) =>
    values.filter((value) => typeof value === type), //создаем функцию, проверяющую тип данных и введенное значение (rest здесь для создания массива чтобы его отфильтровать и сравнить принимаемое значение с типом переменной)
  hideAllResponseBlocks = () => {
    const responseBlocksArray = Array.from(
      document.querySelectorAll("div.dialog__response-block"),
    ); //создаем массив из всех дивов(которые в нодлисте)
    responseBlocksArray.forEach((block) => (block.style.display = "none")); //проходимся по каждому блоку внутри и скрываем его со страницы
  },
  showResponseBlock = (blockSelector, msgText, spanSelector) => {
    hideAllResponseBlocks(); //скрываем блоки
    document.querySelector(blockSelector).style.display = "block"; //отображаем один выбранный блок
    if (spanSelector) {
      //если это спан
      document.querySelector(spanSelector).textContent = msgText; //то отображаем содержимое msgText
    }
  },
  showError = (msgText) =>
    showResponseBlock(".dialog__response-block_error", msgText, "#error"), //функция отображает сообщение об ошибке в спан с идентификатором error
  showResults = (msgText) =>
    showResponseBlock(".dialog__response-block_ok", msgText, "#ok"), //при успехе показывает сообщение "Вот что получилось:"
  showNoResults = () => showResponseBlock(".dialog__response-block_no-results"), //если пусто - "Пока что нечего показать."
  tryFilterByType = (type, values) => {
    //фильтрация по типу и значению (введенному пользователем)
    try {
      const valuesArray = eval(`filterByType('${type}', ${values})`).join(", "); //eval превращает сроку в вызов функции, отфильтрованный массив возвращается, с помощью join превращается снова в строку для вывода
      const alertMsg = valuesArray.length
        ? `Данные с типом ${type}: ${valuesArray}` //если совпадает с длинной массива - выводит данные соответствующие выбранному типу
        : `Отсутствуют данные типа ${type}`; //если не найдено совпадений
      showResults(alertMsg); //запуск функции showResults
    } catch (e) {
      //обработка ошибок
      showError(`Ошибка: ${e}`);
    }
  };

const filterButton = document.querySelector("#filter-btn"); //ищем кнопку Фильтровать

filterButton.addEventListener("click", (e) => {
  //навешиваем на нее обработчик событий по клику
  const typeInput = document.querySelector("#type"); //находим select с идентификатором type где юзер выбирает тип данных для фильтрации
  const dataInput = document.querySelector("#data"); // input с идентификатором data куда юзер вводит значение

  if (dataInput.value === "") {
    //если не заполнено
    dataInput.setCustomValidity("Поле не должно быть пустым!"); //предупреждаем (встроенное предупрежждение браузера)
    showNoResults(); //еще раз запуск функции
  } else {
    //если не пусто
    dataInput.setCustomValidity(""); //сбрасываем предупреждение
    e.preventDefault(); //отменяем стандартное поведение
    tryFilterByType(typeInput.value.trim(), dataInput.value.trim()); //убираем возможные пробелы при вводе
  }
});
