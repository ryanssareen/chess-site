import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
export function MoveList({ moves }) {
    const pairs = [];
    for (let i = 0; i < moves.length; i += 2) {
        pairs.push(moves.slice(i, i + 2));
    }
    return (_jsxs("div", { className: "h-64 overflow-y-auto rounded-2xl border border-white/5 bg-white/5 p-3 text-sm text-slate-100", children: [pairs.map((pair, idx) => (_jsxs("div", { className: "flex gap-3 py-1", children: [_jsxs("div", { className: "w-8 text-slate-400", children: [idx + 1, "."] }), _jsx("div", { className: "flex-1 text-white", children: pair[0]?.san }), _jsx("div", { className: "flex-1 text-white", children: pair[1]?.san })] }, idx))), moves.length === 0 && _jsx("div", { className: "text-center text-slate-400", children: "No moves yet" })] }));
}
