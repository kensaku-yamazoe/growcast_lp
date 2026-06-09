# GrowCast LP

GrowCastのブランド認知を目的とした、静的LPプロトタイプです。

## Concept

**偶然の一匹を、次の必然へ。**

GrowCastは、釣果ログ・検証カード・パターンカード・振り返りを通じて、感覚だけだった釣りを言語化し、判断を育てるフィッシングインテリジェンスです。

## Files

```txt
index.html
assets/
  css/style.css
  js/main.js
  images/placeholders/
```

## Preview

ローカルサーバーを起動してください。

```bash
python3 -m http.server 8080
```

ブラウザで `http://localhost:8080` を開きます。

## Tech

- Semantic HTML
- CSS Variables / Responsive CSS
- GSAP 3.12.5
- ScrollTrigger
- `prefers-reduced-motion`対応

## Notes

- GSAPはCDNから読み込みます。
- CTAのメールアドレスは仮のため、本番時に差し替えてください。
- 現在は画像素材なしでも成立する抽象ビジュアルを使用しています。

## Responsive behavior

The prototype includes a dedicated mobile composition for widths around 375px. Mobile avoids pinned horizontal scrolling, converts analysis cards into a vertical narrative, supports safe-area insets, and reduces parallax intensity for touch devices.
