let all = document.querySelector(".all");
let tl = document.querySelector(".tl");
let tr = document.querySelector(".tr");
let br = document.querySelector(".br");
let bl = document.querySelector(".bl");
let bc = document.querySelector(".bc");
let block = document.querySelector(".block");
let style = {
  all: 0,
  tl: 0,
  tr: 0,
  br: 0,
  bl: 0,
  bc: 0,
};
function renderFunc() {
  block.innerHTML = `
    border-radius: ${style.all}px; <br/>
    border-top-left-radius: ${style.tl}px; <br/>
    border-top-right-radius: ${style.tr}px; <br/>
    border-bottom-left-radius: ${style.br}px; <br/>
    border-bottom-right-radius: ${style.bl}px; <br/>
    background-color: ${style.bc}`;
}
all.addEventListener("input", () => {
  console.log((style.all = all.value));

  block.style.borderRadius = `${style.all}px`;
  renderFunc();
});
tl.addEventListener("input", () => {
  style.tl = tl.value;
  block.style.borderTopLeftRadius = `${style.tl}px`;
  renderFunc();
});
tr.addEventListener("input", () => {
  style.tr = tr.value;
  block.style.borderTopRightRadius = `${style.tr}px`;
  renderFunc();
});
bl.addEventListener("input", () => {
  style.bl = bl.value;
  block.style.borderBottomLeftRadius = `${style.bl}px`;
  renderFunc();
});
br.addEventListener("input", () => {
  style.br = br.value;
  block.style.borderBottomRightRadius = `${style.br}px`;
  renderFunc();
});
bc.addEventListener("input", () => {
  styles.bc = bc.value; // Get the hex code from the picker
  block.style.backgroundColor = styles.bc;
  renderFunc();
});
