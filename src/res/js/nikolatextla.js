const
n = document.getElementById("nikola"),
b = document.getElementById("cpy-btn");

async function copyNikola() {
	try {
		navigator.clipboard.writeText(n.innerHTML);
		b.innerHTML = "Copied!";
		setTimeout(() => {b.innerHTML = "Copy text";}, 1000);
	} catch (e) {console.error(e);}
}

b.disabled = false;