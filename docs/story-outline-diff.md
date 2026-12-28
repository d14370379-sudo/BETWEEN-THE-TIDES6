# 《潮聲之間》故事來源差異與採用紀錄

## 來源

本次重整核對了正式開發指令、Google Drive 故事大綱 `complete-outline.txt`，以及 `ch1-manus.txt` 至 `ch5-manus.txt` 五份 Manus 劇本。

## 衝突

`ch4-manus.txt` 仍是舊版硯港電台／直播結構，與最新大綱要求的 Greyhaven 共同主線衝突；`ch5-manus.txt` 檔名與內容錯置，內容重複第三章，無法直接作為最終章使用。舊程式碼另含 Julian、唱片行、錄音帶、舊六章與舊角色 ID，亦與正式設定不一致。

## 採用版本

以正式開發指令與完整故事大綱 V1.0 為最高優先，保留玩法、UI、存檔、AUTO／SKIP／HISTORY／HIDE／SETTINGS／GALLERY、數值引擎與原始角色 PNG。主角固定 Evan Hayes；攻略角色固定 Oliver Bennett、Adrian Laurent、Theodore Ashford；故事使用當代倫敦與 Greyhaven。

## 各章重建

- 序章：重建 Evan 的設計系生活、Gentle／Cold／Flirty 人格軌跡、Oliver 初遇與海岸照片伏筆。
- 第一章：採用 Oliver 復讀、坦白與「不把付出變成情感債」主題。
- 第二章：重建 Adrian 前任重逢、分手原因、《潮聲》與信任修復。
- 第三章：重建 Theodore 童年友誼、霸凌時袖手旁觀、家族壓力與照片／日期／舊地圖查證。
- 第四章：重建 Greyhaven 採風、三人合理到場、四人互動、同行選擇、老樹與鐵盒；鐵盒只包含 Evan 與 Theodore 的童年。
- 第五章：重建三人的成長事件、Evan 的新願望、誠實表達、四方明確同意與結局分流。

## 結局判定

正式結局只有 HE《與你共赴未來》、BE《沉入海底的約定》、OE《潮與汐之下》、HIDDEN《為什麼我們不能一起？》。三名角色各有 HE 變體；BE 不以死亡作為懲罰；OE 允許 Evan 先選擇自己；HIDDEN 必須同時具備三名角色的成長事件、四人互動、Evan 誠實表達、足夠好感與信任，以及四方自由明確同意。海王人格不會自動觸發 HIDDEN。

## 刪除與保留

不再由 `script/index.ts` 載入舊 route 與 special 路線；舊 route 檔保留於專案以避免破壞既有檔案歷史，但不參與執行。所有新劇本固定使用四名正式角色 ID，未再使用 `chengyu`、Julian 或舊硯港事件作為主線角色與核心設定。
