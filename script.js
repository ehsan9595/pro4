const status = document.getElementById("status");

const updateBtn = document.getElementById("updateBtn");

const message = document.getElementById("message");


async function updateLoad() {

    let response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1",
        {
            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                status: status.value
            })
        }
    );

    let data = await response.json();

    console.log(data);

    if (response.ok) {

        message.textContent = "وضعیت بار با موفقیت تغییر کرد";

    } else {

        message.textContent = "خطا در بروزرسانی";

    }

}

updateBtn.addEventListener("click", updateLoad);