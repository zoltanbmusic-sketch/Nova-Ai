# NOVA AI

Magyar nyelvű, Next.js alapú AI-chat alkalmazás. Vercelre telepíthető.

## 1. Gemini API-kulcs

1. Nyisd meg a Google AI Studio felületét: https://aistudio.google.com/
2. Jelentkezz be, és hozz létre egy API-kulcsot.
3. A kulcsot ne tedd bele a forráskódba és ne küldd el senkinek.

A Google AI Studio elérhetősége és ingyenes kerete régiótól, modelltől és időszaktól függhet.

## 2. Telepítés Vercelre

1. Töltsd fel ezt a projektet a GitHub `nova-ai` repositoryjába.
2. Vercelben válaszd az Add New → Project lehetőséget, majd importáld a `nova-ai` repositoryt.
3. A projekt Environment Variables részén add hozzá:
   - `GEMINI_API_KEY` = a saját kulcsod
   - `GEMINI_MODEL` = `gemini-2.5-flash`
4. Kattints a Deploy gombra.

## 3. Helyi futtatás

```bash
npm install
cp .env.example .env.local
# Add meg a kulcsot a .env.local fájlban
npm run dev
```

Majd nyisd meg: http://localhost:3000

## Jelenlegi állapot

Az első verzió tartalmazza a chat felületet, szerveroldali Gemini API-hívást, böngészős hangbevitelt és felolvasást. A tartós memória, bejelentkezés, fájlfeltöltés és külső automatizálások külön fejlesztési lépések. Az ingyenes szolgáltatásoknak lehetnek használati korlátai.
