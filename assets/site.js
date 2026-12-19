/* Protek Cam Filmi — menü, m² hesaplama motoru, galeri, dönüşüm ölçümü */
(function () {
  "use strict";
  var d = document;

  /* ---- mobil menü ---- */
  var ac = d.querySelector(".menu-ac"), menu = d.querySelector(".menu");
  if (ac && menu) {
    ac.addEventListener("click", function () {
      var bas = d.querySelector(".bas");
      if (bas) menu.style.top = Math.round(bas.getBoundingClientRect().bottom) + "px";
      var a = menu.classList.toggle("acik");
      ac.setAttribute("aria-expanded", a ? "true" : "false");
      d.body.style.overflow = a ? "hidden" : "";
    });
  }
  d.querySelectorAll(".alt-ac").forEach(function (b) {
    b.addEventListener("click", function () {
      var li = b.parentNode, a = li.classList.toggle("acik");
      b.setAttribute("aria-expanded", a ? "true" : "false");
    });
  });

  /* ---- m² hesaplama motoru ---- */
  function sayi(v) { v = String(v || "").replace(",", "."); var n = parseFloat(v); return isFinite(n) && n > 0 ? n : 0; }
  function tr(n, k) { return n.toLocaleString("tr-TR", { minimumFractionDigits: k, maximumFractionDigits: k }); }

  d.querySelectorAll("[data-hesap]").forEach(function (kutu, ki) {
    var satirlar = kutu.querySelector("[data-satirlar]");
    var rulo = kutu.querySelector("[data-rulo]"), fire = kutu.querySelector("[data-fire]");
    var cikti = {
      net: kutu.querySelector("[data-net]"), fireli: kutu.querySelector("[data-fireli]"),
      metre: kutu.querySelector("[data-metre]"), adet: kutu.querySelector("[data-adet]")
    };
    var wa = kutu.querySelector("[data-hesap-wa]");
    var olculdu = false;

    function satirEkle(en, boy, adet) {
      var n = satirlar.children.length + 1, id = "hm" + ki + "-" + Date.now() + n;
      var s = d.createElement("div");
      s.className = "hm-satir";
      s.innerHTML =
        '<label for="' + id + 'e">Cam eni (cm)<input id="' + id + 'e" inputmode="decimal" placeholder="örn. 120" data-en></label>' +
        '<label for="' + id + 'b">Cam boyu (cm)<input id="' + id + 'b" inputmode="decimal" placeholder="örn. 150" data-boy></label>' +
        '<label for="' + id + 'a">Adet<input id="' + id + 'a" inputmode="numeric" value="1" data-adet-g></label>' +
        '<button type="button" class="hm-sil" aria-label="Bu ölçüyü sil">×</button>';
      if (en) s.querySelector("[data-en]").value = en;
      if (boy) s.querySelector("[data-boy]").value = boy;
      if (adet) s.querySelector("[data-adet-g]").value = adet;
      s.querySelector(".hm-sil").addEventListener("click", function () { s.remove(); hesapla(); silDurum(); });
      satirlar.appendChild(s);
      silDurum();
    }
    function silDurum() {
      var b = satirlar.querySelectorAll(".hm-sil");
      b.forEach(function (x) { x.disabled = b.length < 2; });
    }
    function hesapla() {
      var R = sayi(rulo.value) || 152, F = (parseFloat(fire.value) || 0) / 100;
      var net = 0, metre = 0, adetT = 0, satir = [];
      satirlar.querySelectorAll(".hm-satir").forEach(function (s) {
        var en = sayi(s.querySelector("[data-en]").value), boy = sayi(s.querySelector("[data-boy]").value);
        var ad = Math.max(0, Math.round(sayi(s.querySelector("[data-adet-g]").value)));
        if (!en || !boy || !ad) return;
        net += (en * boy / 10000) * ad;
        // En verimli kesim yönü: şerit sayısı × şerit boyu (kenar payı 2 cm)
        var a = Math.ceil((en + 2) / R) * (boy + 2), b = Math.ceil((boy + 2) / R) * (en + 2);
        metre += (Math.min(a, b) / 100) * ad;
        adetT += ad;
        satir.push(en + "x" + boy + " cm × " + ad);
      });
      var fireli = net * (1 + F), metreF = metre * (1 + F);
      cikti.net.textContent = tr(net, 2) + " m²";
      cikti.fireli.textContent = tr(fireli, 2) + " m²";
      cikti.metre.textContent = tr(metreF, 2) + " m";
      cikti.adet.textContent = String(adetT);
      if (wa) {
        var msg = "Merhaba, cam filmi için fiyat almak istiyorum.\nÖlçüler: " + (satir.join(", ") || "-") +
          "\nNet alan: " + tr(net, 2) + " m², fireli: " + tr(fireli, 2) + " m² (rulo " + R + " cm, " + tr(metreF, 2) + " m)\nSayfa: " + location.pathname;
        wa.href = "https://wa.me/" + (wa.href.match(/wa\.me\/(\d+)/) || [0, ""])[1] + "?text=" + encodeURIComponent(msg);
      }
      if (net > 0 && !olculdu) { olculdu = true; olay("m2_hesaplama", { deger: Math.round(fireli) }); }
    }
    satirEkle(); satirEkle();
    kutu.querySelector("[data-ekle]").addEventListener("click", function () { satirEkle(); });
    kutu.addEventListener("input", hesapla);
    kutu.addEventListener("change", hesapla);
    hesapla();
  });

  /* ---- hızlı teklif formu → WhatsApp mesajı (veri sitede saklanmaz) ---- */
  d.querySelectorAll("[data-teklif-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var g = function (n) { var x = f.elements[n]; return x ? String(x.value || "").trim() : ""; };
      var satir = ["Merhaba, cam filmi için teklif almak istiyorum."];
      if (g("ad")) satir.push("Ad: " + g("ad"));
      if (g("tel")) satir.push("Telefon: " + g("tel"));
      if (g("ilce")) satir.push("İlçe: " + g("ilce"));
      if (g("film")) satir.push("Film türü: " + g("film"));
      if (g("not")) satir.push("Not: " + g("not"));
      var no = (d.querySelector('a[href*="wa.me/"]') || { href: "" }).href.match(/wa\.me\/(\d+)/);
      var url = "https://wa.me/" + (no ? no[1] : "") + "?text=" + encodeURIComponent(satir.join("\n"));
      // Telefon yalnız onay kutusu işaretliyse ölçüme verilir; Google etiketi göndermeden önce özetler (SHA-256).
      var rakam = g("tel").replace(/\D/g, "").replace(/^0+/, "").replace(/^90(?=\d{10}$)/, "");
      var onay = f.elements.olcum_onay;
      if (onay && onay.checked && /^[2-5]\d{9}$/.test(rakam) && typeof window.gtag === "function")
        window.gtag("set", "user_data", { phone_number: "+90" + rakam });
      olay("whatsapp_tiklama", { link_url: "wa.me", kaynak: "teklif_formu" }); gtmOlay("pcf_whatsapp");
      window.open(url, "_blank", "noopener");
    });
  });

  /* ---- galeri ışık kutusu ---- */
  d.querySelectorAll(".galeri-oge").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var k = d.createElement("div");
      k.className = "isik";
      k.innerHTML = '<img src="' + a.getAttribute("href") + '" alt="">';
      k.addEventListener("click", function () { k.remove(); });
      d.body.appendChild(k);
    });
  });

  /* ---- ölçüm: telefon ve WhatsApp tıklamaları (yalnız gerçek, görünür bağlantılar) ---- */
  function olay(ad, p) { if (typeof window.gtag === "function") window.gtag("event", ad, p || {}); }
  /* Ads dönüşümleri Tag Manager'da (GTM-KP4KT3GM): pcf_telefon ve pcf_whatsapp olayları.
     Reklamdan gelende AntiClick yüklüyse olay yalnız temiz ziyaretçide gönderilir. */
  function gtmOlay(ad) {
    var gonder = function () { (window.dataLayer = window.dataLayer || []).push({ event: ad }); };
    var ac = window.AntiClick;
    if (ac && typeof ac.onClean === "function") ac.onClean(gonder); else gonder();
  }
  d.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href");
    if (/^tel:/i.test(h)) { olay("telefon_tiklama", { link_url: h }); gtmOlay("pcf_telefon"); }
    else if (/wa\.me|whatsapp/i.test(h)) { olay("whatsapp_tiklama", { link_url: "wa.me" }); gtmOlay("pcf_whatsapp"); }
  }, true);
})();
