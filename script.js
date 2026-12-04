// spawn header and footer to all pages
const header = document.querySelector("header"),
footer = document.querySelector("footer")

try {
	header.innerHTML = `
	<nav>
		<ul>
			<li class="logo" style="float:left"><a href="/">
			<img src="/res/img/placeholder-logo.png" alt="sz5ylv1a" height="40" type="img/png">
			</a></li>
			<li class="drop">
			<button onclick="_dropDown()" class="btn dropbtn">&#9776;</button>
				<div id="droppp" class="dropmenu">
					<a href="/">Home</a>
					<a href="/about.html">About Me</a>
					<a href="/projects.html">Projects</a>
					<a class="droplastoption" href="/links.html">Links</a>
				</div>
			</li>
			<!-- <li class="darkbtn"><button onclick="darkMode()" class="btn darktoggle"><i class="fa-solid fa-moon"></i></button></li> -->
			<li class="desknav"><a href="/links.html" style="margin-right:0%">Links</a></li>
			<li class="desknav"><a href="/projects.html">Projects</a></li>
			<li class="desknav"><a href="/about.html">About Me</a></li>
			<li class="desknav"><a href="/">Home</a></li>
		</ul>
	</nav>`;
	footer.innerHTML = `<div class="currentver"><a href="/changelog.html">v0.2.4</a> &bull; Last updated: <time datetime="2026-12-04">2026/12/04</time> &bull; <a href="https://github.com/sz5ylv1a/sz5ylv1a.github.io" target="_blank">Source Code</a></div>
	<div class="fakecrdate">sz5ylv1a &copy; 2017-2026</div>`;
} catch (e) {
	console.error(e);
}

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