// ================= BOOK FLIP =================
document.querySelectorAll(".book").forEach((book) => {
    let isClicked = false;

    function bookInteraction(event) {
        if (event.type === "keydown" && event.key !== "Enter") {
            return;
        }

        const cover = book.querySelector(".cover");

        if (!isClicked) {
            event.currentTarget.querySelector(".cover").style.transform = "rotateY(-135deg)";
            event.currentTarget.style.boxShadow = "10px 0 20px rgba(0, 0, 0, 0.4), inset 10px 0 30px rgba(0, 0, 0, 0.4)";
            isClicked = true;
        } else {
            event.currentTarget.querySelector(".cover").style.transform = "rotateY(0)";
            event.currentTarget.style.boxShadow = "10px 0 20px rgba(0, 0, 0, 0.4), inset 300px 0 30px rgba(0, 0, 0, 0.4)";
            isClicked = false;
        }        
    };

    book.addEventListener("click", bookInteraction);
    book.addEventListener("keydown", bookInteraction);
});

// ================= TAB FILTERS =================
const tabs = document.querySelectorAll("li");
const items = document.querySelectorAll("article");

tabs.forEach((tab) => {
    function tabFilter(event) {
        if (event.type === "keydown" && event.key !== "Enter") {
            return;
        }

        tabs.forEach((t) => t.classList.remove("active"));
        
        tab.classList.add("active");
        
        // show or hide items based on chosen tab
        const filter = tab.getAttribute('data-filter');

        items.forEach((item) => {
            const itemStatus = item.getAttribute('data-status');

            if (itemStatus === filter || filter === "all") {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden")
            }
        })
    };
    
    tab.addEventListener("click", tabFilter);
    tab.addEventListener("keydown", tabFilter);

/*     tab.addEventListener("click", () => {

        // change tab class
        tabs.forEach((t) => t.classList.remove("active"));
        
        tab.classList.add("active");
        
        // show or hide items based on chosen tab
        const filter = tab.getAttribute("data-filter");

        items.forEach((item) => {
            const itemStatus = item.getAttribute("data-status");

            if (itemStatus === filter || filter === "all") {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden")
            }
        })
    }) */
})