# 簡體中文：把 i18n\src.json 的全部原文用 OpenCC tw2sp 轉成 i18n\zh-Hans.json（跟創意廣場 build_zhs.py 同一套）
import json, os, opencc
I = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "i18n")
src = json.load(open(os.path.join(I, "src.json"), encoding="utf-8"))
cc = opencc.OpenCC("tw2sp")
FIX = {"遊戲": "游戏", "拷贝": "复制"}
out = {}
for g in src.values():
    for s in g:
        v = cc.convert(s)
        for a, b in FIX.items(): v = v.replace(a, b)
        if v != s: out[s] = v
json.dump(out, open(os.path.join(I, "zh-Hans.json"), "w", encoding="utf-8"), ensure_ascii=False)
print("zh-Hans", len(out), "句")
