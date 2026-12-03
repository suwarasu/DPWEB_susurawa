const colorBtn = document.getElementById("color-btn");

function getRandomColor() {
	const r = Math.floor(Math.random() * 256);
	const g = Math.floor(Math.random() * 256);
	const b = Math.floor(Math.random() * 256);
	return `rgb(${r}, ${g}, ${b})`;
}

colorBtn.addEventListener("click", () => {
	document.body.style.backgroundColor = getRandomColor();
});
