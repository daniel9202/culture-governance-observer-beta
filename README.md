# 文化治理觀察站｜公開測試站

- 測試站：<https://daniel9202.github.io/culture-governance-observer-beta/>
- 正式站：<https://culturalpolicywatch.tw/>

這個 repo 只放部署流程，網站內容都來自主 repo [culture-governance-observer](https://github.com/daniel9202/culture-governance-observer) 的 `staging` 分支。

## 怎麼更新

1. 把要測試的內容推到主 repo 的 `staging` 分支。
2. 排程每 15 分鐘檢查一次，有變更就部署。要立刻更新時，到 Actions 手動執行 **Deploy beta site**。

每一頁都會在部署時加上 `noindex` 和測試站橫幅，這些不會回到主 repo。

GitHub 會在公開 repo 沒有活動 60 天後停用排程。如果測試站不再自動更新，到 Actions 重新啟用這個流程即可。
