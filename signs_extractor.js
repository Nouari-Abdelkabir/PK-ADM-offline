// =========================================================
// وحدة استخراج بيانات التشوير الطرقي (اختيار متعدد منسق + Word بالصور + عربي/فرنسي)
// =========================================================
(function initSignsExtractorModule() {
    const SIGN_NAMES_DICT = {
        "40cedez.jpg": { fr: "Limitation de vitesse à 40 km/h + Cédez le passage", ar: "تحديد السرعة في 40 كم/س + إعطاء حق الأسبقية" },
        "40virage1.jpg": { fr: "Virage dangereux à gauche + Limitation de vitesse à 40 km/h", ar: "منعرج خطير نحو اليسار + تحديد السرعة 40 كم/س" },
        "40virage2.jpg": { fr: "Virage dangereux à droite + Limitation de vitesse à 40 km/h", ar: "منعرج خطير نحو اليمين + تحديد السرعة 40 كم/س" },
        "60virage1.jpg": { fr: "Virage dangereux à gauche + Limitation de vitesse à 60 km/h", ar: "منعرج خطير نحو اليسار + تحديد السرعة 60 كم/س" },
        "60virage2.jpg": { fr: "Virage dangereux à droite + Limitation de vitesse à 60 km/h", ar: "منعرج خطير نحو اليمين + تحديد السرعة 60 كم/س" },
        "70m.jpg": { fr: "Rappel de l'Interdistance 70 m", ar: "تذكير بمسافة الأمان 70 متراً" },
        "70m rappel.jpg": { fr: "Interdistance 70 m", ar: "مسافة الأمان 70 متراً" },
        "5050.jpg": { fr: "Poste d'appel d'urgence", ar: "مخفر نداء الاستغاثة (5050)" },
        "arrêt et stationnement interdits loi.jpg": { fr: "Arrêt et stationnement interdits (avec panonceau de la loi 52-05)", ar: "ممنوع الوقوف والتوقف (مع لافتة القانون 52-05)" },
        "arrêt et stationnement interdits rappel loi.jpg": { fr: "Rappel d'arrêt et de stationnement interdits (avec panonceaux de rappel et la loi 52-05)", ar: "تذكير بمنع الوقوف والتوقف (مع لافتة التذكير والقانون 52-05)" },
        "arrêt et stationnement interdits rappel.jpg": { fr: "Rappel d'arrêt et de stationnement interdits", ar: "تذكير بمنع الوقوف والتوقف" },
        "arrêt et stationnement interdits.jpg": { fr: "Arrêt et stationnement interdits", ar: "ممنوع الوقوف والتوقف" },
        "b12 balisage.jpg": { fr: "Balise de virage", ar: "معلمة منعرج (Balise)" },
        "ceder virage1.jpg": { fr: "Cédez le passage + Virage dangereux à gauche", ar: "إعطاء حق الأسبقية + منعرج خطير نحو اليسار" },
        "cédez le passage.jpg": { fr: "Cédez le passage", ar: "إعطاء حق الأسبقية" },
        "contournement obligatoire par la droite.jpg": { fr: "Contournement obligatoire par la droite", ar: "اتجاه إجباري نحو اليمين" },
        "contournement obligatoire par la gauche.jpg": { fr: "Contournement obligatoire par la gauche", ar: "اتجاه إجباري نحو اليسار" },
        "dd.jpg": { fr: "Autre danger / Danger divers", ar: "انتباه خطر متنوع" },
        "debut autoroute.jpg": { fr: "Début d'autoroute", ar: "بداية الطريق السيار" },
        "doubler.jpg": { fr: "Interdiction de dépasser pour les poids lourds", ar: "ممنوع التجاوز على الشاحنات" },
        "doubler1.jpg": { fr: "Interdiction de dépasser", ar: "ممنوع التجاوز" },
        "fin autoroute.jpg": { fr: "Fin d'autoroute", ar: "نهاية الطريق السيار" },
        "interdit a droite.jpg": { fr: "Interdiction de tourner à gauche", ar: "ممنوع الانعطاف نحو اليسار" },
        "interdit a gauche.jpg": { fr: "Interdiction de tourner à droite", ar: "ممنوع الانعطاف نحو اليمين" },
        "interdit demi toure.jpg": { fr: "Interdiction de faire demi-tour", ar: "ممنوع القيام بنصف دورة" },
        "interdit dt.jpg": { fr: "Interdiction de tourner à droite + Interdiction de faire demi-tour", ar: "ممنوع الانعطاف يميناً وممنوع نصف دورة" },
        "interdit.jpg": { fr: "Sens interdit", ar: "اتجاه ممنوع" },
        "lv40.jpg": { fr: "Limitation de vitesse à 40 km/h", ar: "تحديد السرعة في 40 كم/س" },
        "lv60 rappel.jpg": { fr: "Rappel de limitation de vitesse à 60 km/h", ar: "تذكير بتحديد السرعة في 60 كم/س" },
        "lv60.jpg": { fr: "Limitation de vitesse à 60 km/h", ar: "تحديد السرعة في 60 كم/س" },
        "lv80.jpg": { fr: "Limitation de vitesse à 80 km/h", ar: "تحديد السرعة في 80 كم/س" },
        "lv100.jpg": { fr: "Limitation de vitesse à 100 km/h", ar: "تحديد السرعة في 100 كم/س" },
        "lv120 rappel.jpg": { fr: "Rappel de limitation de vitesse à 120 km/h", ar: "تذكير بتحديد السرعة في 120 كم/س" },
        "lv120.jpg": { fr: "Limitation de vitesse à 120 km/h", ar: "تحديد السرعة في 120 كم/س" },
        "manche à air.jpg": { fr: "Manche à air", ar: "مؤشر اتجاه الرياح" },
        "p.jpg": { fr: "Parking", ar: "موقف للسيارات" },
        "radar.jpg": { fr: "Contrôle radar automatique", ar: "مراقبة بالرادار الآلي" },
        "stationnement interdits.jpg": { fr: "Stationnement interdit", ar: "ممنوع التوقف" },
        "stop.jpg": { fr: "STOP", ar: "قف (STOP)" },
        "stopar.jpg": { fr: "STOP en arabe", ar: "قف (بالعربية)" },
        "virage a droite.jpg": { fr: "Virage dangereux à gauche", ar: "منعرج خطير نحو اليسار" },
        "virage a gauche.jpg": { fr: "Virage dangereux à droite", ar: "منعرج خطير نحو اليمين" }
    };

    const uiLabels = {
        ar: {
            secTitle: "📋 استخراج البيانات",
            selectRoute: "حدد المسارات / البدالات / المداخل:",
            searchPh: "🔍 بحث سريع...",
            selectAll: "الكل ✓",
            fromPk: "من (PK):",
            toPk: "إلى (PK):",
            addBtn: "➕ إضافة مقطع للقائمة",
            showBtn: "📊 استخراج وعرض الجدول",
            clearBtn: "🗑️ مسح",
            modalTitle: "📋 جدول التشوير الطرقي المستخرج",
            signsUnit: "لوحة",
            exportWord: "📄 تصدير Word بالصور",
            printPdf: "🖨️ طباعة / PDF",
            colAxe: "المسار ",
            colPk: "النقطة ",
            colSens: "الاتجاه ",
            colNom: "الاسم الحقيقي ",
            colPhoto: "الصورة ",
            emptyMsg: "لا توجد علامات تشوير مسجلة ضمن هذا المقطع الكيلومتري."
        },
        fr: {
            secTitle: "📋 Extraction des données",
            selectRoute: "Sélectionner les axes / échangeurs / accès :",
            searchPh: "🔍 Rechercher...",
            selectAll: "Tout ✓",
            fromPk: "De (PK) :",
            toPk: "À (PK) :",
            addBtn: "➕ Ajouter à la liste",
            showBtn: "📊 Extraire et afficher",
            clearBtn: "🗑️ Vider",
            modalTitle: "📋 Tableau de signalisation extrait",
            signsUnit: "panneaux",
            exportWord: "📄 Exporter Word (avec photos)",
            printPdf: "🖨️ Imprimer / PDF",
            colAxe: "Axe",
            colPk: "PK",
            colSens: "Sens",
            colNom: "Nom Réel",
            colPhoto: "Photo",
            emptyMsg: "Aucun panneau enregistré sur ce tronçon kilométrique."
        }
    };

    function getActiveLang() {
        if (document.documentElement.dir === 'ltr' || document.documentElement.lang === 'fr') return 'fr';
        if (typeof window.currentLang !== 'undefined' && window.currentLang === 'fr') return 'fr';
        return 'ar';
    }

    function getLocalizedSignName(photoFileName) {
        const key = String(photoFileName || "").trim().toLowerCase();
        const entry = SIGN_NAMES_DICT[key];
        if (!entry) return photoFileName;
        return entry[getActiveLang()] || entry.fr;
    }

    function parsePkValue(pkStr) {
        const clean = String(pkStr || "").trim().replace(/\s+/g, '');
        if (clean.includes('+')) {
            const p = clean.split('+');
            return parseInt(p[0], 10) + (parseFloat(p[1]) / 1000);
        }
        return parseFloat(clean);
    }

    let extractedSignsList = [];
    let selectedCriteriaList = [];

    // تنسيقات صارمة لمنع تضخم مربع الاختيار وتكدس النصوص
    const style = document.createElement('style');
    style.textContent = [
        "#ext-multi-routes-box { max-height: 150px; overflow-y: auto; border: 1px solid #cbd5e0; border-radius: 6px; background: #ffffff; padding: 4px; margin-bottom: 8px; }",
        ".ext-route-item { display: flex !important; flex-direction: row !important; align-items: center !important; justify-content: flex-start !important; gap: 8px !important; padding: 5px 6px !important; margin: 0 !important; font-size: 12px !important; color: #1a202c !important; cursor: pointer !important; border-bottom: 1px solid #edf2f7 !important; width: 100% !important; box-sizing: border-box !important; text-align: start !important; }",
        ".ext-route-item:hover { background-color: #ebf8ff !important; }",
        ".ext-route-cb { width: 16px !important; height: 16px !important; min-width: 16px !important; max-width: 16px !important; margin: 0 !important; padding: 0 !important; cursor: pointer !important; flex-shrink: 0 !important; }",
        ".ext-route-text { flex: 1 !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; line-height: 1.3 !important; }",
        "#signs-extract-modal { display: none; position: fixed; top: 5%; left: 5%; width: 90%; height: 88%; background: #ffffff; z-index: 9999; border-radius: 12px; box-shadow: 0 10px 35px rgba(0,0,0,0.45); flex-direction: column; overflow: hidden; border: 2px solid #1a365d; }",
        ".extract-modal-header { background: #1a365d; color: #ffffff; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; }",
        ".extract-modal-body { flex: 1; overflow-y: auto; padding: 12px; }",
        ".extract-table { width: 100%; border-collapse: collapse; font-size: 13px; text-align: center; }",
        ".extract-table th { background: #edf2f7; color: #1a202c; padding: 8px; border: 1px solid #cbd5e0; position: sticky; top: 0; }",
        ".extract-table td { padding: 6px 8px; border: 1px solid #e2e8f0; vertical-align: middle; }",
        ".extract-table img { width: 44px; height: 44px; object-fit: contain; }",
        "@media print { body * { visibility: hidden; } #signs-extract-modal, #signs-extract-modal * { visibility: visible; } #signs-extract-modal { position: absolute; left: 0; top: 0; width: 100%; height: auto; box-shadow: none; border: none; } .no-print { display: none !important; } }"
    ].join("\n");

document.head.appendChild(style);
const waitDrawer = setInterval(function() {
const patrolListEl = document.getElementById('patrol-segments-list');
if (!patrolListEl || typeof loadedLines === 'undefined' || Object.keys(loadedLines).length === 0) return;
clearInterval(waitDrawer);
const patrolSection = patrolListEl.closest('.accordion-item') || patrolListEl.parentElement.parentElement;
if (!patrolSection) return;
const L = uiLabels[getActiveLang()];
const extractorWrapper = document.createElement('div');
extractorWrapper.className = 'accordion-item';
extractorWrapper.style.marginTop = '8px';
const toggleBtn = document.createElement('button');
toggleBtn.type = 'button';
toggleBtn.className = 'accordion-btn';
toggleBtn.style.cssText = 'background:#2b6cb0; color:#fff;';
toggleBtn.setAttribute('onclick', "toggleAccordion('signs-extractor-content', this)");
const titleSpan = document.createElement('span');
titleSpan.id = 'ext-sec-title';
titleSpan.textContent = L.secTitle;
const arrowSpan = document.createElement('span');
arrowSpan.className = 'arrow';
arrowSpan.textContent = '▼';
toggleBtn.appendChild(titleSpan);
toggleBtn.appendChild(arrowSpan);
const contentDiv = document.createElement('div');
contentDiv.id = 'signs-extractor-content';
contentDiv.className = 'accordion-content collapsed';
contentDiv.style.padding = '10px';
const routeLabel = document.createElement('label');
routeLabel.id = 'ext-route-lbl';
routeLabel.style.cssText = 'font-size:12px; font-weight:bold; display:block; margin-bottom:5px;';
routeLabel.textContent = L.selectRoute;
// شريط البحث وتحديد الكل
const filterBar = document.createElement('div');
filterBar.style.cssText = 'display:flex; gap:5px; margin-bottom:6px; align-items:center;';
const searchInp = document.createElement('input');
searchInp.type = 'text';
searchInp.id = 'ext-route-search';
searchInp.placeholder = L.searchPh;
searchInp.style.cssText = 'flex:1; padding:5px 8px; border-radius:5px; border:1px solid #cbd5e0; font-size:12px; margin:0;';
const selectAllBtn = document.createElement('button');
selectAllBtn.id = 'ext-select-all-btn';
selectAllBtn.type = 'button';
selectAllBtn.style.cssText = 'background:#4a5568; color:#fff; border:none; border-radius:5px; padding:6px 10px; font-size:11px; cursor:pointer; white-space:nowrap; margin:0; width:auto;';
selectAllBtn.textContent = L.selectAll;
filterBar.appendChild(searchInp);
filterBar.appendChild(selectAllBtn);
// صندوق الاختيار المتعدد
const multiRouteBox = document.createElement('div');
multiRouteBox.id = 'ext-multi-routes-box';
const inputsRow = document.createElement('div');
inputsRow.style.cssText = 'display:flex; gap:6px; margin-bottom:8px;';
const startCol = document.createElement('div');
startCol.style.flex = '1';
const startLbl = document.createElement('label');
startLbl.id = 'ext-from-lbl';
startLbl.style.fontSize = '11px';
startLbl.textContent = L.fromPk;
const startInp = document.createElement('input');
startInp.type = 'text';
startInp.id = 'ext-start-pk';
startInp.style.cssText = 'width:100%; padding:5px; border-radius:6px; border:1px solid #cbd5e0;';
startCol.appendChild(startLbl);
startCol.appendChild(startInp);
const endCol = document.createElement('div');
endCol.style.flex = '1';
const endLbl = document.createElement('label');
endLbl.id = 'ext-to-lbl';
endLbl.style.fontSize = '11px';
endLbl.textContent = L.toPk;
const endInp = document.createElement('input');
endInp.type = 'text';
endInp.id = 'ext-end-pk';
endInp.style.cssText = 'width:100%; padding:5px; border-radius:6px; border:1px solid #cbd5e0;';
endCol.appendChild(endLbl);
endCol.appendChild(endInp);
inputsRow.appendChild(startCol);
inputsRow.appendChild(endCol);
const addRangeBtn = document.createElement('button');
addRangeBtn.id = 'ext-add-range-btn';
addRangeBtn.type = 'button';
addRangeBtn.style.cssText = 'background:#3182ce; width:100%; margin-bottom:6px; padding:7px; color:#fff; border:none; border-radius:6px; cursor:pointer; font-weight:bold;';
addRangeBtn.textContent = L.addBtn;
const rangesListDiv = document.createElement('div');
rangesListDiv.id = 'ext-ranges-list';
rangesListDiv.style.cssText = 'max-height:110px; overflow-y:auto; margin-bottom:8px; font-size:11px;';
const btnsRow = document.createElement('div');
btnsRow.style.cssText = 'display:flex; gap:6px;';
const showTableBtn = document.createElement('button');
showTableBtn.id = 'ext-show-table-btn';
showTableBtn.type = 'button';
showTableBtn.style.cssText = 'flex:2; background:#2f855a; padding:8px; color:#fff; border:none; border-radius:6px; cursor:pointer; font-weight:bold;';
showTableBtn.textContent = L.showBtn;
const clearBtn = document.createElement('button');
clearBtn.id = 'ext-clear-btn';
clearBtn.type = 'button';
clearBtn.style.cssText = 'flex:1; background:#e53e3e; padding:8px; color:#fff; border:none; border-radius:6px; cursor:pointer;';
clearBtn.textContent = L.clearBtn;
btnsRow.appendChild(showTableBtn);
btnsRow.appendChild(clearBtn);
contentDiv.appendChild(routeLabel);
contentDiv.appendChild(filterBar);
contentDiv.appendChild(multiRouteBox);
contentDiv.appendChild(inputsRow);
contentDiv.appendChild(addRangeBtn);
contentDiv.appendChild(rangesListDiv);
contentDiv.appendChild(btnsRow);
extractorWrapper.appendChild(toggleBtn);
extractorWrapper.appendChild(contentDiv);
patrolSection.parentNode.insertBefore(extractorWrapper, patrolSection.nextSibling);
// تعبئة قائمة المسارات والبدالات
Object.keys(loadedLines).forEach(function(rId) {
const itemLbl = document.createElement('label');
itemLbl.className = 'ext-route-item';
const cb = document.createElement('input');
cb.type = 'checkbox';
cb.value = rId;
cb.className = 'ext-route-cb';
const spanTxt = document.createElement('span');
spanTxt.className = 'ext-route-text';
spanTxt.textContent = loadedLines[rId].info.name;
spanTxt.title = loadedLines[rId].info.name;
cb.addEventListener('change', function() {
if (cb.checked) fillBoundsForRouteId(rId);
});
itemLbl.appendChild(cb);
itemLbl.appendChild(spanTxt);
multiRouteBox.appendChild(itemLbl);
});
// البحث الفوري
searchInp.addEventListener('input', function() {
const q = searchInp.value.trim().toLowerCase();
multiRouteBox.querySelectorAll('.ext-route-item').forEach(function(lbl) {
const match = lbl.textContent.toLowerCase().includes(q);
lbl.style.setProperty('display', match ? 'flex' : 'none', 'important');
});
});
// زر تحديد / إلغاء الكل (للعناصر الظاهرة فقط)
selectAllBtn.addEventListener('click', function() {
const visibleItems = Array.from(multiRouteBox.querySelectorAll('.ext-route-item'))
.filter(lbl => lbl.style.display !== 'none');
const cbs = visibleItems.map(lbl => lbl.querySelector('.ext-route-cb'));
const allChecked = cbs.length > 0 && cbs.every(c => c.checked);
cbs.forEach(c => { c.checked = !allChecked; });
});
addRangeBtn.addEventListener('click', addExtractionRange);
showTableBtn.addEventListener('click', executeSignsExtraction);
clearBtn.addEventListener('click', function() {
selectedCriteriaList = [];
renderCriteriaRanges();
document.querySelectorAll('.ext-route-cb').forEach(c => { c.checked = false; });
});
createExtractionModal();
const langBtn = document.getElementById('lang-btn');
if (langBtn) {
langBtn.addEventListener('click', function() {
setTimeout(updateExtractorLanguage, 50);
});
}
}, 500);
function updateExtractorLanguage() {
const L = uiLabels[getActiveLang()];
const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
setTxt('ext-sec-title', L.secTitle);
setTxt('ext-route-lbl', L.selectRoute);
setTxt('ext-select-all-btn', L.selectAll);
setTxt('ext-from-lbl', L.fromPk);
setTxt('ext-to-lbl', L.toPk);
setTxt('ext-add-range-btn', L.addBtn);
setTxt('ext-show-table-btn', L.showBtn);
setTxt('ext-clear-btn', L.clearBtn);
setTxt('ext-export-excel-btn', L.exportWord);
setTxt('ext-print-btn', L.printPdf);
const sInp = document.getElementById('ext-route-search');
if (sInp) sInp.placeholder = L.searchPh;
}
function getCheckedRouteIds() {
return Array.from(document.querySelectorAll('.ext-route-cb:checked')).map(function(cb) {
return cb.value;
});
}

    function fillBoundsForRouteId(rId) {
        const checkedIds = getCheckedRouteIds();
        if (checkedIds.length !== 1) return; // لا يغيّر أرقامك إذا كنت تحدد عدة مسارات

        const rObj = loadedLines[rId];
        if (!rObj) return;
        const len = turf.length(rObj.line, { units: 'kilometers' });
        const startPK = rObj.info.startPK || 0;
        const endPK = Math.round((startPK + len) * 1000) / 1000;

        document.getElementById('ext-start-pk').value = formatPkDisplay(startPK).replace('PK ', '');
        document.getElementById('ext-end-pk').value = formatPkDisplay(endPK).replace('PK ', '');
    }




    function addExtractionRange() {
        const checkedIds = getCheckedRouteIds();
        if (checkedIds.length === 0) {
            alert(getActiveLang() === 'ar' ? "يرجى تحديد مسار واحد على الأقل." : "Veuillez cocher au moins un axe.");
            return false;
        }

        const customStart = parsePkValue(document.getElementById('ext-start-pk').value);
        const customEnd = parsePkValue(document.getElementById('ext-end-pk').value);
        const hasCustomRange = (!isNaN(customStart) && !isNaN(customEnd));

        const userMin = hasCustomRange ? Math.min(customStart, customEnd) : 0;
        const userMax = hasCustomRange ? Math.max(customStart, customEnd) : Infinity;

        let addedCount = 0;

        checkedIds.forEach(function(rId) {
            const rObj = loadedLines[rId];
            if (!rObj) return;

            const len = turf.length(rObj.line, { units: 'kilometers' });
            const routeStart = rObj.info.startPK || 0;
            const routeEnd = Math.round((routeStart + len) * 1000) / 1000;

            // حساب التقاطع بين النطاق الذي كتبه المستخدم وبين حدود هذا المسار
            const finalMin = hasCustomRange ? Math.max(routeStart, userMin) : routeStart;
            const finalMax = hasCustomRange ? Math.min(routeEnd, userMax) : routeEnd;

            // إذا كان النطاق المدخل يقع فعلاً ضمن هذا المسار، نضيفه بالقيم المحددة بالضبط
            if (finalMin <= finalMax) {
                const axeName = String(rObj.info.name || "").split(' - ')[0].trim().toUpperCase();
                const dirCode = rObj.info.isReverse
                    ? String(rObj.info.reverseDir || "").trim().toUpperCase()
                    : String(rObj.info.forwardDir || "").trim().toUpperCase();

                selectedCriteriaList.push({
                    routeId: rId,
                    displayName: rObj.info.name,
                    axe: axeName,
                    sens: dirCode,
                    hasReverse: rObj.info.hasReverse,
                    minPK: finalMin,
                    maxPK: finalMax
                });
                addedCount++;
            }
        });

        if (addedCount === 0 && hasCustomRange) {
            alert(getActiveLang() === 'ar'
                ? "النطاق الكيلومتري المدخل خارج حدود المسارات المحددة!"
                : "L'intervalle PK saisi est en dehors des limites des axes sélectionnés !");
            return false;
        }

        renderCriteriaRanges();
        return true;
    }





function renderCriteriaRanges() {
const container = document.getElementById('ext-ranges-list');
container.textContent = '';
selectedCriteriaList.forEach(function(item, idx) {
const row = document.createElement('div');
row.style.cssText = "display:flex; justify-content:space-between; align-items:center; background:#edf2f7; padding:4px 6px; margin-bottom:3px; border-radius:4px;";
const txt = document.createElement('span');
const b = document.createElement('b');
b.textContent = item.displayName;
txt.appendChild(b);
txt.appendChild(document.createTextNode(': ' + formatPkDisplay(item.minPK) + ' ➔ ' + formatPkDisplay(item.maxPK)));
const delBtn = document.createElement('button');
delBtn.type = 'button';
delBtn.style.cssText = "background:#e53e3e; color:#fff; border:none; border-radius:4px; padding:2px 6px; cursor:pointer; width:auto; margin:0;";
delBtn.textContent = '✕';
delBtn.onclick = function() {
selectedCriteriaList.splice(idx, 1);
renderCriteriaRanges();
};
row.appendChild(txt);
row.appendChild(delBtn);
container.appendChild(row);
});
}
function executeSignsExtraction() {
if (typeof PANNEAUX_LIST === 'undefined') return;
let rangesToSearch = selectedCriteriaList.slice();
if (rangesToSearch.length === 0) {
if (!addExtractionRange()) return;
rangesToSearch = selectedCriteriaList.slice();
selectedCriteriaList = [];
renderCriteriaRanges();
}
extractedSignsList = [];
rangesToSearch.forEach(function(criteria) {
PANNEAUX_LIST.forEach(function(sign) {
const signAxe = String(sign.axe || "A3").trim().toUpperCase();
if (signAxe !== criteria.axe) return;
const signSens = String(sign.sens || "").trim().toUpperCase();
if (criteria.hasReverse && signSens !== criteria.sens) return;
if (!criteria.hasReverse && criteria.sens && signSens && signSens !== criteria.sens) return;
const pkNum = parsePkValue(sign.pk);
if (isNaN(pkNum)) return;
if (pkNum >= criteria.minPK && pkNum <= criteria.maxPK) {
extractedSignsList.push({
axe: sign.axe || criteria.axe,
pk: formatPkDisplay(pkNum),
pkNumeric: pkNum,
sens: sign.sens || criteria.sens || "-",
nomReel: getLocalizedSignName(sign.photo),
photo: sign.photo
});
}
});
});
extractedSignsList.sort(function(a, b) {
if (a.axe !== b.axe) return a.axe.localeCompare(b.axe);
return a.pkNumeric - b.pkNumeric;
});
showExtractionModal(extractedSignsList);
}
function createExtractionModal() {
const L = uiLabels[getActiveLang()];
const modal = document.createElement('div');
modal.id = 'signs-extract-modal';
const header = document.createElement('div');
header.className = 'extract-modal-header';
const titleEl = document.createElement('b');
titleEl.id = 'ext-modal-header-title';
titleEl.style.fontSize = '15px';
const actionsDiv = document.createElement('div');
actionsDiv.className = 'no-print';
actionsDiv.style.cssText = 'display:flex; gap:8px;';
const wordBtn = document.createElement('button');
wordBtn.id = 'ext-export-excel-btn';
wordBtn.type = 'button';
wordBtn.style.cssText = 'background:#38a169; color:#fff; border:none; padding:6px 12px; border-radius:6px; cursor:pointer; font-weight:bold; width:auto; margin:0;';
wordBtn.textContent = L.exportWord;
const printBtn = document.createElement('button');
printBtn.id = 'ext-print-btn';
printBtn.type = 'button';
printBtn.style.cssText = 'background:#3182ce; color:#fff; border:none; padding:6px 12px; border-radius:6px; cursor:pointer; font-weight:bold; width:auto; margin:0;';
printBtn.textContent = L.printPdf;
const closeBtn = document.createElement('button');
closeBtn.id = 'ext-close-modal-btn';
closeBtn.type = 'button';
closeBtn.style.cssText = 'background:#e53e3e; color:#fff; border:none; padding:6px 10px; border-radius:6px; cursor:pointer; font-weight:bold; width:auto; margin:0;';
closeBtn.textContent = '✕';
actionsDiv.appendChild(wordBtn);
actionsDiv.appendChild(printBtn);
actionsDiv.appendChild(closeBtn);
header.appendChild(titleEl);
header.appendChild(actionsDiv);
const body = document.createElement('div');
body.className = 'extract-modal-body';
const table = document.createElement('table');
table.className = 'extract-table';
const thead = document.createElement('thead');
thead.id = 'ext-table-thead';
const tbody = document.createElement('tbody');
tbody.id = 'ext-table-tbody';
table.appendChild(thead);
table.appendChild(tbody);
body.appendChild(table);
modal.appendChild(header);
modal.appendChild(body);
document.body.appendChild(modal);
closeBtn.addEventListener('click', function() { modal.style.display = 'none'; });
printBtn.addEventListener('click', function() { window.print(); });
wordBtn.addEventListener('click', exportExtractedSignsWithImagesToWord);
}
function showExtractionModal(rows) {
const lang = getActiveLang();
const L = uiLabels[lang];
const headerTitle = document.getElementById('ext-modal-header-title');
headerTitle.textContent = L.modalTitle + ' (' + rows.length + ' ' + L.signsUnit + ')';
const thead = document.getElementById('ext-table-thead');
thead.textContent = '';
const trHead = document.createElement('tr');
['#', L.colAxe, L.colPk, L.colSens, L.colNom, L.colPhoto].forEach(function(colText) {
const th = document.createElement('th');
th.textContent = colText;
trHead.appendChild(th);
});
thead.appendChild(trHead);
const tbody = document.getElementById('ext-table-tbody');
tbody.textContent = '';
if (rows.length === 0) {
const tr = document.createElement('tr');
const td = document.createElement('td');
td.colSpan = 6;
td.style.padding = '20px';
td.style.color = '#718096';
td.textContent = L.emptyMsg;
tr.appendChild(td);
tbody.appendChild(tr);
} else {
rows.forEach(function(item, index) {
const tr = document.createElement('tr');
const tdNum = document.createElement('td');
tdNum.textContent = index + 1;
const tdAxe = document.createElement('td');
const bAxe = document.createElement('b');
bAxe.textContent = item.axe;
tdAxe.appendChild(bAxe);
const tdPk = document.createElement('td');
tdPk.setAttribute('dir', 'ltr');
const bPk = document.createElement('b');
bPk.textContent = item.pk;
tdPk.appendChild(bPk);
const tdSens = document.createElement('td');
const badge = document.createElement('span');
badge.style.cssText = 'background:#ebf8ff; color:#2b6cb0; padding:2px 6px; border-radius:4px; font-weight:bold;';
badge.textContent = item.sens;
tdSens.appendChild(badge);
const tdNom = document.createElement('td');
tdNom.style.textAlign = (lang === 'ar') ? 'right' : 'left';
tdNom.textContent = getLocalizedSignName(item.photo);
const tdImg = document.createElement('td');
const img = document.createElement('img');
img.src = 'panneaux/' + encodeURIComponent(item.photo);
img.alt = item.photo;
tdImg.appendChild(img);
tr.appendChild(tdNum);
tr.appendChild(tdAxe);
tr.appendChild(tdPk);
tr.appendChild(tdSens);
tr.appendChild(tdNom);
tr.appendChild(tdImg);
tbody.appendChild(tr);
});
}
document.getElementById('signs-extract-modal').style.display = 'flex';
}
    const exportedImageCache = {};

    function getImageBufferBase64(imgUrl) {
        if (exportedImageCache[imgUrl]) {
            return Promise.resolve(exportedImageCache[imgUrl]);
        }

        return new Promise(function(resolve) {
            const img = new Image();
            img.crossOrigin = 'Anonymous';
            img.onload = function() {
                const natW = img.naturalWidth || 150;
                const natH = img.naturalHeight || 150;

                // تقليص الأبعاد الكبيرة إلى سقف 200 بكسل (كافٍ جداً للطباعة عالية الدقة)
                const maxProcessDim = 200;
                let procW = natW;
                let procH = natH;
                if (procW > maxProcessDim || procH > maxProcessDim) {
                    if (procW > procH) {
                        procH = Math.round((procH * maxProcessDim) / procW);
                        procW = maxProcessDim;
                    } else {
                        procW = Math.round((procW * maxProcessDim) / procH);
                        procH = maxProcessDim;
                    }
                }

                const canvas = document.createElement('canvas');
                canvas.width = procW;
                canvas.height = procH;
                const ctx = canvas.getContext('2d');
                // خلفية بيضاء لمنع تحول الشفافية إلى لون أسود عند التصدير بصيغة JPEG
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, procW, procH);
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
                ctx.drawImage(img, 0, 0, procW, procH);

                // أبعاد العرض داخل خلية Word
                const displayMax = 48;
                let dispW = procW;
                let dispH = procH;
                if (dispW > dispH) {
                    dispH = Math.round((dispH * displayMax) / dispW);
                    dispW = displayMax;
                } else {
                    dispW = Math.round((dispW * displayMax) / dispH);
                    dispH = displayMax;
                }

                try {
                    const result = {
                        src: canvas.toDataURL('image/jpeg', 0.85),
                        width: dispW,
                        height: dispH
                    };
                    exportedImageCache[imgUrl] = result;
                    resolve(result);
                } catch (e) {
                    resolve({ src: imgUrl, width: dispW, height: dispH });
                }
            };
            img.onerror = function() { resolve({ src: imgUrl, width: 42, height: 42 }); };
            img.src = imgUrl;
        });
    }

    async function exportExtractedSignsWithImagesToWord() {
        if (extractedSignsList.length === 0) return;

        const btn = document.getElementById('ext-export-excel-btn');
        const oldText = btn ? btn.textContent : '';
        if (btn) {
            btn.textContent = '⏳ ...';
            btn.disabled = true;
        }

        try {
            const lang = getActiveLang();
            const L = uiLabels[lang];
            const dirAttr = (lang === 'ar') ? 'rtl' : 'ltr';
            const textAlign = (lang === 'ar') ? 'right' : 'left';
            const baseUrl = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1);

            const wrapper = document.createElement('div');

            const h2 = document.createElement('h2');
            h2.style.cssText = 'text-align:center; color:#1a365d; font-family:Arial, sans-serif;';
            h2.textContent = L.modalTitle + ' (' + extractedSignsList.length + ' ' + L.signsUnit + ')';
            wrapper.appendChild(h2);

            const table = document.createElement('table');
            table.setAttribute('border', '1');
            table.style.cssText = 'width:100%; border-collapse:collapse; font-family:Arial, sans-serif; font-size:10.5pt; direction:' + dirAttr + ';';

            const thead = document.createElement('thead');
            const headRow = document.createElement('tr');
            const headers = [
                { text: 'N°', w: '6%' },
                { text: L.colAxe, w: '14%' },
                { text: L.colPk, w: '16%' },
                { text: L.colSens, w: '10%' },
                { text: L.colNom, w: '40%' },
                { text: L.colPhoto, w: '14%' }
            ];
            headers.forEach(function(h) {
                const th = document.createElement('th');
                th.style.cssText = 'background-color:#1a365d; color:#ffffff; border:1px solid #000; padding:8px; width:' + h.w + '; white-space:nowrap;';
                th.textContent = h.text;
                headRow.appendChild(th);
            });
            thead.appendChild(headRow);
            table.appendChild(thead);

            const tbody = document.createElement('tbody');

            for (let i = 0; i < extractedSignsList.length; i++) {
                const item = extractedSignsList[i];
                const currentNomReel = getLocalizedSignName(item.photo);
                const fullImgUrl = baseUrl + 'panneaux/' + encodeURIComponent(item.photo);
                const imgData = await getImageBufferBase64(fullImgUrl);

                const tr = document.createElement('tr');

                const tdNum = document.createElement('td');
                tdNum.style.cssText = 'border:1px solid #000; padding:6px; text-align:center; vertical-align:middle;';
                tdNum.textContent = String(i + 1);

                const tdAxe = document.createElement('td');
                tdAxe.style.cssText = 'border:1px solid #000; padding:6px; text-align:center; font-weight:bold; vertical-align:middle; white-space:nowrap;';
                tdAxe.textContent = item.axe;

                const tdPk = document.createElement('td');
                tdPk.setAttribute('dir', 'ltr');
                tdPk.style.cssText = 'border:1px solid #000; padding:6px; text-align:center; font-weight:bold; vertical-align:middle; white-space:nowrap;';
                tdPk.textContent = item.pk;

                const tdSens = document.createElement('td');
                tdSens.style.cssText = 'border:1px solid #000; padding:6px; text-align:center; font-weight:bold; vertical-align:middle; white-space:nowrap;';
                tdSens.textContent = item.sens;

                const tdNom = document.createElement('td');
                tdNom.style.cssText = 'border:1px solid #000; padding:6px; text-align:' + textAlign + '; vertical-align:middle;';
                tdNom.textContent = currentNomReel;

                const tdPhoto = document.createElement('td');
                tdPhoto.style.cssText = 'border:1px solid #000; padding:4px; text-align:center; vertical-align:middle;';
                const img = document.createElement('img');
                img.setAttribute('src', imgData.src);
                img.setAttribute('width', String(imgData.width));
                img.setAttribute('height', String(imgData.height));
                tdPhoto.appendChild(img);

                tr.appendChild(tdNum);
                tr.appendChild(tdAxe);
                tr.appendChild(tdPk);
                tr.appendChild(tdSens);
                tr.appendChild(tdNom);
                tr.appendChild(tdPhoto);
                tbody.appendChild(tr);
            }

            table.appendChild(tbody);
            wrapper.appendChild(table);

            const wordHtml =
                '\uFEFF<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://w3.org">' +
                '<head><meta charset="utf-8"><title>Signalisation</title></head>' +
                '<body dir="' + dirAttr + '">' + wrapper.innerHTML + '</body></html>';

            const blob = new Blob([wordHtml], { type: 'application/msword;charset=utf-8' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'Signalisation_' + lang.toUpperCase() + '.doc';
            link.click();

        } catch (err) {
            alert("خطأ أثناء إنشاء ملف Word: " + err.message);
        } finally {
            if (btn) {
                btn.textContent = oldText;
                btn.disabled = false;
            }
        }
    }





})();