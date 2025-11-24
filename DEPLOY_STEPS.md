# 🚀 Deploy ve Adres Ekleme - Adım Adım Rehber

## 📋 İhtiyacımız Olanlar

### 1. Test Wallet (MetaMask)
- Alfajores testnet'e bağlı bir test wallet
- Test wallet'ın private key'i (sadece test için!)

### 2. Testnet CELO
- Faucet'ten alınmış testnet CELO (gas fee için)

### 3. Contract Kodu
- ✅ Zaten hazır: `contracts/ClaimToken.sol`

---

## 🎯 Yöntem 1: Remix IDE ile Deploy (EN KOLAY)

### Adım 1: Remix'e Git
1. Tarayıcıda aç: https://remix.ethereum.org
2. Yeni bir workspace oluştur (opsiyonel)

### Adım 2: Contract'ı Yükle
1. Sol menüden "contracts" klasörüne git
2. Yeni dosya oluştur: `ClaimToken.sol`
3. `contracts/ClaimToken.sol` dosyasının içeriğini kopyala
4. Remix'teki dosyaya yapıştır

### Adım 3: OpenZeppelin Kütüphanesini Ekle
1. Remix'te "File Explorer" sekmesinde
2. "contracts" klasörüne sağ tıkla → "New Folder" → `@openzeppelin`
3. İçine `contracts` klasörü oluştur
4. OpenZeppelin'in ERC20 ve Ownable contract'larını ekle
   - Veya daha kolay: Remix'in "Solidity Compiler" sekmesinde "Auto compile" aç
   - Import'ları düzelt (Remix otomatik çözer)

### Adım 4: Compile Et
1. Sol menüden "Solidity Compiler" sekmesine git
2. Compiler version: `0.8.20` seç
3. "Compile ClaimToken.sol" butonuna tıkla
4. Yeşil tik görürsen başarılı! ✅

### Adım 5: Deploy Et
1. "Deploy & Run Transactions" sekmesine git
2. Environment: **"Injected Provider - MetaMask"** seç
3. MetaMask'ta Alfajores testnet'e bağlı olduğundan emin ol
4. Contract: "ClaimToken" seç
5. "Deploy" butonuna tıkla
6. MetaMask'ta transaction'ı onayla
7. Başarılı olunca deployed contract'ın **address'ini kopyala** (0x ile başlayan uzun string)

### Adım 6: Frontend'e Adresi Ekle
1. `src/components/TokenClaimer.jsx` dosyasını aç
2. 8. satırı bul:
   ```javascript
   const CLAIM_TOKEN_ADDRESS = '0x0000000000000000000000000000000000000000'
   ```
3. Deploy ettiğin address ile değiştir:
   ```javascript
   const CLAIM_TOKEN_ADDRESS = '0x1234567890abcdef...' // Senin deployed address
   ```
4. Dosyayı kaydet

### Adım 7: Test Et!
```bash
npm run dev
```
- Wallet'ı bağla
- "Claim 10 Tokens" butonuna tıkla
- Çalışıyor mu kontrol et! 🎉

---

## 🎯 Yöntem 2: Hardhat ile Deploy (Eğer Hardhat çalışırsa)

### Önce Hardhat'ı Düzelt
```bash
npx hardhat init
# JavaScript seç (TypeScript değil)
# Sonra config dosyasını güncelle
```

### Sonra Deploy Et
1. `.env` dosyasına PRIVATE_KEY ekle
2. `npm run compile`
3. `npm run deploy:alfajores`
4. Çıkan address'i frontend'e ekle

---

## 📝 Bana Göndermen Gerekenler

Eğer ben deploy edeceksem, şunlara ihtiyacım var:

1. **PRIVATE_KEY** (test wallet'ın)
   - MetaMask → Account Details → Show Private Key
   - ⚠️ SADECE TEST WALLET! Ana wallet değil!

2. **Wallet Address** (test wallet'ın)
   - Faucet'ten CELO almak için gerekli

3. **CELOSCAN_API_KEY** (opsiyonel)
   - Contract verification için

---

## ⚠️ ÖNEMLİ GÜVENLİK UYARILARI

- ❌ ASLA ana wallet'ının private key'ini paylaşma!
- ✅ Sadece test wallet kullan
- ✅ Test wallet'ında minimum CELO olsun
- ✅ Deploy sonrası private key'i güvenli tut

---

## 🎯 Hızlı Başlangıç

**En kolay yol:**
1. Remix IDE kullan (yukarıdaki Yöntem 1)
2. MetaMask ile deploy et
3. Address'i frontend'e ekle
4. Test et!

**Toplam süre:** ~10 dakika

---

Hangi yöntemi tercih ediyorsun? Remix mi yoksa Hardhat mı?

