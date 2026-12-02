const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const safe = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
const pad = n => String(n).padStart(2, '0')
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

/* =========================================================
   Domains scroll story + zooming line-art stage
   ========================================================= */
const list = $('#storyList')
list.innerHTML = DOMAINS.map((d, i) => `
	<li class="story__item" data-i="${i}">
		<button type="button" class="story__head"><span class="story__no">${pad(i + 1)}</span><span class="story__title">${safe(d.title)}</span></button>
		<div class="story__body"><div>
			<p>${safe(d.text)}</p>
			<p class="story__chips">${d.chips.map(safe).join('<i>·</i>')}</p>
		</div></div>
	</li>`).join('')

const world = $('#world')
const stage = $('#stage')
const story = $('#domains')
const about = $('#about')
let active = -1

const objBox = {}
$$('.obj').forEach(g => { objBox[g.dataset.obj] = g.getBBox() })

// where (as a fraction of the viewport) the zoomed drawing should sit
// fx/fy: where the object's centre lands; w/h: max share of the screen it may fill
const focusPoint = () => innerWidth > 820 ? { fx: 0.72, fy: 0.5, w: 0.36, h: 0.5 } : { fx: 0.5, fy: 0.24, w: 0.62, h: 0.26 }

function zoomTo(name) {
	if (!name) { world.style.transform = ''; return }
	const b = objBox[name], W = innerWidth, H = innerHeight
	const k = Math.max(W / 1600, H / 900)                 // viewBox → px (slice)
	const visW = W / k, visH = H / k
	const offX = (1600 - visW) / 2, offY = (900 - visH) / 2
	const { fx, fy, w, h } = focusPoint()
	const s = Math.min(2.8, (w * visW) / b.width, (h * visH) / b.height)
	const tx = offX + fx * visW, ty = offY + fy * visH       // target in viewBox units
	const cx = b.x + b.width / 2, cy = b.y + b.height / 2
	world.style.transform = `translate(${tx - cx * s}px, ${ty - cy * s}px) scale(${s})`
}

function setActive(i) {
	if (i === active) return
	active = i
	$$('.story__item').forEach((li, j) => li.classList.toggle('is-on', j === i))
	$$('.obj').forEach(g => g.classList.toggle('is-on', i >= 0 && g.dataset.obj === DOMAINS[i].obj))
	$('#storyCount').textContent = i >= 0 ? `${pad(i + 1)} / ${pad(DOMAINS.length)}` : ''
	zoomTo(i >= 0 ? DOMAINS[i].obj : null)
}

// clicking a domain title scrolls to its step
list.addEventListener('click', e => {
	const li = e.target.closest('.story__item')
	if (!li) return
	const step = (story.offsetHeight - innerHeight) / DOMAINS.length
	scrollTo({ top: story.offsetTop + step * (+li.dataset.i + 0.5), behavior: reduced ? 'auto' : 'smooth' })
})

function onScroll() {
	const y = scrollY, H = innerHeight
	// progress bar
	const max = document.documentElement.scrollHeight - H
	$('#progress').style.transform = `scaleX(${max > 0 ? y / max : 0})`
	$('#nav').classList.toggle('is-scrolled', y > 20)

	// which part of the scene are we in?
	const sTop = story.offsetTop, sEnd = sTop + story.offsetHeight - H
	if (y >= sTop - H * 0.25 && y <= sEnd + H * 0.2) {
		const p = Math.min(Math.max((y - sTop) / Math.max(sEnd - sTop, 1), 0), 0.9999)
		setActive(Math.floor(p * DOMAINS.length))
		stage.dataset.mode = 'story'
	} else {
		setActive(-1)
		const aboutTop = about.offsetTop - H * 0.55
		stage.dataset.mode = y > aboutTop ? 'dim' : 'hero'
	}
}
addEventListener('scroll', onScroll, { passive: true })
addEventListener('resize', () => { const a = active; active = -2; setActive(a); onScroll() })
onScroll()

/* =========================================================
   Project carousel
   ========================================================= */
const ART = {
	shop: `<path d="M70 70h22l18 62h104l18-48H104"/><circle cx="122" cy="150" r="9"/><circle cx="200" cy="150" r="9"/><path d="M128 100h76M134 116h64"/><path d="M196 52c10-14 30-12 34 4-16 6-28 4-34-4z"/><path d="M196 52l-12 14"/><path class="hot" d="M222 112l6 6 12-12"/><circle class="led" cx="246" cy="78" r="4"/>`,
	web: `<rect x="70" y="40" width="180" height="120" rx="8"/><line x1="70" y1="62" x2="250" y2="62"/><circle cx="84" cy="51" r="3.5"/><circle cx="96" cy="51" r="3.5"/><rect x="88" y="78" width="70" height="8" rx="2"/><rect x="88" y="94" width="140" height="6" rx="2"/><rect x="88" y="120" width="54" height="24" rx="4"/><path class="hot" d="M98 132l6 6 12-12"/><path d="M158 144l18-18 14 10 22-24"/><circle class="led" cx="238" cy="51" r="4"/>`,
	terminal: `<rect x="80" y="40" width="160" height="120" rx="8"/><line x1="80" y1="62" x2="240" y2="62"/><path d="M96 82l10 8-10 8"/><line x1="114" y1="98" x2="146" y2="98"/><path class="hot" d="M96 118l5 5 10-10"/><line x1="120" y1="118" x2="210" y2="118"/><path class="hot" d="M96 138l5 5 10-10"/><line x1="120" y1="138" x2="190" y2="138"/><circle class="led" cx="226" cy="51" r="4"/>`,
	health: `<path d="M160 160s-64-38-64-82a34 34 0 0 1 64-16 34 34 0 0 1 64 16c0 44-64 82-64 82z"/><path d="M148 84h24M160 72v24"/><path d="M110 112h26l10-16 14 30 10-14h40"/><circle class="led" cx="160" cy="84" r="4"/>`,
	ai: `<path d="M86 50h148a12 12 0 0 1 12 12v66a12 12 0 0 1-12 12H134l-26 22v-22H86a12 12 0 0 1-12-12V62a12 12 0 0 1 12-12z"/><path class="hot" d="M118 94l6-15 6 15 15 6-15 6-6 15-6-15-15-6z"/><line x1="160" y1="86" x2="224" y2="86"/><line x1="160" y1="102" x2="212" y2="102"/><line x1="160" y1="118" x2="196" y2="118"/><circle class="led" cx="124" cy="100" r="3.5"/>`,
	bot: `<rect x="100" y="60" width="110" height="84" rx="14"/><line x1="155" y1="60" x2="155" y2="40"/><circle class="led" cx="155" cy="36" r="5"/><circle cx="132" cy="96" r="9"/><circle cx="178" cy="96" r="9"/><path d="M134 122h42"/><circle cx="234" cy="128" r="22"/><line x1="250" y1="144" x2="266" y2="160"/><path d="M88 96h12M210 96h12"/>`,
	folder: `<path d="M70 70h50l12 14h58v62H70z"/><path d="M196 54h34l9 10h32v46h-75z"/><path d="M196 124h34l9 10h32v34h-75z"/><path d="M190 108c-10 0-10 0-10 10v18M180 118h16"/><path d="M190 90h6M180 90v18"/><circle class="led" cx="100" cy="112" r="4"/>`,
}
const track = $('#track')
const total = pad(PROJECTS.length)
track.innerHTML = PROJECTS.map((p, i) => `
	<article class="proj" data-i="${i}">
		<div class="proj__art"><svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ART[p.art]}</svg></div>
		<div class="proj__meta"><span><b>${pad(i + 1)}/${total}</b> ${safe(p.cat)}</span><span class="proj__role">${safe(p.role)}</span></div>
		<h3 class="proj__title">${safe(p.title)}</h3>
		<p class="proj__text">${safe(p.short)}</p>
		<p class="card__tags">${p.stack.map(safe).join(' · ')}</p>
		<div class="proj__links"><button type="button" class="pill pill--xs pill--light proj__details" aria-haspopup="dialog">Details<span class="sr-only"> about ${safe(p.title)}</span></button>${p.links.length ? '' : '<span class="pill pill--xs pill--ghost">Client project</span>'}${p.links.map(l => `<a class="pill pill--xs" href="${safe(l.url)}" target="_blank" rel="noopener">${l.text === 'Code' ? '&lt;/&gt; ' : ''}${safe(l.text)}${l.text === 'Code' ? '' : ' ↗'}</a>`).join('')}</div>
	</article>`).join('')

$('#moreList').innerHTML = MORE.map(m => `
	<li><b>${safe(m.title)}</b><span>${safe(m.text)}</span>${m.links.map(l => `<a href="${safe(l.url)}" target="_blank" rel="noopener">${safe(l.text)} ↗</a>`).join('')}</li>`).join('')

const stepW = () => (track.querySelector('.proj')?.offsetWidth || 320) + 20
$('#prevBtn').addEventListener('click', () => track.scrollBy({ left: -stepW(), behavior: 'smooth' }))
$('#nextBtn').addEventListener('click', () => track.scrollBy({ left: stepW(), behavior: 'smooth' }))

/* =========================================================
   Project dialog
   ========================================================= */
const dialog = $('#detail')
function openProject(p) {
	$('#dMeta').textContent = `${p.cat} · ${p.role}`
	$('#dTitle').textContent = p.title
	$('#dText').textContent = p.short
	$('#dPoints').innerHTML = p.points.map(x => `<li>${safe(x)}</li>`).join('')
	$('#dStack').textContent = p.stack.join(' · ')
	$('#dLinks').innerHTML = p.links.map((l, i) => `<a class="pill ${i ? '' : 'pill--red'}" href="${safe(l.url)}" target="_blank" rel="noopener">${safe(l.text)} ↗</a>`).join('')
	if (dialog.showModal) { dialog.showModal(); document.documentElement.classList.add('locked') }
	else if (p.links[0]) window.open(p.links[0].url, '_blank', 'noopener')
}
track.addEventListener('click', e => {
	if (e.target.closest('a')) return               // Visit / Code links go straight out
	const card = e.target.closest('.proj')
	if (card) openProject(PROJECTS[card.dataset.i])
})
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
dialog.addEventListener('close', () => document.documentElement.classList.remove('locked'))

/* =========================================================
   Nav: mobile menu + current section
   ========================================================= */
const links = $('#navLinks'), navBtn = $('#navBtn')
const setNav = open => {
	links.classList.toggle('open', open)
	navBtn.classList.toggle('open', open)
	navBtn.setAttribute('aria-expanded', open)
	navBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
}
navBtn.addEventListener('click', () => setNav(!links.classList.contains('open')))
links.addEventListener('click', e => { if (e.target.closest('a')) setNav(false) })
addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false) })

if ('IntersectionObserver' in window) {
	const spy = new IntersectionObserver(es => es.forEach(en => {
		if (!en.isIntersecting) return
		$$('.nav__links a').forEach(a => {
			const here = a.hash === '#' + en.target.id
			a.classList.toggle('here', here)
			here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')
		})
	}), { rootMargin: '-45% 0px -50% 0px' })
	$$('main section[id]').forEach(s => spy.observe(s))

	if (!reduced) {
		const rv = new IntersectionObserver(es => es.forEach(en => {
			if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target) }
		}), { threshold: 0.12 })
		$$('.band .wrap > *, .statement .wrap > *, .card, .proj, .rows li').forEach(el => { el.classList.add('rv'); rv.observe(el) })
	}
}

$('#yr').textContent = new Date().getFullYear()
