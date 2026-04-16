let count = 0;

const update_counter = () => {
    document.getElementById("counter").innerHTML = count;
}

const plus = () => {
    count++;
    update_counter();
}

const minus = () => {
    count--;
    update_counter();
}

const reset = () => {
    count = 0;
    update_counter();
    localStorage.removeItem(`countList`);
    document.getElementById(`save`).innerHTML = ``;

}

const save = () => {
    let savedList = JSON.parse(localStorage.getItem(`countList`)) || [];
    savedList.push(count);
    localStorage.setItem(`countList`, JSON.stringify(savedList));
    localStorage.setItem(`lastSaved`, count);  // alag key mein bhi save karo
    displaySaved();
}

const displaySaved = () => {
    let savedList = JSON.parse(localStorage.getItem(`countList`)) || [];
    document.getElementById(`save`).innerHTML = savedList
        .map(num => `<p>Saved: ${num}</p>`)
        .join(``);
}

const reload = () => {
    let saved = localStorage.getItem(`lastSaved`);
    if (saved !== null) {
        count = Number(saved);
        update_counter();
    }
}
window.onload = () => {
    update_counter();
    displaySaved();
}