const COOKIE_NAME = "ft_todo_list";
const ftList = document.getElementById("ft_list");
const newBtn = document.getElementById("new-btn");

function saveTodos() {
	const items = Array.from(ftList.children).map((item) => item.textContent);
	const encoded = encodeURIComponent(JSON.stringify(items));
	document.cookie = `${COOKIE_NAME}=${encoded}; max-age=31536000; path=/`;
}

function getTodosFromCookie() {
	const cookies = document.cookie.split("; ");
	for (const cookie of cookies) {
		const eqIndex = cookie.indexOf("=");
		if (eqIndex === -1) continue;
		const name = cookie.slice(0, eqIndex);
		if (name === COOKIE_NAME) {
			try {
				const parsed = JSON.parse(decodeURIComponent(cookie.slice(eqIndex + 1)));
				return Array.isArray(parsed) ? parsed : [];
			} catch {
				return [];
			}
		}
	}
	return [];
}

function createTodoElement(text) {
	const div = document.createElement("div");
	div.textContent = text;
	div.addEventListener("click", () => {
		if (confirm(`Remove "${text}"?`)) {
			div.remove();
			saveTodos();
		}
	});
	return div;
}

function loadTodos() {
	const items = getTodosFromCookie();
	for (const text of items) {
		ftList.appendChild(createTodoElement(text));
	}
}

newBtn.addEventListener("click", () => {
	const input = prompt("Enter a new TO DO:");
	if (input !== null && input.trim() !== "") {
		const todo = createTodoElement(input.trim());
		ftList.insertBefore(todo, ftList.firstChild);
		saveTodos();
	}
});

loadTodos();
