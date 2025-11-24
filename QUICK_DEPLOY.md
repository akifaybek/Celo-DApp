# ⚡ Quick Deploy Guide

## 🚀 Hızlı Adımlar

### 1. .env Dosyası Oluştur

```bash
cp .env.example .env
```

Sonra `.env` dosyasını aç ve şunu ekle:
```env
PRIVATE_KEY=0xSeninPrivateKeyBuraya
```

⚠️ **ÖNEMLİ:** Test wallet kullan! Ana wallet'ını kullanma!

### 2. Testnet CELO Al

1. [Celo Faucet](https://faucet.celo.org/) adresine git
2. Wallet adresini gir: `0xafcc5541d2dd3821a9ff24bbe8ce205cce95a2dc`
3. Testnet CELO iste
4. Biraz bekle (1-2 dakika)

### 3. Contract'ı Deploy Et

```bash
# Önce compile et
npm run compile

# Sonra deploy et
npm run deploy:alfajores
```

Çıktıda şöyle bir adres göreceksin:
```
ClaimToken deployed to: 0x1234567890abcdef...
```

**Bu adresi kopyala!**

### 4. Frontend'e Adresi Ekle

1. `src/components/TokenClaimer.jsx` dosyasını aç
2. 8. satırı bul:
   ```javascript
   const CLAIM_TOKEN_ADDRESS = '0x0000000000000000000000000000000000000000'
   ```
3. Şununla değiştir:
   ```javascript
   const CLAIM_TOKEN_ADDRESS = '0x1234567890abcdef...' // Deploy ettiğin adres
   ```
4. Kaydet

### 5. Test Et!

```bash
npm run dev
```

- Wallet'ı bağla
- "Claim 10 Tokens" butonuna tıkla
- Transaction'ı onayla
- Token'ları al! 🎉

---

## ❓ Sorun mu var?

**"Insufficient funds" hatası:**
- Faucet'ten daha fazla CELO al

**"Contract not deployed yet" uyarısı:**
- Contract address'i doğru ekledin mi kontrol et

**Transaction başarısız:**
- Alfajores testnet'te olduğundan emin ol
- Yeterli CELO var mı kontrol et

