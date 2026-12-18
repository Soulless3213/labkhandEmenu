 function showtab(index) {
            const buttons = document.querySelectorAll(".tab-button");

            const contents = document.querySelectorAll(".tab-content");

            buttons.forEach(button => {
            button.classList.remove("active");
            });

            contents.forEach(content => {
            content.classList.remove("active");
            });
            

            buttons[index].classList.add("active");

            contents[index].classList.add("active");
        }