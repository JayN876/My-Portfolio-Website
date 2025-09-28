// Toggle navigation menu for mobile
const menuIcon = document.getElementById('menu');
const navLinks = document.querySelector('nav ul.links');

menuIcon.addEventListener('click', () => {
	navLinks.classList.toggle('active');
});

// Close menu when a nav link is clicked (mobile)
document.querySelectorAll('nav ul.links a').forEach(link => {
	link.addEventListener('click', () => {
		navLinks.classList.remove('active');
	});
});
