/*
    Напишите ф-цию, которая должна проверить правильность ввода адреса эл. почты, неиспользуя регулярные выражения. Почта верна при условии:

    a. весь адрес не должен содержать русские буквы и спецсимволы, кроме одной «собачки», знака подчеркивания, дефиса и точки, причем они не могут быть первыми и последними в адресе, и идти подряд, например: «..», «@.», «.@» или «@@», «_@», «@-», «--» и т.п.

    b. имя эл. почты (до знака @) должно быть длиной более 2 символов, причем имя может содержать только буквы, цифры, нижнее подчеркивание и точку;

    c. после последней точки и после @, домен верхнего уровня (ru, by, com и т.п.) не может быть длиной менее 2 и более 11 символов.
    без регулярок ! 
*/

let mail = prompt("Введите почту:").toLowerCase();

function checkEmail(email) {
   
    let symbolCheck = ".-_@qwertyuiopasdfghjklzxcvbnm1234567890";
    let symbol = '.-_@';
    let flagDog = false;
    let indexDog;
    let flagPeriod = false;
    let indexPeriod;
   
    //Задание а.------------

    //Проверка на первый символ и последний
  
    if (symbol.indexOf(email[0]) >= 0 || symbol.indexOf(email[email.length - 1]) >= 0) return false;  

    for (let i = 0; i < email.length; i++) {

        //Проверка на повторение спецсимволов

        if (symbol.indexOf(email[i]) >= 0 && symbol.indexOf(email[i + 1]) >= 0) return false;

         //Проверка на буквы и символы

        if (email[i] == ' ') return false;

        for (let j = 0; j < symbolCheck.length; j++) {

            if (email[i] != symbolCheck[j] && j == symbolCheck.length - 1) {
                return false;
            } else if (email[i] == symbolCheck[j]) {
                break;
            }
        }

        if (email[i] == '@' && flagDog) return false;

        if (email[i] == '@' && !flagDog) {
            flagDog = true;
            indexDog = i;
        }

        //Задание b.------------

        if (email[i] == '@' && i <= 2) return false;

        if (!indexDog && email[i] == '-') return false;

        //----------------------

        //Задание c.------------

        if (flagDog && email[i] == '.') {
            flagPeriod = true;
            indexPeriod = i;
        }

        if (flagPeriod && (email.length - indexPeriod - 1) < 2) return false;        

    } 

    if (!flagDog || !flagPeriod) return false;

    return true;

}

console.log(checkEmail(mail));
