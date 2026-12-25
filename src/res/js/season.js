function matchRegExp(txt,ptrn) {
	const pattern = new RegExp(`^${ptrn.replace(/\?/g, ".").replace(/\*/g, ".*")}$`);
	return pattern.test(txt);
}

try {
	const date = new Date(), link = document.createElement('link');
	link.rel = "stylesheet";
	// xmas theme - trigger between December 1st and January 7th
	if (date.getMonth() === 11 || (date.getMonth() === 0 && date.getDate() < 8)) {
		if (matchRegExp(window.location.href,".*error.*")) {
			link.href = "/res/css/error-xmas.css";}
		else {link.href = "/res/css/xmas.css";}
		document.getElementsByTagName('HEAD')[0].appendChild(link);
	}
} catch (e) {console.error(e);}