const argon2 = require('argon2');

(async () => {
  const stored = "$argon2id$v=19$m=19456,t=2,p=1$BabgVaXYC7YASu2lKzNIhg$4nTB+nxMkPbel13BgrdsLvGkWhYSAAVhuj5gC5XoKcc";

  const candidates = [
    "Demand@786",
    "Demand@786\n",
    " Demand@786",
    "Demand786"
  ];

  for (const c of candidates) {
    const ok = await argon2.verify(stored, c);
    console.log(`Test "${c}" → ${ok}`);
  }
})();
