"""Lấy câu kèm đáp án của một chứng chỉ qua lượt luyện tập (STUDY) NxSkillUp.

python3 study_harvest.py <CODE> <certificationId> [maxSessions]
Kết quả: harvest_<CODE>.json (dict theo question id), log: harvest_<CODE>.log
Dừng khi 3 lượt liền không có câu mới, hoặc đạt maxSessions (mặc định 60).
"""
import json, subprocess, sys, time, os

CODE, CERT = sys.argv[1], sys.argv[2]
MAX = int(sys.argv[3]) if len(sys.argv) > 3 else 60
OUT = f"harvest_{CODE}.json"
db = json.load(open(OUT)) if os.path.exists(OUT) else {}
stats = {"sessions": 0, "answers": 0}

def call(name, args):
    p = json.dumps({"name": name, "arguments": args})
    wait = 20
    for _ in range(12):
        r = subprocess.run(["./mcp.sh", "tools/call", p], capture_output=True, text=True)
        time.sleep(1.0)
        try:
            j = json.loads(r.stdout)
            t = j["result"]["content"][0]["text"]
            return json.loads(t)
        except Exception:
            if "RATE_LIMITED" in r.stdout or "Throttler" in r.stdout:
                time.sleep(wait); wait = min(wait * 2, 120); continue
            print("LỖI", name, r.stdout[:300], flush=True)
            time.sleep(5)
    raise SystemExit("quá nhiều lỗi liên tiếp, dừng")

def save():
    json.dump(db, open(OUT, "w"), ensure_ascii=False, indent=1)

# Đóng lượt luyện tập đang dở (nếu có) để không bỏ lượt mở.
cur = call("get_current_session", {})
if isinstance(cur, dict) and cur.get("sessionId") and cur.get("sessionType", "STUDY") != "EXAM":
    print("đóng lượt dở", cur.get("sessionId"), flush=True)
    call("complete_session", {"sessionId": cur["sessionId"]})

empty = 0
while stats["sessions"] < MAX and empty < 3:
    s = call("start_study_session", {"certificationId": CERT, "sources": ["REAL_EXAM"], "questionCount": 50, "language": "en"})
    sid, n = s["sessionId"], s["questionCount"]
    stats["sessions"] += 1
    new = 0
    for i in range(n):
        q = call("get_session_question", {"sessionId": sid, "index": i, "language": "en"})["question"]
        opts = q["options"]
        if q["id"] in db:
            pick = db[q["id"]]["correctOptionIds"] or [opts[0]["id"]]
        else:
            k = 2 if q["type"] == "MULTIPLE_CHOICE" else 1
            pick = [o["id"] for o in opts[:k]]
        r = call("submit_answer", {"sessionId": sid, "questionId": q["id"], "selectedOptionIds": pick, "language": "en"})
        stats["answers"] += 1
        if q["id"] not in db:
            db[q["id"]] = {
                "id": q["id"], "type": q["type"], "question": q["questionText"],
                "options": [{"id": o["id"], "text": o["text"]} for o in opts],
                "correctOptionIds": r.get("correctOptionIds") or [],
                "explanation": r.get("explanation"),
                "firstSeenSession": stats["sessions"],
            }
            new += 1
            if not db[q["id"]]["correctOptionIds"]:
                print("CẢNH BÁO: không có đáp án đúng", q["id"], flush=True)
    call("complete_session", {"sessionId": sid})
    save()
    empty = empty + 1 if new == 0 else 0
    print(f"lượt {stats['sessions']}: {n} câu, mới {new}, tổng {len(db)}, đã trả lời {stats['answers']}", flush=True)

save()
print("XONG", CODE, "tổng câu", len(db), "lượt", stats["sessions"], "câu trả lời", stats["answers"], flush=True)
