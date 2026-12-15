
function calculateAverage() {

    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;

    let grade1 = Number(document.getElementById("grade1").value);
    let grade2 = Number(document.getElementById("grade2").value);
    let grade3 = Number(document.getElementById("grade3").value);

    if (
        firstName.trim() === "" ||
        lastName.trim() === "" ||
        document.getElementById("grade1").value === "" ||
        document.getElementById("grade2").value === "" ||
        document.getElementById("grade3").value === ""
    ) {
        alert("لطفاً تمام اطلاعات را وارد کنید");
        return;
    }

    let grades = [grade1, grade2, grade3];

    if (grades.some(g => !Number.isFinite(g) || g < 0 || g > 20)) {
        alert("نمرات باید بین صفر تا بیست باشند");
        return;
    }

    let average = (grade1 + grade2 + grade3) / 3;

    let status;

    if (average >= 10) {
        status = "قبول شدی 🎉";
    } else {
        status = "مردود شدی 😔";
    }

    let result = document.getElementById("result");

    result.style.display = "block";

    result.innerHTML = `
        <h2>کارنامه دانش آموز</h2>
        <p>نام: ${firstName} ${lastName}</p>
        <p>نمرات: ${grades.join(" - ")}</p>
        <p>معدل: ${average.toFixed(2)}</p>
        <h3>${status}</h3>
    `;
}
