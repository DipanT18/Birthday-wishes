/* Royal Birthday Surprise - Vanilla JS */

const canvas = document.getElementById('fxCanvas');
const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
	width = canvas.width = window.innerWidth;
	height = canvas.height = window.innerHeight;
});

// Utility
const rand = (min, max) => Math.random() * (max - min) + min;
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

// Particle system for blast
const colors = ['#ffd1e1', '#ff8cc9', '#f1cd5b', '#7c5cff', '#46ffd2', '#ffffff'];
const smokeColors = ['rgba(255,217,102,.25)','rgba(124,92,255,.25)','rgba(255,110,160,.2)'];

class Particle {
	constructor(x, y, type='spark') {
		this.x = x; this.y = y;
		this.vx = rand(-6, 6);
		this.vy = rand(-10, -2);
		this.gravity = 0.18;
		this.life = rand(1.2, 2.6);
		this.age = 0;
		this.size = type === 'gem' ? rand(5, 10) : rand(2, 5);
		this.color = pick(colors);
		this.type = type;
		this.rotation = rand(0, Math.PI * 2);
		this.spin = rand(-0.1, 0.1);
		this.opacity = 1;
	}
	step(dt) {
		this.age += dt; if (this.age > this.life) { this.opacity = 0; return; }
		this.vy += this.gravity;
		this.x += this.vx;
		this.y += this.vy;
		this.rotation += this.spin;
		this.opacity = Math.max(0, 1 - this.age / this.life);
	}
	draw(ctx) {
		ctx.globalAlpha = this.opacity;
		if (this.type === 'flower') {
			// simple petal star
			ctx.save();
			ctx.translate(this.x, this.y);
			ctx.rotate(this.rotation);
			for (let i=0;i<6;i++){
				ctx.rotate(Math.PI/3);
				ctx.fillStyle = this.color;
				ctx.beginPath();
				ctx.ellipse(0, 6, this.size*0.6, this.size*0.9, 0, 0, Math.PI*2);
				ctx.fill();
			}
			ctx.restore();
		} else if (this.type === 'gem') {
			ctx.save();
			ctx.translate(this.x, this.y);
			ctx.rotate(this.rotation);
			ctx.fillStyle = this.color;
			ctx.beginPath();
			ctx.moveTo(0, -this.size);
			ctx.lineTo(this.size*0.9, 0);
			ctx.lineTo(0, this.size);
			ctx.lineTo(-this.size*0.9, 0);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
		} else if (this.type === 'smoke') {
			ctx.fillStyle = pick(smokeColors);
			ctx.beginPath();
			ctx.arc(this.x, this.y, this.size*1.6, 0, Math.PI*2);
			ctx.fill();
		} else {
			ctx.fillStyle = this.color;
			ctx.beginPath();
			ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
			ctx.fill();
		}
		ctx.globalAlpha = 1;
	}
}

let particles = [];
let lastTime = 0;
function loop(ts) {
	const dt = Math.min(0.033, (ts - lastTime) / 1000) || 0.016;
	lastTime = ts;
	ctx.clearRect(0,0,width,height);
	particles = particles.filter(p => p.opacity > 0);
	for (const p of particles){ p.step(dt); p.draw(ctx); }
	requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

function blastAt(x, y){
	const total = 220;
	for (let i=0;i<total;i++){
		const t = i % 5 === 0 ? 'flower' : (i % 7 === 0 ? 'gem' : (i % 3 === 0 ? 'smoke' : 'spark'));
		particles.push(new Particle(x + rand(-6,6), y + rand(-6,6), t));
	}
}

// DOM elements
const blaster = document.getElementById('blaster');
const poster = document.getElementById('poster-wrap');
const openLetterBtn = document.getElementById('open-letter');
const letterOverlay = document.getElementById('letter-overlay');
const tieLeft = document.getElementById('tie-left');
const tieRight = document.getElementById('tie-right');
const flap = document.getElementById('envelope-flap');
const paper = document.getElementById('buttery-paper');
const impressedBtn = document.getElementById('impressed');
const replyBtn = document.getElementById('reply');
const shareBtn = document.getElementById('share');
const shareIcons = document.getElementById('share-icons');

const nameSpan = document.getElementById('birthday-name');
const wisherNameSpan = document.getElementById('wisher-name');
const wisherAgeSpan = document.getElementById('wisher-age');
const wisherRelSpan = document.getElementById('wisher-relation');

const panel = document.getElementById('personalize-panel');
const fab = document.getElementById('personalize-toggle');
const panelClose = document.getElementById('panel-close');
const inputBirthdayName = document.getElementById('input-birthday-name');
const inputWisherName = document.getElementById('input-wisher-name');
const inputWisherAge = document.getElementById('input-wisher-age');
const inputWisherRelation = document.getElementById('input-wisher-relation');

// Blaster interaction
blaster.addEventListener('click', (e) => {
	const rect = blaster.getBoundingClientRect();
	blastAt(rect.left + rect.width/2, rect.top + rect.height/2);
	// hide blaster after small delay
	blaster.style.transition = 'opacity .5s ease, transform .5s ease, filter .5s ease';
	blaster.style.opacity = '0';
	blaster.style.transform = 'scale(0.9)';
	blaster.style.filter = 'blur(2px)';
	setTimeout(()=>{
		blaster.style.display = 'none';
		poster.classList.add('show');
		poster.setAttribute('aria-hidden', 'false');
	}, 800);
});

// Poster -> Letter
openLetterBtn.addEventListener('click', () => {
	poster.classList.remove('show');
	setTimeout(()=>{
		letterOverlay.classList.add('show');
		letterOverlay.setAttribute('aria-hidden', 'false');
		// subtle confetti upon reveal
		blastAt(width/2, height/2 + 40);
	}, 350);
});

// Ties drag to open
let opened = false;
function setupDrag(tie, dir){
	let startX = 0; let dragging = false;
	tie.addEventListener('mousedown', onDown);
	tie.addEventListener('touchstart', onDown, {passive:true});

	function onDown(ev){
		if (opened) return;
		dragging = true;
		startX = ('touches' in ev ? ev.touches[0].clientX : ev.clientX);
		document.addEventListener('mousemove', onMove);
		document.addEventListener('touchmove', onMove, {passive:false});
		document.addEventListener('mouseup', onUp);
		document.addEventListener('touchend', onUp);
	}
	function onMove(ev){
		if (!dragging) return;
		const x = ('touches' in ev ? ev.touches[0].clientX : ev.clientX);
		const delta = (x - startX) * (dir === 'left' ? -1 : 1);
		const clamped = Math.max(0, Math.min(180, delta));
		tie.style.transform = `translateX(${(dir==='left'?-1:1) * clamped}px)`;
		if (clamped > 140) { openEnvelope(); onUp(); }
		if ('preventDefault' in ev) ev.preventDefault();
	}
	function onUp(){
		dragging = false;
		tie.style.transform = '';
		document.removeEventListener('mousemove', onMove);
		document.removeEventListener('touchmove', onMove);
		document.removeEventListener('mouseup', onUp);
		document.removeEventListener('touchend', onUp);
	}
}

setupDrag(tieLeft, 'left');
setupDrag(tieRight, 'right');

function openEnvelope(){
	if (opened) return; opened = true;
	flap.style.transition = 'transform .9s cubic-bezier(.16,1,.3,1)';
	flap.style.transformOrigin = 'top center';
	flap.style.transform = 'rotateX(160deg) translateY(-4px)';
	setTimeout(()=>{ paper.classList.add('show'); }, 350);
	setTimeout(()=>{ blastAt(width/2, height/2 - 80); }, 200);
}

// Impressed -> delayed Reply + Share
impressedBtn.addEventListener('click', () => {
	impressedBtn.disabled = true;
	impressedBtn.textContent = 'So happy to hear that!';
	setTimeout(()=>{ replyBtn.hidden = false; }, 900);
	setTimeout(()=>{ shareBtn.hidden = false; }, 1400);
});

shareBtn.addEventListener('click', () => {
	shareIcons.hidden = !shareIcons.hidden;
});

// Personalization
function applyPersonalization(){
	if (inputBirthdayName.value.trim()) nameSpan.textContent = inputBirthdayName.value.trim();
	if (inputWisherName.value.trim()) wisherNameSpan.textContent = inputWisherName.value.trim();
	wisherAgeSpan.textContent = inputWisherAge.value.trim() || '—';
	if (inputWisherRelation.value.trim()) wisherRelSpan.textContent = inputWisherRelation.value.trim();
}

for (const el of [inputBirthdayName, inputWisherName, inputWisherAge, inputWisherRelation]){
	el.addEventListener('input', applyPersonalization);
}

fab.addEventListener('click', () => { panel.classList.toggle('show'); panel.setAttribute('aria-hidden', String(!panel.classList.contains('show'))); });
panelClose.addEventListener('click', () => { panel.classList.remove('show'); panel.setAttribute('aria-hidden', 'true'); });

// Initial hint blast pulse
setTimeout(()=>{
	const rect = blaster.getBoundingClientRect();
	blastAt(rect.left + rect.width/2, rect.top + rect.height/2 + 10);
}, 1000);

