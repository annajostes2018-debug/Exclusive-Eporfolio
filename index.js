// template_duhfo48
// service_czk8t3l
// M8ip9_26ri57RHnDt

function contact(event) {
    event.preventDefault();
   // emailjs
   // .sendForm (
      //  'service_czk8t3l',
       // 'template_duhfo48',
       // event.target,
       // 'user_M8ip9_26ri57RHnDt'
//).then(() => {

const loading = document.querySelector('.modal__overlay--loading');
const success = document.querySelector('.modal__overlay--success');
loading.classList += " modal__overlay--visible"
    setTimeout(() => {
        loading.classList.remove("modal__overlay--visible");
        success.classList += " modal__overlay--visible"
        console.log('it worked')
    }, 1000);
}
