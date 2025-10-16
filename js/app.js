const CURRENT_WEEK_MENU = 'weekly-menu';

const weekDays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
const types = ['main', 'side', 'salads', 'soup'];

function fillDiv(mainHtmlElem, dishes) {
  for (let i = 0; i < dishes.length; i++) {
    const dish = dishes[i];
    const div = document.createElement('div');
    div.className = "block-main__item item-main";
    const divHolder = document.createElement('div');
    divHolder.className = "item-holder";
    const divName = document.createElement('div');
    const divDesc = document.createElement('div');
    const divPrice = document.createElement('div');
    divDesc.className = "item-main__description";
    if (dish.veggie) {
      divName.className = "item-main__name veggie";
    } else {
      if (dish.healthy) {
        divName.className = "item-main__name healthy";
      } else {
        divName.className = "item-main__name";
      }
    }
    divPrice.className = "item-main__price";
    divName.innerHTML = dish.name;
    divDesc.innerHTML = dish.description;
    if (dish.price) {
      divPrice.innerHTML = dish.price + '€';
    }
    div.appendChild(divHolder);
    // div.appendChild(divPrice);
    divHolder.appendChild(divName);
    divHolder.appendChild(divDesc);
    mainHtmlElem.appendChild(div)
  }
}

const xmlHttp = new XMLHttpRequest();
xmlHttp.onreadystatechange = function () {
  if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
    const data = JSON.parse(xmlHttp.responseText);
    document.getElementById("date").innerText = data.date;
    const dishes = data.dishes;
    for (const weekDay of weekDays) {
      for (const type of types) {
        const dayTypeDishes = dishes.filter(dish => dish.weekday.toLowerCase() === weekDay && dish.type.toLowerCase() === type);
        const element = document.getElementById(weekDay + "-" + type);
        fillDiv(element, dayTypeDishes);
      }
    }
  }
}
xmlHttp.open("GET", CURRENT_WEEK_MENU);
xmlHttp.setRequestHeader("Content-Type", "text/plain");
xmlHttp.send();
