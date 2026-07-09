class Search {
    constructor(data) {
        this.data = data;
    }

    equal(text, keyword) {
        return text.toLowerCase().indexOf(keyword.toLowerCase()) == -1;
    }

    byTitle(keyword) {
        for(let i = 0; i < this.data.length; i++) {
            let book = this.data[i];
            let title = book.querySelector(".title").innerText;

            if(this.equal(title,keyword))
                }
        }
    }
}
let keyword = document.querySelector("input");
keyword.addEventListener("keyup", searching);

function searching() {
    let books = document.querySelectorAll(".book");
    let keyword = document.querySelector("input").value;

    for(let i = 0; i < books.length; i++) {
        let title = books[i].querySelector(".title").innerText;

        if(title.toLowerCase().includes(keyword.toLowerCase())) {
            books[i].style.display = "block";
        } else {
            books[i].style.display = "none";
        }
    }
}