
function calculateAverage() {

    // دریافت نام دانش آموز
    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;

    // دریافت نمرات
    let grade1 = document.getElementById("grade1").value;
    let grade2 = document.getElementById("grade2").value;
    let grade3 = document.getElementById("grade3").value;

    // بررسی خالی نبودن اطلاعات
    if (
        firstName.trim() === "" ||
        lastName.trim() === "" ||
        grade1 === "" ||
        grade2 === "" ||
        grade3 === ""
    ) {
        alert("لطفاً تمام اطلاعات را وارد کنید.");
        return;
    }

    // نمایش نوع داده قبل از تبدیل
    let beforeType = typeof grade1;

    // تبدیل نمرات به عدد
    grade1 = Number(grade1);
    grade2 = Number(grade2);
    grade3 = Number(grade3);

    // بررسی محدوده نمرات
    let grades = [grade1, grade2, grade3];

    if (grades.some(g => !Number.isFinite(g) || g < 0 || g > 20)) {
        alert("نمرات باید بین صفر تا بیست باشند.");
        return;
    }

    // محاسبه معدل
    let average = (grade1 + grade2 + grade3) / 3;

    // بررسی قبولی
    let status = average >= 10 ? "قبول شدی 🎉" : "مردود شدی";

    // نمایش نتیجه
    let result = document.getElementById("result");

    result.style.display = "block";

    result.innerHTML = `
        <h2>نتیجه کارنامه</h2>

        نام: ${firstName} ${lastName}

        <br>

        نمرات: ${grades.join(" - ")}

        <br>

        معدل: ${average.toFixed(2)}

        <br>

        وضعیت: ${status}

        <hr>

        نوع داده قبل از تبدیل: ${beforeType}

        <br>

        نوع داده بعد از تبدیل: ${typeof grade1}
    `;
}
