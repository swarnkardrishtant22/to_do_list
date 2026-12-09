
const input = document.querySelector("#todo-input");
const addbtn = document.querySelector("#add-btn");
const bxli = document.querySelector(".bxli");

addbtn.addEventListener("click", () => {

    if (input.value.trim() === "") return;

    const item = document.createElement("div");
    item.className = "item";

    const heading = document.createElement("h3");
    heading.textContent = input.value;

    const deletebtn = document.createElement("button");
    deletebtn.textContent = "Delete";

    deletebtn.addEventListener("click", () => {
        item.remove();
    });

    const editbtn = document.createElement("button");
    editbtn.textContent = "Edit";

    editbtn.addEventListener("click", () => {

        const newval = prompt(
            "Edit your task:",
            heading.textContent
        );

        if (newval !== null && newval.trim() !== "") {
            heading.textContent = newval.trim();
        }

    });

    const btns = document.createElement("div");
    btns.className = "btns";

    item.append(heading, btns);
    btns.append(deletebtn, editbtn);

    bxli.append(item);

    input.value = "";

});
