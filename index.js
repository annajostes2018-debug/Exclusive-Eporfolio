// template_duhfo48
// service_czk8t3l
// M8ip9_26ri57RHnDt

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--success");
  loading.classList += " modal__overlay--visible";
  emailjs
    .sendForm(
      "service_czk8t3l",
      "template_duhfo48",
      event.target,
      "M8ip9_26ri57RHnDt"
    )
    .then(() => {
      loading.classList.remove("modal__overlay--visible");
      success.classList += " modal__overlay--visible";
    })
    .catch(() => {
      loading.classList.remove("modal__overlay--visible");
      alert(
        "The email service is temporarily unavailable. Please contact me directly on grunanna83@gmail.com"
      );
    });
}

function toggleModal() {
    // toggle modal
}
