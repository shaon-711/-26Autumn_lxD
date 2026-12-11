function checkAnswer() {
    var answer = document.getElementById("answer").value;
    answer = answer.trim();
    var result = document.getElementById("result");

    if (answer === "影子" || answer === "阴影") {
        result.innerText = "侦探成功破案！光影公式解锁：太阳 + 物体 + 光线 = 你的专属影子。";
    } else {
        result.innerText = "线索不足：想想它什么时候会变长、什么时候会消失？再试一次。";
    }

    return false;
}
