# Фотографии товаров

Положите фото товара в папку с его `slug`, например:

```
public/images/products/futbolka-muiz/1.webp   ← основное
public/images/products/futbolka-muiz/2.webp   ← показывается при наведении в каталоге
public/images/products/futbolka-muiz/3.webp
```

И укажите пути в `src/data/products.ts`:

```ts
images: ['/images/products/futbolka-muiz/1.webp', '/images/products/futbolka-muiz/2.webp'],
```

Как только у товара есть `images`, временная иллюстрация автоматически заменяется фото.

Рекомендации: WebP, пропорции 4:5, ~1600×2000 px, до 300 КБ, естественный свет, однотонный тёплый фон.
