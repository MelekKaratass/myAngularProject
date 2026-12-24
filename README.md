# Northwind

Northwind ürün kataloğunu görüntülemek ve yönetmek için geliştirilmiş Angular arayüzü. Ürünler ve kategoriler herkese açık olarak listelenir; ekleme ve silme işlemleri oturum açmış kullanıcılarla sınırlıdır.

## Ekran görüntüleri

### Ürün kataloğu

![Northwind ürün kataloğu](screenshots/catalog.png)

### Giriş

![Northwind giriş ekranı](screenshots/login.png)

### Kayıt

![Northwind kayıt ekranı](screenshots/register.png)

## Özellikler

- Ürünleri listeleme, arama ve kategoriye göre filtreleme
- Kategorileri listeleme
- Alışveriş sepeti
- JWT ile giriş ve kayıt
- Oturum açan kullanıcılar için ürün/kategori ekleme ve silme
- Korumalı ürün ekleme sayfası ve oturum kapatma

## Kullanılan teknolojiler

- **Angular 21** ve **TypeScript**
- **RxJS** ve Angular HttpClient
- **Angular Router**, reactive forms ve functional HTTP interceptor
- **Bootstrap 5** ve **ngx-toastr**
- **ASP.NET Core Web API** backend ve JWT kimlik doğrulaması

## Gereksinimler

- Angular CLI 21 ile uyumlu Node.js ve npm
- Northwind Web API backend'inin çalışıyor olması

Geliştirme proxy'si `proxy.conf.json` dosyasında `/api` isteklerini `https://localhost:7054` adresine yönlendirir. Backend farklı bir adreste çalışıyorsa bu dosyadaki `target` değerini güncelleyin. `secure: false` yerel geliştirme sertifikası içindir.

## Kurulum ve çalıştırma

```bash
npm install
npm start
```

Uygulama varsayılan olarak [http://localhost:4200](http://localhost:4200) adresinde açılır.

## Yararlı komutlar

```bash
npm run build
npm test
```
