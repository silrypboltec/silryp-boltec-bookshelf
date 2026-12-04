import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CVJiGM2D.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Left to right, as on the shelf. The last volume lies flat in front. */
var books = [
	{
		id: "subgenius",
		title: "The Book of the SubGenius",
		authors: "Church of the SubGenius",
		stand: "lg",
		pages: "thick"
	},
	{
		id: "9front",
		title: "9front Programmer's Manual V8",
		authors: "9front",
		stand: "xl",
		pages: "thick"
	},
	{
		id: "plurality",
		title: "On the Plurality of Worlds",
		authors: "David Lewis",
		stand: "md",
		pages: "mid"
	},
	{
		id: "food",
		title: "Food of the Gods",
		authors: "Terence McKenna",
		stand: "lg",
		pages: "thick"
	},
	{
		id: "ego",
		title: "The Ego and his Own",
		authors: "Max Stirner",
		stand: "md",
		pages: "mid"
	},
	{
		id: "sgb",
		title: "Das gesamte Sozialgesetzbuch SGB I bis SGB XIV",
		authors: "Walhalla Fachredaktion",
		stand: "xl",
		pages: "thick"
	},
	{
		id: "transfemme",
		title: "Trans Femme Futures",
		authors: "Nat Raha & Mijke van der Drift",
		stand: "lg",
		pages: "mid"
	},
	{
		id: "demonology",
		title: "Revolutionary Demonology",
		authors: "Gruppo di Nun",
		stand: "md",
		pages: "mid"
	},
	{
		id: "dialectic",
		title: "The Dialectic of Sex",
		authors: "Shulamith Firestone",
		stand: "md",
		pages: "mid"
	},
	{
		id: "freedom",
		title: "Free as in Freedom",
		authors: "Sam Williams",
		stand: "md",
		pages: "mid"
	},
	{
		id: "harassment",
		title: "Harassment Architecture",
		authors: "Mike Ma",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "gothic",
		title: "Gothic Violence",
		authors: "Mike Ma",
		stand: "md",
		pages: "mid"
	},
	{
		id: "irongates",
		title: "Iron Gates",
		authors: "Tempel Blood",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "deal",
		title: "The Art of the Deal",
		authors: "Donald J. Trump",
		stand: "md",
		pages: "mid"
	},
	{
		id: "fifth",
		title: "The Fifth Science",
		authors: "exurb1a",
		stand: "lg",
		pages: "mid"
	},
	{
		id: "veblen",
		title: "The Engineers and the Price System + The Socialist Economics",
		authors: "Thorstein Veblen",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "zeros",
		title: "Zeros + Ones",
		authors: "Sadie Plant",
		stand: "lg",
		pages: "mid"
	},
	{
		id: "manifesto",
		title: "The Communist Manifesto",
		authors: "Karl Marx and Friedrich Engels",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "bnw",
		title: "Brave New World",
		authors: "Aldous Huxley",
		stand: "md",
		pages: "mid"
	},
	{
		id: "xenohester",
		title: "Xenofeminism",
		authors: "Helen Hester",
		stand: "md",
		pages: "mid"
	},
	{
		id: "gg",
		title: "Grundgesetz der Bundesrepublik Deutschland",
		authors: "Bundesrepublik Deutschland",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "heliogabal",
		title: "Heliogabal",
		authors: "Antonin Artaud",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "darkenl",
		title: "The Dark Enlightenment",
		authors: "Nick Land",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "infraworld",
		title: "The Infra-World",
		authors: "François J. Bonnet",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "xfmanifesto",
		title: "The Xenofeminist Manifesto: A Politics for Alienation",
		authors: "Laboria Cuboniks",
		stand: "md",
		pages: "mid"
	},
	{
		id: "fanged",
		title: "Fanged Noumena",
		authors: "Nick Land",
		stand: "lg",
		pages: "thick"
	},
	{
		id: "dea",
		title: "dea ex machina",
		authors: "Armen Avanessian and Helen Hester",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "cute",
		title: "Cute Accelerationism",
		authors: "Amy Ireland and Maya B. Kronic",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "bibel",
		title: "Die Bibel: Das Neue Testament mit Psalmen und Sprüchen",
		authors: "Evangelisch, Gideonbund",
		stand: "sm",
		pages: "thin"
	},
	{
		id: "machine",
		title: "Machine Decision is not Final",
		authors: "Edited by Benjamin H. Bratton, Anna Greenspan, Amy Ireland, and Bogna Konior",
		stand: "lg",
		pages: "thick",
		flat: true
	}
];
function Bookshelf() {
	const [current, setCurrent] = (0, import_react.useState)(null);
	const scrollerRef = (0, import_react.useRef)(null);
	const dragged = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const el = scrollerRef.current;
		if (!el) return;
		let active = false;
		let startX = 0;
		let startLeft = 0;
		let moved = false;
		const down = (event) => {
			if (event.pointerType === "touch" || event.button !== 0) return;
			active = true;
			moved = false;
			startX = event.clientX;
			startLeft = el.scrollLeft;
		};
		const move = (event) => {
			if (!active) return;
			const dx = event.clientX - startX;
			if (Math.abs(dx) > 6) {
				moved = true;
				el.classList.add("is-dragging");
			}
			if (moved) el.scrollLeft = startLeft - dx;
		};
		const up = () => {
			if (!active) return;
			active = false;
			dragged.current = moved;
			el.classList.remove("is-dragging");
			window.setTimeout(() => {
				dragged.current = false;
			}, 0);
		};
		const wheel = (event) => {
			if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
			el.scrollLeft += event.deltaY;
			event.preventDefault();
		};
		el.addEventListener("pointerdown", down);
		window.addEventListener("pointermove", move);
		window.addEventListener("pointerup", up);
		el.addEventListener("wheel", wheel, { passive: false });
		return () => {
			el.removeEventListener("pointerdown", down);
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", up);
			el.removeEventListener("wheel", wheel);
		};
	}, []);
	const openBook = (book) => {
		if (dragged.current) return;
		setCurrent(book);
	};
	const standing = books.filter((book) => !book.flat);
	const flat = books.find((book) => book.flat);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "room",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mast",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "The Shelf" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tap a book" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "scroller",
				ref: scrollerRef,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "track",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "glass",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "plank",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lip",
							"aria-hidden": "true"
						}),
						standing.map((book, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "slot",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: `book stand-${book.stand}`,
									"aria-label": `${book.title}. ${book.authors}`,
									onClick: () => openBook(book),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `face pages-${book.pages}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: `/covers/${book.id}.jpg`,
											alt: "",
											draggable: false
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "pageblock",
											"aria-hidden": "true"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "reflect",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: `/covers/${book.id}.jpg`,
										alt: "",
										draggable: false
									})
								}),
								index === 12 && flat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flat-anchor",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "flat",
										"aria-label": `${flat.title}. ${flat.authors}`,
										onClick: () => openBook(flat),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: `/covers/${flat.id}.jpg`,
											alt: "",
											draggable: false
										})
									})
								}) : null
							]
						}, book.id))
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: current !== null,
				onOpenChange: (open) => {
					if (!open) setCurrent(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "overlay" }), current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "popup",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: `/covers/${current.id}.jpg`,
							alt: ""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "popup-title",
							children: current.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "popup-author",
							children: current.authors
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
							className: "popup-close",
							"aria-label": "Close",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { "aria-hidden": "true" })
						})
					]
				}) : null] })
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookshelf, {}) });
}
//#endregion
export { Home as component };
