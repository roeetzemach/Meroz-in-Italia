status: draft
date: 2026-12-20
language: en
open questions: yes - 10, listed in section 8. Do not apply section 4 before question 1 is answered. Sections 1, 2, 3 and 5 can be applied now.

# English version review - en.json against he.json

Task 9. Read on 2026-12-20: `src/messages/he.json` and `src/messages/en.json` (195 strings each, identical key set). Neither file was edited.

Result: the English is grammatical but reads as a translation in 54 strings, and the eight client reviews are loose, shortened paraphrases, not translations. One of them states a wrong place name (Lake Bolsena, where the Hebrew says Lake Bracciano).

## How to apply

- Key paths use dot notation with zero-based array indexes, for example `services.packages[0].steps[2]`.
- Replace the whole value of the key with the text in "Proposed".
- Values are shown as plain text. When writing them into JSON, escape `"` as `\"`. In the "Current" column, `\|` stands for a literal `|`.
- Nothing here changes `he.json`.

Conventions used in every proposed value:

- American English.
- A plain hyphen is the only dash. No emoji.
- Sentence case for buttons, labels and headings. Title Case only for the names of the three services and the add-ons.
- "services", not "packages". In travel English a package is a bundled holiday (flights plus hotel), which Roy does not sell.
- "advance" for the first payment, the word used in `content/legal/terms.en.md`.
- "sign in", not "log in". "client area", not "client portal" or "personal area".

Keys this review leaves alone: every `price`, `priceUnit`, `priceAlt` and `addons[].price`. They hold amounts or belong to them, and all amounts come off the site in M1 (ROADMAP, "Pricing and copy"). The payment wording that replaces them is in BRIEF and in task 8.

## 1. Wording changes (54 rows)

| Key | Current | Proposed | Reason |
|---|---|---|---|
| `hero.eyebrow` | `Roy Meroz — Living and breathing Tuscany` | `Roy Meroz - lives and breathes Tuscany` | idiom, dash |
| `hero.sub` | `I've been living and studying in Tuscany for three years. The places I find — family wineries, villages hidden from the tourist trail, restaurants no guidebook mentions — that's what I bring to your trip.` | `I've lived and studied in Tuscany for three years. The places I find here - family wineries, tucked-away villages, restaurants tourists never find - are what I bring to your trip.` | broken sentence; matches Hebrew |
| `hero.ctaPrimary` | `See the packages` | `See the services` | term: services |
| `hero.ctaSecondary` | `Not sure yet — let's talk` | `Not sure yet? Let's talk` | dash |
| `about.quote` | `"I'm not a tour guide. I'm someone who lives here, loves this place, and wants you to experience it the way it deserves."` | `"I'm not a tour guide. I'm someone who lives here, loves this place, and wants you to experience it the way it's meant to be experienced."` | unidiomatic ending |
| `about.p1` | `My name is Roy Meroz. I've been living and studying medicine in Italy for three years. In my free time I pursue a hobby that became a calling — finding the less-visited corners of Tuscany and northern Italy.` | `I'm Roy Meroz. I've been living in Italy and studying medicine here for three years. In my free time I follow a hobby that turned into a calling: finding the less-visited corners of Tuscany and northern Italy.` | translationese, dash |
| `about.p2` | `Towns frozen in time. Panoramic lake views. Generous wineries with tastings paired with local cheeses and cured meats. Restaurants where I've eaten real Tuscan food — not what's served to tourists.` | `Picturesque towns frozen in time. Panoramic views over the lakes. Generous wineries where tastings come with local cheeses and cured meats. Restaurants where I've eaten real Tuscan food, not the version served to tourists.` | translationese, dash |
| `about.sig` | `— Roy Meroz \| רועי מרוז, Tuscany 🍷` | `Roy Meroz, Tuscany` | Hebrew letters, emoji, dash |
| `services.label` | `Our Packages` | `Our services` | term: services |
| `services.intro` | `Not sure which fits? Send a message and Roy will walk you through all options. No commitment.` | `Not sure which one fits? Send a message and Roy will walk you through the options. No obligation.` | idiom |
| `services.howItWorks` | `How it works ←` | `How it works →` | arrow points backwards in LTR |
| `services.waFallback` | `or message on WhatsApp` | `or message Roy on WhatsApp` | missing object |
| `services.packages[0].desc` | `From understanding your needs to an approved, booked itinerary — everything handled. You leave with everything ready.` | `From understanding what you want to an approved, booked itinerary - everything is taken care of. You set off with everything ready.` | "leave" is ambiguous, dash |
| `services.packages[0].includes[3]` | `Area info files + recommendations` | `Written area guides + recommendations` | translationese |
| `services.packages[0].includes[4]` | `Full accompaniment during the trip 🍷` | `Support throughout your trip` | "accompaniment" reads as in-person; emoji |
| `services.packages[0].steps[0]` | `Choose package & pay deposit` | `Choose a service and pay the advance` | terms: service, advance |
| `services.packages[0].steps[1]` | `Fill personal questionnaire & schedule first Zoom` | `Fill out the personal questionnaire and schedule the first Zoom call` | missing articles |
| `services.packages[0].steps[2]` | `First Zoom — introductions, approve general direction` | `First Zoom call - getting to know each other and agreeing on the general direction` | telegraphic, dash |
| `services.packages[0].steps[3]` | `Receive info files + planned itinerary, schedule second call` | `Receive the area guides and the planned itinerary, then schedule the second call` | translationese |
| `services.packages[0].steps[4]` | `Second Zoom — review itinerary, changes, final approval` | `Second Zoom call - going over the itinerary, changes, final approval` | telegraphic, dash |
| `services.packages[0].steps[5]` | `Bookings + departure + accompaniment throughout` | `Bookings, departure, and support throughout the trip` | "accompaniment" |
| `services.packages[0].waMsg` | `Hi Roy, I'm interested in Full Trip Planning to Tuscany 🍷` | `Hi Roy, I'd like to book Full Trip Planning for Tuscany` | preposition; matches Hebrew; emoji |
| `services.packages[1].desc` | `A full picture of Tuscany — recommendations, region breakdown, and a trip framework. You take it from there.` | `A full picture of Tuscany - recommendations, an overview of the areas, and an outline for your trip. You take it from there.` | translationese, dash |
| `services.packages[1].includes[2]` | `Trip framework / outline` | `Trip outline` | translationese |
| `services.packages[1].includes[3]` | `Full breakdown of regions` | `Full overview of the areas` | Tuscany is itself a region |
| `services.packages[1].steps[1]` | `One Zoom call — questions, recommendations, building a framework` | `One Zoom call - questions, recommendations, building a trip outline` | translationese, dash |
| `services.packages[1].steps[2]` | `You continue planning independently with all the tools you received` | `You keep planning on your own, with all the tools you got from the call` | stiff |
| `services.packages[2].desc` | `Already have an itinerary but something's missing? Roy reviews it, flags the gaps, and adds the places that will upgrade it.` | `Already have an itinerary, but something's missing? Roy goes through it, points out the gaps, and adds the places that will make it better.` | "upgrade" overused |
| `services.packages[2].includes[1]` | `Recommendations to upgrade & fill gaps` | `Recommendations to improve it and fill the gaps` | missing object |
| `services.packages[2].includes[2]` | `Hidden gems no guidebook mentions` | `Places that aren't in any guidebook` | cliche; matches Hebrew |
| `services.packages[2].steps[1]` | `Zoom call — go through itinerary, critique, upgrades, add hidden spots` | `Zoom call - going through the itinerary: feedback, improvements, places to add` | telegraphic; matches Hebrew |
| `services.packages[2].steps[2]` | `You leave with an upgraded itinerary` | `You set off with a better itinerary` | "leave", "upgraded" |
| `services.packages[2].waMsg` | `Hi Roy, I'd like advisory for my existing trip 🏨` | `Hi Roy, I'd like you to review my existing itinerary` | ungrammatical; emoji |
| `services.addons[0].title` | `Organized Route Map` | `Route Map` | awkward |
| `services.addons[0].desc` | `Visual map of all stops, order, distances` | `A visual map of all the stops, in order, with distances` | telegraphic |
| `why.cards[1].text` | `Every trip built from scratch around who you are. No two trips alike.` | `Every trip is built from scratch around you. No two trips are alike.` | awkward |
| `why.cards[2].title` | `Full Support` | `Support from start to finish` | matches Hebrew |
| `why.cards[2].text` | `From first call until you're home — you're never alone. Roy is available during the trip too.` | `From the first call until you're back home, you're not on your own. Roy is available during the trip too.` | missing article, dash |
| `why.cards[3].title` | `Places With No Guidebook` | `Places no guidebook covers` | mistranslation |
| `testimonials.label` | `What People Say` | `What clients say` | plainer |
| `testimonials.headline1` | `Clients who came back` | `Back from Tuscany` | reads as repeat customers |
| `testimonials.headlineItalic` | `and can't stop talking about it` | `and still talking about it` | follows headline1 |
| `testimonials.readLess` | `Less` | `Show less` | pairs with "Read more" |
| `cta.sub` | `Send a WhatsApp message and Roy will get back to you. No forms, no bureaucracy — just a real conversation.` | `Send a WhatsApp message and Roy will get back to you. No red tape - just a real conversation.` | translationese; "no forms" is untrue; dash |
| `cta.whatsapp` | `Contact on WhatsApp` | `Message Roy on WhatsApp` | missing object |
| `cta.secondary` | `See packages & pricing` | `See the services` | term: services; no pricing on site |
| `footer.links[1].label` | `Packages & Pricing` | `Services` | term: services; no pricing on site |
| `auth.login.magicLinkButton` | `Send me a login link` | `Send me a sign-in link` | term: sign in |
| `auth.login.switchToPassword` | `Back to password sign in` | `Sign in with a password instead` | awkward |
| `auth.login.magicLinkSentBody` | `We sent a login link to {email}. Click it to sign in.` | `We sent a sign-in link to {email}. Open it to sign in.` | term: sign in; phone users tap |
| `auth.register.subtitle` | `Start planning your Tuscany experience` | `Start planning your trip to Tuscany` | marketing-speak |
| `auth.register.successBody` | `We sent a confirmation link to {email}. Click it to complete your registration.` | `We sent a confirmation link to {email}. Open it to finish signing up.` | phone users tap; stiff |
| `dashboard.comingSoon` | `Your client portal is coming soon` | `Your client area is coming soon` | term: client area |
| `dashboard.comingSoonBody` | `We're building your personal area. Soon you'll see your meetings, trip plan status, files, and everything you need — right here.` | `We're building your client area. Soon you'll find your meetings, the status of your trip plan, your files and everything else you need, all in one place.` | term: client area; matches Hebrew; dash |

`services.howItWorks` is not referenced by any component in `src/components` today. The row matters only if the key is used.

## 2. Mechanical changes: casing, dash, emoji (12 rows)

Several of these labels are rendered in capitals by the current CSS, so the change shows only where the redesign drops `text-transform: uppercase`.

| Key | Current | Proposed | Reason |
|---|---|---|---|
| `nav.cta` | `Let's Talk` | `Let's talk` | casing |
| `nav.myAccount` | `My Account` | `My account` | casing |
| `about.label` | `About Me` | `About me` | casing |
| `services.packages[0].badge` | `Most Popular` | `Most popular` | casing |
| `services.packages[1].waMsg` | `Hi Roy, I'd like to book a consultation call ☕` | `Hi Roy, I'd like to book a consultation call` | emoji |
| `why.label` | `Why Meroz In Italia` | `Why Meroz in Italia` | brand casing |
| `why.cards[0].title` | `Real Local Knowledge` | `Real local knowledge` | casing |
| `why.cards[1].title` | `Fully Personalized` | `Fully personalized` | casing |
| `why.cards[3].text` | `Family wineries, villages frozen in time, local chefs — the corners Roy finds for you.` | `Family wineries, villages frozen in time, local chefs - the corners Roy finds for you.` | dash |
| `footer.tagline` | `The Authentic Tuscany Experience` | `The authentic Tuscany experience` | casing |
| `footer.links[2].label` | `Why Us` | `Why us` | casing |
| `footer.copyright` | `© 2025 Meroz In Italia` | `© 2025 Meroz in Italia` | brand casing; the year is fixed by the ROADMAP footer task |

## 3. New key

Client reviews stay in the original Hebrew on the Hebrew site. On the English site each review is a faithful translation and must be marked as one.

- Add `testimonials.translationNote` to `en.json` with the value: `Translated from Hebrew. The original text is on the Hebrew version of this page.`
- Add the same key to `he.json` with an empty string, so the key sets stay identical.
- Show the note once, above or below the reviews, and only when it is not empty.

## 4. Waiting for a decision - do not apply yet

| Key | Current | Proposed | Reason |
|---|---|---|---|
| `services.packages[2].title` | `Existing Trip Advisory` | `Itinerary Review` | question 1 |

Why: in travel English an "advisory" is an official warning, as in "travel advisory". "Existing Trip Advisory" can be read as a warning about a trip. "Itinerary Review" says what the client gets. If Roee approves, the same name has to replace "existing trip advisory" in `content/legal/terms.en.md` and in the English texts of tasks 5, 6, 8 and 10.

## 5. Client reviews - faithful translations

Each block replaces the whole current value of its key. The `author` values are not changed here (see question 6). The Hebrew values are not changed.

`testimonials.reviews[0].quote` (author as it stands: Eden Patel)

```
Six of us flew to Italy for a trip - four days in Tuscany and two more in Florence - and choosing Roy Meroz was one of the best decisions we made on this trip. He built us a schedule that was precise, pleasant and flowing, one that manages to combine attractions, good food, views and time to really enjoy ourselves, with no pressure and without missing out. Beyond the perfect planning in advance, he was available to us during the trip itself: he answered questions, gave more recommendations, made small changes when needed and shared tips that made every day better. We felt we had someone who was truly with us, thinking about every detail and making sure we enjoyed every moment. If you're planning a trip and want peace of mind and a schedule that works - go only with him, don't think twice!
```

`testimonials.reviews[1].quote` (author as it stands: Carmi Shimron)

```
I want to leave a glowing recommendation here for Roy Meroz (the prince!), who planned our trip to Tuscany, Florence and Umbria. Thanks to him we had a dream of a week, planned so cleverly that it spared us the energy tourists waste on not knowing their way around, and let us get the most out of the experience and end up in places we would never have reached on our own. A boutique hotel in San Gimignano as beautiful as a dream, a day out in Florence with Roy himself, a truffle hunt that was a funny experience we'll remember for years, Christmas markets in ancient Tuscan towns, breathtaking views, a visit to a wonderful winery in Umbria, and a stay at one of the most beautiful boutique hotels I've seen, at Lake Bracciano. Through all of it Roy was present, approachable and warm, attentive to the small details and open to last-minute changes. If you're planning a trip to the Tuscany and Florence area - don't hesitate. It's simply worth the investment! Thank you Roy, see you on the next trip.
```

`testimonials.reviews[2].quote` (author as it stands: Aviv Koren)

```
If you're in the middle of planning a trip to Tuscany and want a recommendation from the heart, this is for you. When Yotam and I settled on Tuscany as the place to unwind after military reserve duty, a friend recommended planning with a professional who knows Tuscany. It took us a while to act on it - because what, we can't plan it ourselves? But then we started, and discovered that Tuscany is a land of endless possibilities, which led us to the smartest decision we made - Roy Meroz. Roy, a champion who knows Tuscany so well, was simply with us for the whole trip, from the planning stage to the moment we landed back home. The communication, the support, the recommendations for stunning places, villages, good food, the car, where to park, and finding us somewhere to eat in the middle of the night just because we felt like it - all of these reminded us that there is no substitute for human support that is close and attentive. Thank you Roy, we would do it with you again.
```

`testimonials.reviews[3].quote` (author as it stands: Ella Fridman-Waisberg)

```
A warm recommendation. I had been dreaming of a trip to Italy for a long time, and Raz, my dear husband, simply decided to make it happen for me. He got in touch with Roy, and from the very first call it was clear we had found the right person! Roy and his sister Adi were with us from the first step - with calm, a smile and a great deal of professionalism. They built us an itinerary that was precise, personal and considerate, including the fact that we were traveling with a 15-month-old girl (!). Every detail was planned - from the places we stayed, through the daily route, to the constant care that we were enjoying ourselves, resting and eating well. Every day was magic in its own right - wine tasting at a small, intimate winery in Montalcino, a dip in the hot springs, calm days in the pastoral air outside Florence. And not to forget the amazing Volterra - a town with gorgeous views and an atmosphere that can't be put into words. A huge thank you for the heart, the care and the availability. It was a trip far beyond what we could have imagined.
```

`testimonials.reviews[4].quote` (author as it stands: Sharon Cohen)

```
We stayed in central locations and visited various attractions. Some of the locations meant fairly long drives, especially on the first day, when we landed in Rome. Special hotels that we chose carefully, with an emphasis on the kitchen, a pool and a view. For all the complex logistics and the planning of the trip, I want to give credit to Roy Meroz, a champion, whom we also got to meet face to face in Florence. We started planning with him almost a year in advance, and Roy fitted the trip to us like a glove. Quite a few changes were made during the trip itself, and each got a detailed and pleasant answer over the phone. I warmly recommend him to anyone who wants to take a trip in Italy.
```

`testimonials.reviews[5].quote` (author as it stands: Cochi Horesh)

```
After joining the Tuscany for Travelers group and seeing many recommendations for Roy, we decided to contact him and put our trust in him. And to our great joy, our intuition was right. Roy, together with Liead, organized a trip for us that was so precise, carefully prepared and perfect. Everything was planned with great care, every small detail was felt, and the attention to detail, down to where to park at every place we went, helped us throughout the trip. The hotel and restaurant recommendations were simply perfect! Throughout the trip we got fast answers, guidance and support. On top of that, every day they sent messages asking how we were, how things were going, whether we had arrived. Dear Roy and Liead - thank you for everything! Thanks to you we had an unforgettable trip.
```

`testimonials.reviews[6].quote` (author as it stands: Galil Tzuri)

```
We're back from two wonderful weeks in Tuscany. There is so much to see, and everything is green and blooming right now. I want to recommend Roy Meroz and his sister Adi, whom we turned to for help planning the trip when we felt we were drowning in a sea of information and had no time to organize it ourselves. We got personal attention from the first moment, and help with all the technical steps that really stress me out - which bus to book from the airport, where the nearest parking is, which museum ticket is the best value, and every small detail before and during the trip. Even on a day when it poured and we were sitting in the car, Roy immediately sent us the location of a cafe near us where we could wait. Everything is marked on a convenient map and well explained. Thank you Roy and Adi!
```

`testimonials.reviews[7].quote` (author as it stands: Yael Shiri)

```
Highly recommended, a must! We're just back from our perfect trip to Tuscany, and truly it's all thanks to Roy, who built us a dream trip and was available at any hour for any change we wanted to make. We got to experience Tuscany so much more thanks to him. He knows everything, and all the most authentic places.
```

## 6. Where the English says something different from the Hebrew

Differences that change meaning:

1. `testimonials.reviews[1].quote`: Hebrew says the hotel was at Lake Bracciano (אגם ברצ׳יאנו). English says Lake Bolsena. Fixed in section 5.
2. `testimonials.reviews[2].quote`: English drops Yotam, the friend's recommendation and the reserve duty that the trip followed. English adds "hire a professional planner", "remote help" and "in a heartbeat", none of which is in the Hebrew. Fixed in section 5.
3. `testimonials.reviews[5].quote`: Hebrew names the group "טוסקנה למטיילים". English says "a Tuscany travel group". Fixed in section 5.
4. `testimonials.reviews[0]`, `[3]`, `[4]`, `[6]`: English leaves out whole sentences (the hotels in [4], the husband's name in [3], the green season and the lack of time in [6], the small changes during the trip in [0]). Fixed in section 5.
5. `testimonials.headline1`: Hebrew "לקוחות שחזרו" means clients who are back from the trip. English "Clients who came back" reads as clients who hired Roy again. Fixed in section 1.
6. `services.packages[0].includes[2]`: Hebrew lists bookings for restaurants, wineries and courses (קורסים). English lists restaurants, wineries and activities. Not changed. Question 4.
7. `about.p2`: Hebrew "היקבים רחבי הידיים" means spacious wineries. English says "generous wineries". Not changed. Question 3.
8. `why.cards[3].title`: Hebrew means places no guidebook covers. English "Places With No Guidebook" does not mean that. Fixed in section 1.

Differences of emphasis:

9. `hero.sub`: Hebrew "restaurants tourists never find", English "restaurants no guidebook mentions". Aligned in section 1.
10. `services.packages[2].includes[2]` and `steps[1]`: English adds "hidden gems" and "hidden spots". Hebrew only says places that are in no guidebook, and adding places. Aligned in section 1.
11. `services.packages[0].waMsg`: Hebrew "I want to book", English "I'm interested in". Aligned in section 1.
12. `why.cards[2].title`: Hebrew "full support from start to finish", English "Full Support". Aligned in section 1.
13. `about.sig`: English adds Roy's name in Hebrew letters. Hebrew has the name once. Fixed in section 1.
14. `testimonials.reviews[*].author`: the Latin spellings are guesses. "Eden Patel" for עדן פטל is probably wrong. Question 6.

Harmless and left as they are: `auth.login.magicLinkSentTitle` ("Check your inbox!" for "הקישור בדרך!"), `auth.register.googleButton` ("Continue with Google" for "הרשמה עם Google"), `hero.waMsg`.

After section 1 is applied, one string differs from the Hebrew on purpose: `cta.sub` no longer says "no forms". The Hebrew still says "בלי טפסים", which is untrue once registration and the questionnaire exist. ROADMAP already lists this as an M1 defect for both languages.

## 7. What does not carry over to a reader who is not Israeli

In the two files:

- Reserve duty (`testimonials.reviews[2]`). The reviewer went to Tuscany to unwind after military reserve duty. An outside reader may not know the term, and for some it is a charged subject. The translation keeps it, because the rule is a faithful translation. The only alternative is not to show this review in English. Question 2.
- Facebook group name (`testimonials.reviews[5]`). "טוסקנה למטיילים" is a Hebrew-language Israeli group. Translated as "the Tuscany for Travelers group". It tells an outside reader nothing about who recommends Roy.
- All eight reviews come from Israeli clients and were posted in closed Hebrew groups. An English reader cannot check them. The translation note in section 3 at least says where they come from. Public reviews are task 13.
- People the site never introduces. Reviews [3], [5] and [6] thank "his sister Adi" and "Liead", while the rest of the site speaks as Roy alone. True in Hebrew as well. Already in Roy's sheet (task 4).
- Hebrew letters in the English interface. `about.sig` is fixed in section 1. `nav.langToggle` is "עב" and is left alone: a language switch is normally labelled in its own language. The full word "עברית" would be clearer than the abbreviation.
- Phone format. `cta.note` shows "+39 351-723-1156", an Italian number with American hyphens. The international form is "+39 351 723 1156". The string is identical in both files, so it is not in the tables.

Around the two files (analysis, not checked against data):

- WhatsApp is the only contact route on the page. It is the default in Israel and common in Europe, the UK and Australia, and much less so in the US and Canada. The English page should also show info@merozinitalia.com. No email address is on the page today (STATE, "Observed").
- Israeli WhatsApp number. Not a problem in the code today: all three components link to the Italian number, +39 351 723 1156. The project instructions list WhatsApp as +972 54 461 4060. If the links move to the Israeli number, an English reader meets an Israeli number for a planner in Tuscany. Question 9.
- For M3 and task 6, outside this review: meeting times stated in Israel time, a receipt (קבלה) issued by an Israeli system, terms under Israeli law, checkout through an Israeli processor. Each needs a check before selling to clients outside Israel.

## 8. Open questions

For Roee:

1. Rename the third service in English from "Existing Trip Advisory" to "Itinerary Review"? Recommended: yes. See section 4 for the reason and for the other files it touches.
2. Review [2] mentions military reserve duty. Show it in English as translated, or leave this review off the English page? Editing the sentence out is not an option under the faithful-translation rule.
7. `he.json`, review [0], contains a word that cannot be read ("ואביחודק") and a typo ("פפפוסים"). The translation skips the unreadable word and reads the typo as "פספוסים". The original post is needed to fix the Hebrew.
8. `why.headline1` says "More than a travel agent" in both languages, while the terms state that Roy is not a travel agent. Pass this to the professional who reviews the terms. No change proposed here.
10. This review removes emoji from the English text. `he.json` still has them. The same decision is needed there, outside this task.

For Roy:

3. `about.p2`, "היקבים רחבי הידיים": spacious wineries, or generous hosts? The answer decides which language is corrected.
4. Full trip planning: what does Roy actually book - restaurants, wineries and courses (Hebrew), or restaurants, wineries and activities (English)?
5. "Three years" in `hero.sub` and `about.p1`: still the right number? Both languages.
6. How does each client spell their name in Latin letters: עדן פטל, כרמי שימרון, אביב קורן, אלה פרידמן-וייסברג, שרון כהן, כוכי חורש, גליל צורי, יעל שירי, and ליעד who is named inside review [5]?
9. Which number receives WhatsApp messages from the site: +39 351 723 1156 (in the code today) or +972 54 461 4060 (in the project instructions)?

To reach `approved`: answers to questions 1 and 2 from Roee, answers to 3, 4, 5 and 6 from Roy, and one read of sections 1 and 5 by a native English speaker.
