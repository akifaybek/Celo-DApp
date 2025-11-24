# 🚀 GitHub Push Rehberi

## 📋 Repository Oluşturma

1. **GitHub'a git**: https://github.com/new
2. **Repository name**: `celo-dapp`
3. **Description**: "A modern decentralized application built on Celo blockchain with token claiming"
4. **Public** seç
5. **"Initialize with README"** seçme (zaten var)
6. **"Create repository"** tıkla

## 🔐 Authentication

### Yöntem 1: Personal Access Token (Önerilen)

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token" → "Generate new token (classic)"
3. Note: "celo-dapp-push"
4. Scopes: `repo` seç
5. "Generate token" tıkla
6. Token'ı kopyala (bir daha gösterilmez!)

**Push için:**
```bash
git push -u origin main
# Username: akifaybek
# Password: [Token'ı yapıştır]
```

### Yöntem 2: SSH Key (Alternatif)

1. SSH key oluştur:
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

2. GitHub'a ekle:
   - Settings → SSH and GPG keys → New SSH key
   - Public key'i ekle

3. Remote'u SSH ile değiştir:
```bash
git remote set-url origin git@github.com:akifaybek/celo-dapp.git
git push -u origin main
```

## ✅ Push Komutları

Repository oluşturduktan sonra:

```bash
# Remote zaten ekli, sadece push et
git push -u origin main
```

**İlk kez push ediyorsan:**
- Username: `akifaybek`
- Password: Personal Access Token (şifre değil!)

## 🔗 Repository URL

Oluşturduktan sonra:
```
https://github.com/akifaybek/celo-dapp
```

---

**Repository oluşturduktan sonra bana haber ver, push edelim! 🚀**

