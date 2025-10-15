# Netlify CMS Setup Instructies

## Overzicht

Je website is nu uitgerust met Netlify CMS - een eenvoudig, Git-based content management systeem. Alle wijzigingen die je maakt worden automatisch opgeslagen in je Git repository.

## ✅ Wat is al klaar

- `/admin` map met Netlify CMS interface
- Configuratie voor 4 content types: Pagina's, Diensten, Projecten en Reviews
- Content mappen: `content/pages`, `content/diensten`, `content/projecten`, `content/reviews`
- Media uploads map: `public/uploads`

## 🔧 Wat jij moet doen in Netlify

### Stap 1: Enable Netlify Identity

1. Ga naar: https://app.netlify.com/
2. Klik op je website
3. Ga naar **Settings** → **Identity**
4. Klik op **"Enable Identity"**

### Stap 2: Enable Git Gateway

1. Blijf in **Settings** → **Identity**
2. Scroll naar beneden naar **Services**
3. Klik op **"Enable Git Gateway"**

### Stap 3: Nodig jezelf uit als gebruiker

1. Blijf in **Settings** → **Identity**
2. Klik op **"Invite users"**
3. Voer je e-mailadres in
4. Je ontvangt een uitnodiging per e-mail
5. Klik op de link in de e-mail
6. Maak een wachtwoord aan

## 📝 Toegang tot het CMS

Na het voltooien van bovenstaande stappen:

1. Ga naar: **https://jouwdomein.nl/admin**
2. Log in met je e-mailadres en wachtwoord
3. Je ziet nu het CMS dashboard met 4 secties:
   - **Pagina's** - Voor algemene pagina content
   - **Diensten** - Voor diensten zoals Timmerwerk, Renovatie, etc.
   - **Projecten** - Voor portfolio projecten met foto's
   - **Reviews** - Voor klantbeoordelingen

## 📚 Content Types Uitleg

### Pagina's
- **Titel**: Hoofdtitel van de pagina
- **Beschrijving**: Korte samenvatting (optioneel)
- **Publicatie Datum**: Wanneer de pagina gepubliceerd wordt
- **Inhoud**: Volledige inhoud met Markdown formatting

### Diensten
- **Titel**: Naam van de dienst
- **Kort Beschrijving**: Beknopte uitleg
- **Afbeelding**: Header afbeelding (optioneel)
- **Publicatie Datum**: Wanneer de dienst gepubliceerd wordt
- **Inhoud**: Uitgebreide beschrijving met Markdown

### Projecten
- **Titel**: Naam van het project
- **Categorie**: Kies uit Timmerwerk, Renovatie, Installatie, Overig
- **Hoofdafbeelding**: Primaire project foto
- **Gallerij**: Extra foto's (optioneel)
- **Publicatie Datum**: Wanneer het project gepubliceerd wordt
- **Beschrijving**: Projectomschrijving

### Reviews
- **Naam**: Naam van de klant
- **Beoordeling**: 1 tot 5 sterren
- **Review Tekst**: De beoordeling tekst
- **Datum**: Datum van de review
- **Locatie**: Locatie van de klant (optioneel)

## 🎨 Media Uploads

Alle geüploade afbeeldingen worden opgeslagen in:
- Map: `public/uploads/`
- URL: `https://jouwdomein.nl/uploads/bestandsnaam.jpg`

## 💾 Hoe werkt het opslaan?

1. Je maakt/bewerkt content in het CMS
2. Klik op **"Publish"** of **"Publish now"**
3. Netlify CMS maakt automatisch een Git commit
4. De wijzigingen worden gepusht naar je repository
5. Netlify detecteert de wijziging en deploy automatisch

## 🔒 Beveiliging

- Alleen uitgenodigde gebruikers kunnen inloggen
- Alle authenticatie verloopt via Netlify Identity
- Geen database nodig - alles via Git
- Alle wijzigingen zijn gedocumenteerd in Git history

## 🚀 Extra gebruikers toevoegen

Om meer mensen toegang te geven:

1. Ga naar **Settings** → **Identity** in Netlify
2. Klik op **"Invite users"**
3. Voer hun e-mailadres in
4. Zij ontvangen een uitnodiging per e-mail

## 📱 Markdown Syntax Hulp

Het CMS gebruikt Markdown voor tekst formatting:

- `# Kop 1` → Grote heading
- `## Kop 2` → Middelgrote heading
- `**vet**` → **vet**
- `*cursief*` → *cursief*
- `[link tekst](url)` → Hyperlink
- `![alt tekst](image-url)` → Afbeelding
- `- item` → Bullet list
- `1. item` → Genummerde lijst

## ❓ Veelgestelde Vragen

**Q: Waar zie ik mijn wijzigingen?**
A: Na publiceren deploy Netlify automatisch (1-2 minuten). Ververs je browser.

**Q: Kan ik wijzigingen ongedaan maken?**
A: Ja! Alle wijzigingen zitten in Git. Je kunt via GitHub eerdere versies terugzetten.

**Q: Hoe upload ik meerdere afbeeldingen tegelijk?**
A: In het "Gallerij" veld bij Projecten kun je op "Add" klikken voor elke afbeelding.

**Q: Wat als ik mijn wachtwoord vergeet?**
A: Gebruik de "Forgot password" link op de login pagina.

## 🆘 Problemen?

Als het CMS niet werkt:

1. Check of Identity is enabled in Netlify
2. Check of Git Gateway is enabled
3. Check of je een uitnodiging hebt geaccepteerd
4. Probeer uit te loggen en opnieuw in te loggen
5. Clear je browser cache

## 🎉 Klaar!

Je bent nu klaar om content te beheren via:
**https://jouwdomein.nl/admin**

Veel succes! 🚀
