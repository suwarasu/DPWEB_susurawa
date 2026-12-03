$(function () {
	const COOKIE_NAME = "ft_todo_list";
	const $ftList = $("#ft_list");

	function saveTodos() {
		const items = $ftList.children("div").map(function () {
			return $(this).text();
		}).get();
		const encoded = encodeURIComponent(JSON.stringify(items));
		document.cookie = `${COOKIE_NAME}=${encoded}; max-age=31536000; path=/`;
	}

	function getTodosFromCookie() {
		const cookies = document.cookie.split("; ");
		for (const cookie of cookies) {
			const eqIndex = cookie.indexOf("=");
			if (eqIndex === -1) continue;
			if (cookie.slice(0, eqIndex) === COOKIE_NAME) {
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
		return $("<div></div>")
			.text(text)
			.on("click", function () {
				if (confirm(`Remove "${text}"?`)) {
					$(this).remove();
					saveTodos();
				}
			});
	}

	$.each(getTodosFromCookie(), function (_, text) {
		$ftList.append(createTodoElement(text));
	});

	$("#new-btn").on("click", function () {
		const input = prompt("Enter a new TO DO:");
		if (input !== null && input.trim() !== "") {
			$ftList.prepend(createTodoElement(input.trim()));
			saveTodos();
		}
	});
});
