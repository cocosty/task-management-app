function setCookie(name, value, days) {
    const date = new Date();

    date.setTime(
        date.getTime() + (days * 24 * 60 * 60 * 1000)
    );

    document.cookie =
        name + "=" + encodeURIComponent(value) +
        ";expires=" + date.toUTCString() +
        ";path=/";
}


function getCookie(name) {
    const cookies = document.cookie.split(";");

    for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();

        if (cookie.indexOf(name + "=") === 0) {
            return decodeURIComponent(
                cookie.substring(name.length + 1)
            );
        }
    }

    return "";
}


const usernameInput = document.getElementById("username");
const startButton = document.getElementById("startButton");

if (usernameInput && startButton) {
    startButton.addEventListener("click", function () {
        const username = usernameInput.value.trim();
        const errorMessage =
            document.getElementById("errorMessage");

        if (username === "") {
            errorMessage.textContent =
                "名前を入力してください。";
            return;
        }

        setCookie("username", username, 30);

        window.location.href = "main.html";
    });
}


const itemList = document.getElementById("itemList");
const addButton = document.getElementById("addButton");

if (itemList) {
    addButton.addEventListener("click", function () {
    const itemInput = document.getElementById("itemInput");
    const errorMessage =
        document.getElementById("errorMessage");

    const itemText = itemInput.value.trim();

    if (itemText === "") {
        errorMessage.textContent =
            "準備項目を入力してください。";
        return;
    }

    errorMessage.textContent = "";

    const item = document.createElement("div");

    const text = document.createElement("span");
    text.textContent = itemText;

    const completeButton = document.createElement("button");
    completeButton.textContent = "完了";

    completeButton.addEventListener("click", function () {
        item.remove();
    });

    item.appendChild(text);
    item.appendChild(document.createTextNode(" "));
    item.appendChild(completeButton);

    itemList.appendChild(item);

    itemInput.value = "";
});
    const username = getCookie("username");
    const initialItems = [
    "自己PRを確認する",
    "志望動機を確認する",
    "企業研究をする",
    "想定質問を確認する",
    "面接場所・URLを確認する"
];

initialItems.forEach(function (itemText) {
    const item = document.createElement("div");

    const text = document.createElement("span");
    text.textContent = itemText;

    const completeButton = document.createElement("button");
    completeButton.textContent = "完了";

    completeButton.addEventListener("click", function () {
        item.remove();
    });

    item.appendChild(text);
    item.appendChild(document.createTextNode(" "));
    item.appendChild(completeButton);

    itemList.appendChild(item);
});
    
    const welcomeMessage =
        document.getElementById("welcomeMessage");

    if (username !== "") {
        welcomeMessage.textContent =
            username + "さん、お疲れさまです！";
    } else {
        welcomeMessage.textContent =
            "面接準備を始めましょう！";
    }
}