let img = document.getElementById("img");

let images = [
    "https://cdn.pixabay.com/photo/2023/04/19/09/34/flower-7937334_1280.jpg",
    "https://images.pexels.com/photos/87840/daisy-pollen-flower-nature-87840.jpeg?cs=srgb&dl=plant-flower-macro-87840.jpg&fm=jpg",
    "https://images.pexels.com/photos/355663/pexels-photo-355663.jpeg?cs=srgb&dl=nature-field-flowers-355663.jpg&fm=jpg",
    "https://images.pexels.com/photos/31750780/pexels-photo-31750780.jpeg?cs=srgb&dl=pexels-optical-chemist-340351297-31750780.jpg&fm=jpg",
    "https://webneel.com/wallpaper/sites/default/files/images/01-2018/5-beautiful-hd-flower-wallpaper.jpg"
];

let i = 0;

setInterval(() => {

    img.src = images[i];

    i++;

    if (i == images.length) {
        i = 0;
    }

}, 1000);