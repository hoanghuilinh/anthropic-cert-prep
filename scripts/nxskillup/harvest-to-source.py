"""Chuyển dữ liệu lấy bằng study-harvest.py sang data/source/<mã>-nxskillup.json.

python3 scripts/nxskillup/harvest-to-source.py <harvest_CODE.json> <data/source/out.json>

Mỗi câu: n (số thứ tự theo lúc lấy, 1..N, giữ làm số gốc), nxId (id câu trên NxSkillUp),
type (SINGLE_CHOICE | MULTIPLE_CHOICE), question, options [{key, text}], correct [key],
explanation (Markdown gốc, gồm phần "References:"), links [{text, href}] (tách từ References).
Chạy lại với file harvest lớn hơn thì câu cũ giữ số, câu mới nối vào sau.
"""
import json, os, re, sys

src, out = sys.argv[1], sys.argv[2]
harvest = json.load(open(src))
old = json.load(open(out)) if os.path.exists(out) else []
by_id = {q["nxId"]: q for q in old}
KEYS = "ABCDEFGH"
LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")

def convert(n, h):
    keymap = {o["id"]: KEYS[i] for i, o in enumerate(h["options"])}
    exp = h.get("explanation") or ""
    # Link trong phần "References:" nếu có, không thì mọi link Markdown trong giải thích (bỏ trùng).
    refs = exp.split("References:", 1)[1] if "References:" in exp else exp
    return {
        "n": n,
        "nxId": h["id"],
        "type": h["type"],
        "question": h["question"],
        "options": [{"key": keymap[o["id"]], "text": o["text"]} for o in h["options"]],
        "correct": sorted(keymap[i] for i in h["correctOptionIds"]),
        "explanation": exp,
        "links": [{"text": t, "href": u} for u, t in dict((u, t) for t, u in LINK.findall(refs)).items()],
    }

result = list(old)
n = max((q["n"] for q in old), default=0)
for h in harvest.values():
    if h["id"] in by_id:
        continue
    n += 1
    result.append(convert(n, h))
json.dump(result, open(out, "w"), ensure_ascii=False, indent=1)
print(out, len(result), "câu (mới", len(result) - len(old), ")")
