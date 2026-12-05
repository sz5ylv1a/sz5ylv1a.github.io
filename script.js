// spawn header and footer to all pages
const header = document.querySelector("header"),
footer = document.querySelector("footer")

async function fetchAndSpawn(file, output, cookie) {
	try {
		const response = await fetch(file,{method:'GET'}).then((r) => { return [r.ok, r.status, r.text()]; });
		if (response[0]) {
			// console.log("Fetched", file);
			response[2].then(v => {
				output.innerHTML = v;
				localStorage.setItem(cookie, `${v}`.replaceAll("\n","").replaceAll("\t",""));
				// console.debug(`This is in the cookie "${cookie}":\n`, localStorage.getItem(cookie));
			}).catch(e => {
				throw new Error(e);
			});
		} else { throw new Error(`HTTP Error! (${response[1]})`);}
	} catch (e) {
		console.error(e);
	}
}
async function spawnElement(f, t, c) {
	try {
		const ls = localStorage.getItem(c);
		if (ls !== null) {
			t.innerHTML = ls;
			fetchAndSpawn(f, t, c);
		} else {
			fetchAndSpawn(f, t, c);
		}
	} catch (e) {
		console.error(e);
	}
}
spawnElement("./res/cmp/header.html", header, "page_header");
spawnElement("./res/cmp/footer.html", footer, "page_footer");


// mobile dropdown menu
function _dropDown() {
	document.getElementById("droppp").classList.toggle("show");
}
window.onclick = (event) => {
	if (!event.target.matches('.dropbtn')) {
		const dropdowns = document.getElementsByClassName("dropmenu");
		let i;
		for (i = 0; i < dropdowns.length; i++) {
			const openDropdown = dropdowns[i];
			if (openDropdown.classList.contains('show')) {
				openDropdown.classList.remove('show');
			}
		}
	}
}