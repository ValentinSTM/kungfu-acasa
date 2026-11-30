# 🐉 Kung-Fu Acasă

Aplicație web pentru antrenamentul de seară, acasă, **fără sărituri** (copiii dorm): poziții kung-fu (Ma Bu, Gong Bu, Xu Bu), lovituri lente controlate, forță cu greutatea corpului și abdomen. ~20–25 min/seară, sau varianta de 10 min pentru zilele grele.

## Ce face
- **Program pe 7 zile** (L: Forța Tigrului · Ma: Pumnii Dragonului · Mi: Trunchiul de Bambus · J: Rădăcinile Stejarului · V: Furtuna Macaralei · S: Ziua Războinicului · D: Ceaiul de Duminică – recuperare)
- **3 niveluri**: Ucenic (30/30 s × 2 runde) → Discipol (40/20 × 3) → Maestru (45/15 × 3)
- **Clipuri video cu un maestru kung-fu** pentru 42 de exerciții (generate cu ElevenLabs Image & Video, model Gemini Omni Flash 1.2) și **vocea antrenorului în română** (ElevenLabs, vocea „Claudiu”). Unde nu există clip, se folosește animația desenată.
- **Animații desenate de rezervă** (omuleț SVG, se oglindește pentru partea dreaptă; în pauză arată exercițiul următor)
- **Drumul spre sfoară**: program de flexibilitate pentru sfoară (față) și spagat (lateral), cu jurnal în cm
- **Cronometru ghidat**: încălzire, lucru, pauze, revenire cu respirație pentru somn; bip discret, voce română, ecranul rămâne aprins
- **Motivație**: centuri (albă → neagră) pe bază de XP, serie de zile 🔥, obiectiv 5/7 pe săptămână, insigne, comutator „Azi fără bere”
- **Talia**: grafic săptămânal (cel mai bun indicator pentru burtă)
- Datele stau **doar pe telefon** (localStorage), cu export/import backup. Funcționează offline.

## Publicare pe GitHub Pages
1. Creează un repo nou, ex. `kungfu-acasa`.
2. Urcă toate fișierele din acest folder în rădăcina repo-ului.
3. Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)` → Save.
4. După ~1 minut: `https://<utilizator>.github.io/kungfu-acasa/`
5. Pe telefon: deschide linkul → meniu → **Adaugă pe ecranul de pornire**.

La update-uri, schimbă `CACHE` din `sw.js` (ex. `v2`) ca telefonul să ia versiunea nouă.

## Baza științifică (pe scurt)
- OMS: 150–300 min/săpt. efort moderat + forță ≥ 2 zile/săpt.
- Exercițiul de seară nu strică somnul; doar efortul foarte intens în ultima oră înainte de culcare poate.
- Grăsimea de pe burtă nu se pierde „local” cu abdomene: contează mișcarea constantă + deficitul caloric (mai puțină bere 🍺).

⚠️ Dacă ai probleme cardiace, tensiune mare sau dureri articulare, discută întâi cu medicul.
