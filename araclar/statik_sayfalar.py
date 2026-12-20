#!/usr/bin/env python3
"""Ürün ve kategori sayfalarını statik olarak üretir (SEO için).

GitHub Pages tek sayfa uygulamada bilinmeyen adresleri 404.html ile
404 durum koduyla sunar. Bu betik her ürün ve kategori için
<adres>/index.html dosyası yazar; böylece sayfalar 200 koduyla,
kendi başlık ve açıklamasıyla açılır. Ayrıca sitemap.xml üretir.

veri.json değiştiğinde repo kökünde çalıştırın:
    python3 araclar/statik_sayfalar.py
"""
import datetime
import html
import json
import os
import re
import shutil

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://izdukkani.com"
UCRETSIZ_KARGO = 1000  # TL ve üzeri ücretsiz kargo
KARGO_UCRETI = "60"  # TL, 1000 TL altı
T = "https://tempromosyon.com/catalog/stokkart/560x694/"

SABIT = {
    "urunler": ("Tüm Ürünler | İz Dükkanı", "İsim ve logo kazımalı tüm ürünler: termos, kalem seti, ajanda, powerbank ve kurumsal hediyeler."),
    "yeni-urunler": ("Yeni Eklenenler | İz Dükkanı", "Kataloğa son eklenen kişiye özel hediye ve promosyon ürünleri."),
    "yilbasi": ("Yılbaşı Hediyeleri | İz Dükkanı", "İsim ve logo kazımalı yılbaşı hediyeleri. Anneye, babaya, öğretmene, ekibe."),
    "egitim": ("Eğitim Materyalleri: CG Akademi EKYS 2027 | İz Dükkanı", "CG Akademi EKYS 2027 hazırlık materyalleri: tam set, deneme seti, konu özetleri, genel kültür notları ve ücretsiz çıkmış sorular."),
    "iletisim": ("İletişim | İz Dükkanı", "İz Dükkanı iletişim: WhatsApp 0506 912 83 80, Instagram @izdukkani."),
}


def gorsel(u):
    return T + u[1:] if u.startswith("~") else u


def sayfa(sablon, yol, baslik, aciklama, resim=None, icerik=None, jsonld=None):
    s = sablon
    b, a = html.escape(baslik), html.escape(aciklama)
    url = SITE + yol
    s = re.sub(r"<title>.*?</title>", "<title>%s</title>" % b, s, count=1)
    s = re.sub(r'(<meta name="description" content=")[^"]*', r"\g<1>" + a.replace("\\", "\\\\"), s, count=1)
    s = re.sub(r'(<link rel="canonical" href=")[^"]*', r"\g<1>" + url, s, count=1)
    s = re.sub(r'(<meta property="og:title" content=")[^"]*', r"\g<1>" + b.replace("\\", "\\\\"), s, count=1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*', r"\g<1>" + a.replace("\\", "\\\\"), s, count=1)
    if resim:
        s = re.sub(r'(<meta property="og:image" content=")[^"]*', r"\g<1>" + html.escape(resim), s, count=1)
    if icerik:
        s = s.replace('<div id="uygulama"><div class="kap bolum ilk"><p>Yükleniyor…</p></div></div>',
                      '<div id="uygulama"><div class="kap bolum ilk">%s</div></div>' % icerik, 1)
    if jsonld:
        s = s.replace("</head>", '<script type="application/ld+json">%s</script>\n</head>' % json.dumps(jsonld, ensure_ascii=False).replace("</", "<\\/"), 1)
    hedef = os.path.join(KOK, yol.strip("/"), "index.html")
    os.makedirs(os.path.dirname(hedef), exist_ok=True)
    with open(hedef, "w", encoding="utf-8") as f:
        f.write(s)
    return url


def main():
    with open(os.path.join(KOK, "index.html"), encoding="utf-8") as f:
        sablon = f.read()
    with open(os.path.join(KOK, "assets", "veri.json"), encoding="utf-8") as f:
        V = json.load(f)

    for d in ("urun", "kategori"):
        shutil.rmtree(os.path.join(KOK, d), ignore_errors=True)

    urller = [SITE + "/"]
    for slug, (b, a) in SABIT.items():
        urller.append(sayfa(sablon, "/%s/" % slug, b, a, icerik="<h1>%s</h1><p>%s</p>" % (html.escape(b.split(" | ")[0]), html.escape(a))))

    sayac = {}
    for p in V["p"]:
        for c in (p[6], p[7]):
            sayac[c] = sayac.get(c, 0) + 1

    kategoriler = []
    for ust in V["tree"]:
        kategoriler.append(ust[:2])
        kategoriler.extend(x for x in ust[2] if x[1] != ust[1])
    for ad, slug in kategoriler:
        n = sayac.get(ad, 0)
        b = "%s | İz Dükkanı" % ad
        a = "%s — isim ve logo kazımalı, %d ürün." % (ad, n)
        urller.append(sayfa(sablon, "/kategori/%s/" % slug, b, a,
                            icerik="<h1>%s</h1><p>%s</p>" % (html.escape(ad), html.escape(a))))

    for p in V["p"]:
        slug, kod, ad, fiyat, resimler, info = p[0], p[2], p[3], p[4], p[5], p[8]
        b = "%s (%s) – İsim/Logo Kazımalı | İz Dükkanı" % (ad, kod)
        a = "%s — ürün kodu %s. İsim ve logo kazıma ile kişiye özel." % (ad, kod)
        if info:
            a += " " + ", ".join(info[:3]) + "."
        resim = gorsel(resimler[0]) if resimler else None
        icerik = "<h1>%s</h1><p>Ürün kodu: %s</p>" % (html.escape(ad), html.escape(kod))
        if info:
            icerik += "<ul>%s</ul>" % "".join("<li>%s</li>" % html.escape(i) for i in info)
        jsonld = None
        if fiyat:
            stok = sum(int(x[1]) for yer in p[9] for x in yer[1] if str(x[1]).isdigit())
            jsonld = {
                "@context": "https://schema.org",
                "@type": "Product",
                "name": ad,
                "sku": kod,
                "description": a,
                "image": [gorsel(r) for r in resimler] or [SITE + "/assets/logo.png"],
                "url": SITE + "/urun/%s/" % slug,
                "offers": {
                    "@type": "Offer",
                    "url": SITE + "/urun/%s/" % slug,
                    "price": fiyat,
                    "priceCurrency": "TRY",
                    "availability": "https://schema.org/InStock" if stok > 0 else "https://schema.org/BackOrder",
                    "itemCondition": "https://schema.org/NewCondition",
                    "seller": {"@type": "Organization", "name": "İz Dükkanı"},
                    "hasMerchantReturnPolicy": {
                        "@type": "MerchantReturnPolicy",
                        "applicableCountry": "TR",
                        "returnPolicyCategory": "https://schema.org/MerchantReturnNotPermitted",
                    },
                },
            }
        if jsonld:
            ucret = "0" if float(fiyat) >= UCRETSIZ_KARGO else KARGO_UCRETI
            jsonld["offers"]["shippingDetails"] = {
                "@type": "OfferShippingDetails",
                "shippingRate": {"@type": "MonetaryAmount", "value": ucret, "currency": "TRY"},
                "shippingDestination": {"@type": "DefinedRegion", "addressCountry": "TR"},
                "deliveryTime": {
                    "@type": "ShippingDeliveryTime",
                    "handlingTime": {"@type": "QuantitativeValue", "minValue": 0, "maxValue": 0, "unitCode": "DAY"},
                    "transitTime": {"@type": "QuantitativeValue", "minValue": 1, "maxValue": 3, "unitCode": "DAY"},
                },
            }
        urller.append(sayfa(sablon, "/urun/%s/" % slug, b, a, resim, icerik, jsonld))

    bugun = datetime.date.today().isoformat()
    with open(os.path.join(KOK, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
        for u in urller:
            f.write("<url><loc>%s</loc><lastmod>%s</lastmod></url>\n" % (html.escape(u), bugun))
        f.write("</urlset>\n")
    print(len(urller), "adres yazıldı")


if __name__ == "__main__":
    main()
