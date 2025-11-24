# 🚀 Remix IDE ile Deploy - Detaylı Rehber

## 📋 Hazırlık

### 1. MetaMask'ı Hazırla
- MetaMask'ı aç
- Alfajores testnet'e bağlan (Network: Alfajores)
- Test wallet kullan (ana wallet değil!)

**Alfajores testnet ekleme:**
- **En kolay yol:** https://chainlist.org → "Connect Wallet" → "Alfajores" ara → "Add to MetaMask"
- **Manuel yol:** MetaMask → Settings → Networks → Add Network → Aşağıdaki bilgileri gir:
  - Network Name: `Celo Alfajores`
  - RPC URL: `https://alfajores-forno.celo-testnet.org`
  - Chain ID: `44787`
  - Currency Symbol: `CELO`
  - Block Explorer: `https://alfajores.celoscan.io`
  
Detaylı rehber için: `METAMASK_ALFAJORES_SETUP.md` dosyasına bak

### 2. Testnet CELO Al
- [Celo Faucet](https://faucet.celo.org/) adresine git
- Wallet adresini gir
- Testnet CELO iste
- 1-2 dakika bekle

---

## 🎯 Adım Adım Deploy

### Adım 1: Remix'i Aç
1. Tarayıcıda: https://remix.ethereum.org
2. Yeni workspace oluştur (opsiyonel)

### Adım 2: Contract Dosyasını Oluştur
1. Sol menüden "contracts" klasörüne git
2. "+" butonuna tıkla → "New File"
3. Dosya adı: `ClaimToken.sol`
4. Aşağıdaki kodu yapıştır:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// OpenZeppelin kütüphanesi - Remix otomatik yükler
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.0/contracts/token/ERC20/ERC20.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.0/contracts/access/Ownable.sol";

contract ClaimToken is ERC20, Ownable {
    uint256 public constant CLAIM_AMOUNT = 10 * 10**18; // 10 tokens
    mapping(address => bool) public hasClaimed;
    
    event TokensClaimed(address indexed user, uint256 amount);

    constructor() ERC20("Claim Token", "CLAIM") Ownable(msg.sender) {}

    function claim() external {
        require(!hasClaimed[msg.sender], "You have already claimed your tokens!");
        
        hasClaimed[msg.sender] = true;
        _mint(msg.sender, CLAIM_AMOUNT);
        
        emit TokensClaimed(msg.sender, CLAIM_AMOUNT);
    }

    function checkClaimStatus(address user) external view returns (bool) {
        return hasClaimed[user];
    }

    function getClaimAmount() external pure returns (uint256) {
        return CLAIM_AMOUNT;
    }
}
```

### Adım 3: Compile Et
1. Sol menüden "Solidity Compiler" sekmesine git (ikinci ikon)
2. Compiler version: **0.8.20** seç
3. "Auto compile" açık olsun
4. Yeşil tik görürsen başarılı! ✅

**Hata alırsan:**
- Compiler version'ı kontrol et (0.8.20 olmalı)
- "Auto compile" açık olsun

### Adım 4: Deploy Et
1. Sol menüden "Deploy & Run Transactions" sekmesine git (üçüncü ikon)
2. **Environment:** "Injected Provider - MetaMask" seç
   - İlk kez kullanıyorsan MetaMask'ta "Connect" onayla
3. **Account:** MetaMask wallet adresin görünmeli
4. **Contract:** "ClaimToken" seç
5. **Deploy** butonuna tıkla
6. MetaMask'ta transaction'ı onayla
7. ⏳ 10-30 saniye bekle

### Adım 5: Address'i Kopyala
1. Deploy edilen contract'ın altında "Deployed Contracts" bölümü görünür
2. Contract'ın yanında **address** var (0x ile başlayan uzun string)
3. **Address'i kopyala** (tıklayarak kopyalayabilirsin)

**Örnek address formatı:**
```
0x1234567890abcdef1234567890abcdef12345678
```

### Adım 6: Frontend'e Adresi Ekle
1. Projende `src/components/TokenClaimer.jsx` dosyasını aç
2. 8. satırı bul:
   ```javascript
   const CLAIM_TOKEN_ADDRESS = '0x0000000000000000000000000000000000000000'
   ```
3. Kopyaladığın address ile değiştir:
   ```javascript
   const CLAIM_TOKEN_ADDRESS = '0x1234567890abcdef...' // Remix'ten kopyaladığın address
   ```
4. Dosyayı kaydet

### Adım 7: Test Et!
```bash
npm run dev
```

1. Tarayıcıda http://localhost:5173 aç
2. Wallet'ı bağla (Alfajores testnet'te olmalı)
3. "Claim 10 Tokens" butonuna tıkla
4. Transaction'ı onayla
5. Token balance'ın güncellendiğini gör! 🎉

---

## ✅ Başarı Kontrolü

Deploy başarılıysa:
- ✅ Remix'te "Deployed Contracts" altında contract görünür
- ✅ Address kopyalanabilir
- ✅ Frontend'te uyarı mesajı kaybolur
- ✅ "Claim 10 Tokens" butonu çalışır

---

## 🐛 Sorun Giderme

**"Insufficient funds" hatası:**
- Faucet'ten daha fazla CELO al

**"Contract not deployed yet" uyarısı:**
- Address'i doğru ekledin mi kontrol et
- Address 0x ile başlamalı ve 42 karakter olmalı

**Transaction başarısız:**
- Alfajores testnet'te olduğundan emin ol
- Yeterli CELO var mı kontrol et

---

## 📝 Özet

1. ✅ Remix'e git
2. ✅ Contract'ı yükle
3. ✅ Compile et
4. ✅ Deploy et (MetaMask ile)
5. ✅ Address'i kopyala
6. ✅ Frontend'e ekle
7. ✅ Test et!

**Toplam süre:** ~5-10 dakika

---

Hazırsan başlayalım! 🚀

