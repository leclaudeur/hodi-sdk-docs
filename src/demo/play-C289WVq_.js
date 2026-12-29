import { _ as e, f, g as a, h as r, m, n, o, v as s } from "./play-DxHb-CmC.js";
import { i, n as l } from "./play-JBiGfYiS.js";
import { Toaster as u } from "./play-DkKNcK3V.js";
// node_modules/sonner/dist/styles.css
var d = /* @__PURE__ */ i(l(), 1), t = {
	layer: "_layer_su529_2",
	toast: "_toast_su529_19",
	icon: "_icon_su529_36",
	success: "_success_su529_48",
	error: "_error_su529_53",
	warning: "_warning_su529_58",
	content: "_content_su529_63",
	title: "_title_su529_68",
	action: "_action_su529_73",
	cancel: "_cancel_su529_74"
}, 
// web/src/ui/SonnerToaster.tsx
p = /* @__PURE__ */ i(m(), 1), c = () => {
	let m = f();
	return d.useEffect(o, []), /* @__PURE__ */ p.jsx("div", {
		ref: n,
		popover: "manual",
		className: t.layer,
		children: /* @__PURE__ */ p.jsx(u, {
			position: m ? "bottom-right" : "top-center",
			swipeDirections: m ? ["right"] : ["top"],
			offset: m ? {
				right: 24,
				bottom: "calc(24px + var(--offline-toast, 0px))"
			} : void 0,
			mobileOffset: {
				top: "var(--header-top)",
				left: 12,
				right: 12
			},
			gap: 8,
			style: { "--width": "400px" },
			visibleToasts: 3,
			containerAriaLabel: "Messages",
			icons: {
				success: /* @__PURE__ */ p.jsx(s, { size: 16 }),
				error: /* @__PURE__ */ p.jsx(e, { size: 16 }),
				info: /* @__PURE__ */ p.jsx(r, { size: 16 }),
				warning: /* @__PURE__ */ p.jsx(a, { size: 16 })
			},
			toastOptions: {
				unstyled: !0,
				classNames: {
					toast: t.toast,
					icon: t.icon,
					content: t.content,
					title: t.title,
					actionButton: t.action,
					cancelButton: t.cancel,
					success: t.success,
					error: t.error,
					info: t.info,
					warning: t.warning
				}
			}
		})
	});
};
export { c as default };
