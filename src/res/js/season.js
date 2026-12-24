function matchRegExp(txt,ptrn) {
	const pattern = new RegExp(`^${ptrn.replace(/\?/g, ".").replace(/\*/g, ".*")}$`);
	return pattern.test(txt);
}

try {
	const date = new Date(), link = document.createElement('link');
	if (date.getMonth() === 11) {
		link.rel = "stylesheet";
		if (matchRegExp(window.location.href,".*error.*")) {
			link.href = "/res/css/error-xmas.css";}
		else {link.href = "/res/css/xmas.css";}
		document.getElementsByTagName('HEAD')[0].appendChild(link);
	}
} catch (e) {console.error(e);}