let count = 0;

// List of Shayaris
const shayaris = [
    "Tumhari yaad aati hai toh phool khilte hain... 🌹",
    "Ek hi dil hai, kitni baar jeetoge? ❤️",
    "Tum mil gaye toh har dua qubool ho gayi. ✨",
    "Meri har khushi ka raasta tumse hokar guzarta hai. 💖",
    "Bas tum saath rehna, baaki duniya ki parwah nahi. 🌸",
    "Tumhari muskurahat hi meri sabse badi umeed hai. 😊",
    "Dil ki har dhadkan mein tera hi naam hai. 💓",
    "Zindagi sundar hai, kyunki tum saath ho. 🌷"
];

function startGarden() {
    const name = document.getElementById('userName').value;
    if (name.trim() === "") {
        alert("Pehle apna pyara sa naam toh likho! ❤️");
        return;
    }
    document.getElementById('display-name').innerText = name;
    document.getElementById('letter-name').innerText = name;
    document.getElementById('name-screen').style.display = 'none';
    document.getElementById('garden-container').style.display = 'block';
}

const container = document.getElementById('garden-container');
const elements = ['🌹', '❤️', '💖', '🌸', '✨', '🌷'];

container.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    count++;

    // 1. Create Flower/Heart
    const flower = document.createElement('div');
    flower.className = 'static-rose';
    flower.innerText = elements[Math.floor(Math.random() * elements.length)];
    flower.style.left = e.clientX + 'px';
    flower.style.top = e.clientY + 'px';
    container.appendChild(flower);

    // 2. Create Floating Shayari
    const shayariText = document.createElement('div');
    shayariText.className = 'floating-shayari';
    shayariText.innerText = shayaris[Math.floor(Math.random() * shayaris.length)];
    shayariText.style.left = e.clientX + 'px';
    shayariText.style.top = (e.clientY - 40) + 'px'; // Thoda upar dikhegi
    container.appendChild(shayariText);

    // Shayari ko 2 seconds baad hata do
    setTimeout(() => {
        shayariText.remove();
    }, 2000);

    // Show Final Letter at 15 clicks
    if (count === 15) {
        setTimeout(() => {
            document.getElementById('letter-modal').style.display = 'block';
        }, 1000);
    }
});

function closeModal() {
    document.getElementById('letter-modal').style.display = 'none';
}