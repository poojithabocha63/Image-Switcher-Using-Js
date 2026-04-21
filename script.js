let isShow = true;

const change = () => {
  let myImage = document.getElementById("myImage");

  if (isShow) {
    myImage.src = "nobita.jpg";
  } else {
    myImage.src = "Shizuka.jpg";
  }

  isShow = !isShow;
};
