(() => {
  'use strict';

  // ======================
  // I18N: 3 languages
  // ======================
  const i18n = {
    en: {
      'nav.about': 'About',
      'nav.treatments': 'Treatments',
      'nav.process': 'Process',
      'nav.team': 'Team',
      'nav.results': 'Results',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.book': 'Book',
      'nav.bookCta': 'Book a visit',

      'hero.slide0.kicker': 'Premium dental care',
      'hero.slide0.title': 'Your smile,<br><em>reimagined.</em>',
      'hero.slide0.sub': 'A small practice on Fifth Avenue doing serious work, with the kind of care that doesn\u2019t feel like a clinic.',
      'hero.slide0.cta1': 'Book a visit',
      'hero.slide0.cta2': 'Our story',
      'hero.slide1.kicker': 'Surgical precision',
      'hero.slide1.title': 'Implants that<br><em>last a lifetime.</em>',
      'hero.slide1.sub': 'Planned in 3D, placed with surgical guides, restored by the same specialist from start to finish.',
      'hero.slide1.cta1': 'See our tech',
      'hero.slide1.cta2': 'Book a consult',
      'hero.slide2.kicker': 'Cosmetic artistry',
      'hero.slide2.title': 'Confidence,<br><em>delivered.</em>',
      'hero.slide2.sub': 'Veneers, whitening, and gum work designed to look like the teeth you always wished you had.',
      'hero.slide2.cta1': 'See results',
      'hero.slide2.cta2': 'Our treatments',
      'hero.slide3.kicker': 'A team you can trust',
      'hero.slide3.title': 'Care that<br><em>listens first.</em>',
      'hero.slide3.sub': 'Board-certified specialists with deep experience. The doctor you meet is the doctor who treats you.',
      'hero.slide3.cta1': 'Meet the team',
      'hero.slide3.cta2': 'Book a visit',
      'hero.scroll': 'Scroll',

      'marquee.0': 'Fifth Avenue, New York',
      'marquee.1': 'A small practice on purpose',
      'marquee.2': 'Same specialist, every visit',
      'marquee.3': 'No waiting list, no upsell',
      'marquee.4': 'Plans first, treatments second',

      'about.kicker': 'Our story',
      'about.title': 'A practice built on<br>quiet excellence.',
      'about.text': 'Dentavia has been a quiet fixture on Fifth Avenue for years. No gimmicks, no upsell. Just dentists who care about the work, doing it well, in a space that doesn\u2019t feel like a clinic.',
      'about.text2': 'We keep the practice small on purpose. Same doctors, same hygienists, same faces. You\u2019ll know everyone by name, and we\u2019ll know your dental history without pulling a file.',
      'about.quote': '"I came in for one implant and stayed for the team. They actually care."',
      'about.quoteBy': 'Patient testimonial',

      'services.kicker': 'Treatments',
      'services.title': 'Whatever you need,<br>we probably do it.',
      'services.text': 'From a routine cleaning to full-mouth restoration, every plan starts with a conversation and a full set of x-rays — not a quote. You\u2019ll see exactly what we see before we agree on anything.',
      'services.items.0.name': 'Smile design',
      'services.items.0.desc': 'Veneers, whitening, gum contouring. We mock up your new smile on a screen before we touch a tooth.',
      'services.items.1.name': 'Implants & restoration',
      'services.items.1.desc': 'Single implants, full-arch, bone grafts. Planned in 3D, placed with surgical guides.',
      'services.items.2.name': 'Orthodontics',
      'services.items.2.desc': 'Invisalign and self-ligating braces for discreet, efficient tooth alignment.',
      'services.items.3.name': 'General & preventive',
      'services.items.3.desc': 'Cleanings, fillings, root canals — the boring stuff done exceptionally well.',
      'services.cta': 'Plan a visit',

      'process.kicker': 'How we work',
      'process.title': 'A simple, predictable<br>way of working.',
      'process.text': 'No surprises, no hand-offs, no waiting. The same four steps, every time, with the same specialist from your first call to your last follow-up.',
      'process.steps.0.title': 'Listen',
      'process.steps.0.desc': 'Your first visit is a conversation, not an exam. We hear your story before we look at your teeth.',
      'process.steps.1.title': 'Plan',
      'process.steps.1.desc': 'Full imaging, a written plan, and an itemized cost. You see exactly what we see before you sign anything.',
      'process.steps.2.title': 'Treat',
      'process.steps.2.desc': 'The same specialist from consultation to final restoration. No handoffs to junior associates, ever.',
      'process.steps.3.title': 'Follow up',
      'process.steps.3.desc': 'We check in. Not a call center reading a script — the doctor who treated you, calling to ask how you\u2019re doing.',

      'tech.kicker': 'The equipment',
      'tech.title': "Most clinics have a<br>2010 x-ray. We don't.",
      'tech.text': "We re-invested the practice into gear that makes appointments shorter, diagnoses more accurate, and procedures less invasive. You\u2019ll notice the difference from your first visit.",
      'tech.items.0.name': '3D CBCT cone-beam imaging',
      'tech.items.0.desc': 'See the full picture — bone, nerves, sinuses — in a single low-dose scan.',
      'tech.items.1.name': 'Intraoral scanners',
      'tech.items.1.desc': 'No more goop in your mouth. Digital impressions in under a minute.',
      'tech.items.2.name': 'Diode laser surgery',
      'tech.items.2.desc': 'Faster healing, less bleeding, no stitches for most soft-tissue work.',
      'tech.items.3.name': 'CAD/CAM milling',
      'tech.items.3.desc': 'Crowns and veneers designed and milled in-house, often in a single visit.',
      'tech.chips.0': '3D CBCT',
      'tech.chips.1': 'iTero',
      'tech.chips.2': 'Soft-tissue laser',
      'tech.chips.3': 'CEREC',
      'tech.chips.4': 'Surgical microscope',

      'team.kicker': 'The dentists',
      'team.title': 'Real specialists.<br>No junior associates.',
      'team.text': 'Every clinician you see here is a board-certified specialist with deep experience in their field. We do not delegate. The doctor you meet is the doctor who treats you.',
      'team.text2': 'Every member of the team maintains active continuing education, and we bring back techniques and tools from international conferences every year.',
      'team.doctors.0.name': 'Dr. Elias Vaughn',
      'team.doctors.0.spec': 'Prosthodontist',
      'team.doctors.0.bio': 'Specializes in complex full-mouth rehabilitation and implant-supported restorations. Trained at Columbia.',
      'team.doctors.1.name': 'Dr. Maya Santos',
      'team.doctors.1.spec': 'Orthodontist',
      'team.doctors.1.bio': 'Invisalign Diamond Provider. Aesthetic alignment for adult patients, with a focus on retention.',
      'team.doctors.2.name': 'Dr. Julian Kim',
      'team.doctors.2.spec': 'Oral surgeon',
      'team.doctors.2.bio': 'Fellow of the American Board of Oral and Maxillofacial Surgery. Focuses on minimally invasive implant placement.',
      'team.doctors.3.name': 'Dr. Elena Rostova',
      'team.doctors.3.spec': 'Endodontist',
      'team.doctors.3.bio': 'Microscope-enhanced root canal therapy. Known for treating referred complex cases other offices turn away.',
      'team.cta': 'Request a consult',

      'philosophy.kicker': 'What we believe',
      'philosophy.title': 'Small on purpose.<br>Slow by design.',
      'philosophy.lead': 'A short list of things we hold to be true. They shape every decision in the practice — from the specialists we hire to the way we answer the phone.',
      'philosophy.principles.0': 'We never delegate. The doctor you meet is the doctor who treats you, from the first x-ray to the last follow-up.',
      'philosophy.principles.1': 'A small practice on purpose. Same doctors, same hygienists, same faces. You\u2019ll know everyone by name.',
      'philosophy.principles.2': 'Plans first, treatments second. You see the plan and the cost before you sign anything.',
      'philosophy.principles.3': 'No waiting list, no upsell, no follow-up calls asking how your visit went. The work speaks.',

      'results.kicker': 'Real patients',
      'results.title': 'A few of our<br>favorite results.',
      'results.text': 'Every case below was completed in our office. No stock photography, no composites. Drag the slider to compare before and after.',
      'results.quote': '"My veneers look like the teeth I always wished I had. People notice but can\u2019t tell."',
      'results.quoteBy': 'Smile design patient',
      'results.before': 'Before',
      'results.after': 'After',

      'testimonials.kicker': 'In their words',
      'testimonials.title': 'What patients say<br>after a few visits.',
      'testimonials.items.0.text': '"After three dentists and two consults, this was the only office that actually listened before opening a drawer."',
      'testimonials.items.0.by': 'First-time patient',
      'testimonials.items.1.text': '"My nine-year-old asks when she\u2019s going back to the dentist. That\u2019s all you need to know."',
      'testimonials.items.1.by': 'Parent of a young patient',
      'testimonials.items.2.text': '"The office doesn\u2019t feel like a clinic. The work feels like it was done by people who care."',
      'testimonials.items.2.by': 'Long-term patient',
      'testimonials.items.3.text': '"I came in terrified. I left wondering why I waited so long. Worth every dollar and every minute."',
      'testimonials.items.3.by': 'Anxious patient',

      'faq.kicker': 'Before you book',
      'faq.title': 'Things people ask<br>before they call.',
      'faq.items.0.q': 'Do you take insurance?',
      'faq.items.0.a': 'We\u2019re out-of-network for most plans, but we submit claims on your behalf and many patients with PPO coverage receive partial reimbursement. We\u2019ll always give you the cost upfront before any treatment begins.',
      'faq.items.1.q': 'How long is the first appointment?',
      'faq.items.1.a': 'Around 60 minutes. We use the time to listen, take a full set of images, and put together a written plan. You\u2019ll leave with answers and a clear path forward — not a quote.',
      'faq.items.2.q': 'Can I get everything done in one visit?',
      'faq.items.2.a': 'Sometimes. Single crowns, veneers, and many cleanings can be done same-day thanks to our in-house lab. Full-mouth restoration and implant cases are staged over multiple visits for your comfort and the best result.',
      'faq.items.3.q': 'Do you offer payment plans?',
      'faq.items.3.a': 'Yes. For treatment over a certain threshold, we offer 0% financing through a third party. We\u2019ll lay out the options — including the all-upfront cost — before you commit to anything.',
      'faq.items.4.q': 'What if I just need a cleaning?',
      'faq.items.4.a': 'That\u2019s most of what we do. Same-day hygienist appointments are often available, and ours are worth the trip. Preventive care is the foundation of the practice.',
      'faq.items.5.q': 'Is the practice accessible?',
      'faq.items.5.a': 'Yes. The practice is on the ground floor, with step-free access from the street, ADA-compliant restrooms, and quiet treatment rooms for patients who prefer a calmer environment.',

      'contact.kicker': 'Visit us',
      'contact.title': "Let's plan your<br>first appointment.",
      'contact.text': "Send us a few details and we\u2019ll reply within a business day with available times. No waiting list, no obligations, no follow-up calls asking how your visit went.",
      'contact.addressKey': 'Address',
      'contact.address': '417 Fifth Avenue, 9th Floor<br>New York, NY 10001',
      'contact.phoneKey': 'Phone',
      'contact.phone': '+1 (212) 555-0198',
      'contact.hoursKey': 'Hours',
      'contact.hours': 'Mon \u2013 Fri \u00b7 8:00 to 18:00<br>Saturday \u00b7 10:00 to 14:00',
      'contact.emailKey': 'Email',
      'contact.email': 'hello@dentavia.nyc',
      'contact.follow': 'Follow us',
      'contact.form.nameLabel': 'Name',
      'contact.form.name': 'Your name',
      'contact.form.emailLabel': 'Email',
      'contact.form.email': 'Email',
      'contact.form.phoneLabel': 'Phone',
      'contact.form.phone': 'Phone (optional)',
      'contact.form.treatmentLabel': 'Treatment',
      'contact.form.treatment': 'Treatment',
      'contact.form.opt0': 'Smile design',
      'contact.form.opt1': 'Implants',
      'contact.form.opt2': 'Orthodontics',
      'contact.form.opt3': 'General check-up',
      'contact.form.messageLabel': 'Message',
      'contact.form.message': 'Anything we should know?',
      'contact.form.submit': 'Request appointment',
      'contact.thanks.title': "Thanks, we'll be in touch.",
      'contact.thanks.text': 'Expect a reply within one business day.',

      'footer.tagline': 'A small premium dental practice on Fifth Avenue, New York. Quiet, careful work for people who want it done well.',
      'footer.explore': 'Explore',
      'footer.visit': 'Visit',
      'footer.hours': 'Hours',
      'footer.hoursWeek': 'Mon \u2013 Fri \u00b7 8:00 \u2013 18:00',
      'footer.hoursSat': 'Saturday \u00b7 10:00 \u2013 14:00',
      'footer.closed': 'Closed Sunday',
      'footer.addressShort': '417 5th Ave, 9th Fl \u00b7 NY 10001',
      'footer.copyright': '\u00a9 2026 Dentavia. All rights reserved.',
      'footer.privacy': 'Privacy',
      'footer.terms': 'Terms',
      'footer.imprint': 'Imprint',

      'cookie.title': 'A small note about cookies',
      'cookie.text': 'We use a few essential cookies to keep the site running and optional analytics to understand how it\u2019s used. You can accept or reject the optional ones.',
      'cookie.accept': 'Accept all',
      'cookie.reject': 'Reject',
    },
    de: {
      'nav.about': 'Über uns',
      'nav.treatments': 'Behandlungen',
      'nav.process': 'Ablauf',
      'nav.team': 'Team',
      'nav.results': 'Ergebnisse',
      'nav.faq': 'FAQ',
      'nav.contact': 'Kontakt',
      'nav.book': 'Termin',
      'nav.bookCta': 'Termin buchen',

      'hero.slide0.kicker': 'Premium-Zahnmedizin',
      'hero.slide0.title': 'Ihr Lächeln,<br><em>neu gedacht.</em>',
      'hero.slide0.sub': 'Eine kleine Praxis an der Fifth Avenue, die ernsthafte Arbeit leistet — mit einer Fürsorge, die sich nicht wie eine Klinik anfühlt.',
      'hero.slide0.cta1': 'Termin buchen',
      'hero.slide0.cta2': 'Unsere Geschichte',
      'hero.slide1.kicker': 'Chirurgische Präzision',
      'hero.slide1.title': 'Implantate für<br><em>ein Leben lang.</em>',
      'hero.slide1.sub': 'In 3D geplant, mit Bohrschablonen eingesetzt, von Anfang bis Ende vom selben Spezialisten versorgt.',
      'hero.slide1.cta1': 'Unsere Technik',
      'hero.slide1.cta2': 'Beratung buchen',
      'hero.slide2.kicker': 'Kosmetische Kunst',
      'hero.slide2.title': 'Selbstvertrauen,<br><em>geliefert.</em>',
      'hero.slide2.sub': 'Veneers, Bleaching und Zahnfleischkorrektur — so gestaltet, dass sie aussehen wie die Zähne, die Sie sich immer gewünscht haben.',
      'hero.slide2.cta1': 'Ergebnisse sehen',
      'hero.slide2.cta2': 'Unsere Behandlungen',
      'hero.slide3.kicker': 'Ein Team, dem Sie vertrauen können',
      'hero.slide3.title': 'Behandlung, die<br><em>zuerst zuhört.</em>',
      'hero.slide3.sub': 'Zertifizierte Spezialisten mit langjähriger Erfahrung. Der Arzt, den Sie kennenlernen, ist auch der Arzt, der Sie behandelt.',
      'hero.slide3.cta1': 'Team kennenlernen',
      'hero.slide3.cta2': 'Termin buchen',
      'hero.scroll': 'Scrollen',

      'marquee.0': 'Fifth Avenue, New York',
      'marquee.1': 'Bewusst kleine Praxis',
      'marquee.2': 'Derselbe Spezialist, jeder Besuch',
      'marquee.3': 'Keine Warteliste, kein Verkaufsdruck',
      'marquee.4': 'Plan zuerst, Behandlung danach',

      'about.kicker': 'Unsere Geschichte',
      'about.title': 'Eine Praxis der<br>leisen Exzellenz.',
      'about.text': 'Dentavia ist seit Jahren eine ruhige Konstante an der Fifth Avenue. Keine Tricks, kein Verkaufsdruck. Nur Zahnärzte, die ihre Arbeit lieben und sie gut machen — in Räumen, die sich nicht wie eine Klinik anfühlen.',
      'about.text2': 'Wir halten die Praxis bewusst klein. Dieselben Ärzte, dieselben Hygienefachkräfte, dieselben Gesichter. Sie kennen alle beim Namen, und wir kennen Ihre Vorgeschichte, ohne eine Akte zu ziehen.',
      'about.quote': '"Ich kam für ein Implantat und blieb wegen des Teams. Hier wird man wirklich ernst genommen."',
      'about.quoteBy': 'Patientenstimme',

      'services.kicker': 'Behandlungen',
      'services.title': 'Was Sie brauchen,<br>wir können es.',
      'services.text': 'Von der Routinekontrolle bis zur vollständigen Sanierung beginnt jeder Plan mit einem Gespräch und einem vollständigen Röntgenbild — nicht mit einem Kostenvoranschlag. Sie sehen genau, was wir sehen, bevor wir uns auf irgendetwas einigen.',
      'services.items.0.name': 'Smile-Design',
      'services.items.0.desc': 'Veneers, Bleaching, Zahnfleischkorrektur. Wir simulieren Ihr neues Lächeln am Bildschirm, bevor wir einen Zahn anfassen.',
      'services.items.1.name': 'Implantate & Restauration',
      'services.items.1.desc': 'Einzelimplantate, Vollbogen, Knochenaufbau. In 3D geplant, mit Bohrschablonen eingesetzt.',
      'services.items.2.name': 'Kieferorthopädie',
      'services.items.2.desc': 'Invisalign und selbstligierende Brackets für diskrete, effiziente Zahnkorrektur.',
      'services.items.3.name': 'Allgemein & Vorsorge',
      'services.items.3.desc': 'Reinigungen, Füllungen, Wurzelbehandlungen — das Langweilige, außergewöhnlich gut gemacht.',
      'services.cta': 'Termin planen',

      'process.kicker': 'Wie wir arbeiten',
      'process.title': 'Eine einfache, planbare<br>Art zu arbeiten.',
      'process.text': 'Keine Überraschungen, keine Übergaben, kein Warten. Dieselben vier Schritte, jedes Mal, mit demselben Spezialisten — vom ersten Anruf bis zur letzten Kontrolle.',
      'process.steps.0.title': 'Zuhören',
      'process.steps.0.desc': 'Ihr erster Besuch ist ein Gespräch, keine Untersuchung. Wir hören Ihre Geschichte, bevor wir auf Ihre Zähne schauen.',
      'process.steps.1.title': 'Planen',
      'process.steps.1.desc': 'Vollständige Bildgebung, ein schriftlicher Plan und ein aufgeschlüsselter Preis. Sie sehen genau, was wir sehen, bevor Sie etwas unterschreiben.',
      'process.steps.2.title': 'Behandeln',
      'process.steps.2.desc': 'Derselbe Spezialist von der Beratung bis zur finalen Versorgung. Keine Übergaben an junge Assistenzen, niemals.',
      'process.steps.3.title': 'Nachsorge',
      'process.steps.3.desc': 'Wir melden uns. Kein Callcenter mit Skript — der behandelnde Arzt ruft persönlich an, um zu fragen, wie es Ihnen geht.',

      'tech.kicker': 'Die Ausstattung',
      'tech.title': 'Die meisten Praxen haben ein<br>Röntgengerät von 2010. Wir nicht.',
      'tech.text': 'Wir haben in Geräte investiert, die Termine kürzer, Diagnosen genauer und Eingriffe schonender machen. Sie werden den Unterschied ab Ihrem ersten Besuch bemerken.',
      'tech.items.0.name': '3D-DVT-Volumentomographie',
      'tech.items.0.desc': 'Das vollständige Bild — Knochen, Nerven, Nebenhöhlen — in einer einzigen niedrig dosierten Aufnahme.',
      'tech.items.1.name': 'Intraoralscanner',
      'tech.items.1.desc': 'Kein Abdruckmaterial mehr im Mund. Digitale Abdrücke in unter einer Minute.',
      'tech.items.2.name': 'Diodenlaser-Chirurgie',
      'tech.items.2.desc': 'Schnellere Heilung, weniger Blutungen, bei den meisten Weichgewebseingriffen ohne Naht.',
      'tech.items.3.name': 'CAD/CAM-Fräsen',
      'tech.items.3.desc': 'Kronen und Veneers im Haus designed und gefräst, oft in einer einzigen Sitzung.',
      'tech.chips.0': '3D-DVT',
      'tech.chips.1': 'iTero',
      'tech.chips.2': 'Weichgewebslaser',
      'tech.chips.3': 'CEREC',
      'tech.chips.4': 'Operationsmikroskop',

      'team.kicker': 'Die Zahnärzte',
      'team.title': 'Echte Spezialisten.<br>Keine Assistenten.',
      'team.text': 'Jeder Behandler hier ist ein zertifizierter Spezialist mit langjähriger Erfahrung in seinem Fachgebiet. Wir delegieren nicht. Der Arzt, den Sie kennenlernen, ist auch der Arzt, der Sie behandelt.',
      'team.text2': 'Jedes Teammitglied bildet sich aktiv weiter, und wir bringen jedes Jahr neue Techniken und Werkzeuge von internationalen Konferenzen mit.',
      'team.doctors.0.name': 'Dr. Elias Vaughn',
      'team.doctors.0.spec': 'Prothetiker',
      'team.doctors.0.bio': 'Spezialisiert auf komplexe Full-Mouth-Rehabilitation und implantatgetragene Restaurationen. Ausgebildet an der Columbia.',
      'team.doctors.1.name': 'Dr. Maya Santos',
      'team.doctors.1.spec': 'Kieferorthopädin',
      'team.doctors.1.bio': 'Invisalign Diamond Provider. Ästhetische Korrekturen für erwachsene Patienten, mit Fokus auf Retention.',
      'team.doctors.2.name': 'Dr. Julian Kim',
      'team.doctors.2.spec': 'Oralchirurg',
      'team.doctors.2.bio': 'Fellow des American Board of Oral and Maxillofacial Surgery. Fokus auf minimalinvasive Implantatinsertion.',
      'team.doctors.3.name': 'Dr. Elena Rostova',
      'team.doctors.3.spec': 'Endodontologin',
      'team.doctors.3.bio': 'Mikroskopgestützte Wurzelkanaltherapie. Bekannt für die Behandlung überwiesener komplexer Fälle, die andere Praxen ablehnen.',
      'team.cta': 'Beratung anfragen',

      'philosophy.kicker': 'Woran wir glauben',
      'philosophy.title': 'Bewusst klein.<br>Mit Bedacht langsam.',
      'philosophy.lead': 'Eine kurze Liste von Dingen, an die wir glauben. Sie prägen jede Entscheidung in der Praxis — von der Auswahl unserer Spezialisten bis dahin, wie wir ans Telefon gehen.',
      'philosophy.principles.0': 'Wir delegieren nicht. Der Arzt, den Sie kennenlernen, ist auch der Arzt, der Sie behandelt — vom ersten Röntgen bis zur letzten Kontrolle.',
      'philosophy.principles.1': 'Bewusst kleine Praxis. Dieselben Ärzte, dieselben Hygienefachkräfte, dieselben Gesichter. Sie kennen alle beim Namen.',
      'philosophy.principles.2': 'Plan zuerst, Behandlung danach. Sie sehen Plan und Kosten, bevor Sie unterschreiben.',
      'philosophy.principles.3': 'Keine Warteliste, kein Verkaufsdruck, keine Anrufe hinterher. Die Arbeit spricht für sich.',

      'results.kicker': 'Echte Patienten',
      'results.title': 'Einige unserer<br>Lieblingsergebnisse.',
      'results.text': 'Jeder Fall unten wurde in unserer Praxis durchgeführt. Keine Stockfotos, keine Composites. Schieben Sie den Regler, um vorher und nachher zu vergleichen.',
      'results.quote': '"Meine Veneers sehen aus wie die Zähne, die ich mir immer gewünscht habe. Man sieht es, aber man kann es nicht benennen."',
      'results.quoteBy': 'Smile-Design-Patientin',
      'results.before': 'Vorher',
      'results.after': 'Nachher',

      'testimonials.kicker': 'In ihren Worten',
      'testimonials.title': 'Was Patienten nach<br>ein paar Besuchen sagen.',
      'testimonials.items.0.text': '"Nach drei Zahnärzten und zwei Beratungen war dies die einzige Praxis, die tatsächlich zuhörte, bevor sie eine Schublade öffnete."',
      'testimonials.items.0.by': 'Erstpatientin',
      'testimonials.items.1.text': '"Meine Neunjährige fragt, wann sie wieder zum Zahnarzt darf. Mehr muss man nicht wissen."',
      'testimonials.items.1.by': 'Elternteil einer jungen Patientin',
      'testimonials.items.2.text': '"Die Praxis fühlt sich nicht wie eine Klinik an. Die Arbeit wirkt, als hätten sie Menschen gemacht, die sich kümmern."',
      'testimonials.items.2.by': 'Langjähriger Patient',
      'testimonials.items.3.text': '"Ich kam verängstigt und ging mit dem Gedanken, warum ich so lange gewartet habe. Jeder Euro und jede Minute wert."',
      'testimonials.items.3.by': 'Angstpatient',

      'faq.kicker': 'Bevor Sie buchen',
      'faq.title': 'Was Menschen fragen,<br>bevor sie anrufen.',
      'faq.items.0.q': 'Akzeptieren Sie Versicherungen?',
      'faq.items.0.a': 'Wir sind für die meisten Pläne außerhalb des Netzwerks, reichen jedoch Ansprüche für Sie ein, und viele Patienten mit PPO erhalten eine Teilerstattung. Wir nennen Ihnen die Kosten immer vor Beginn einer Behandlung.',
      'faq.items.1.q': 'Wie lange dauert der erste Termin?',
      'faq.items.1.a': 'Etwa 60 Minuten. Wir hören zu, fertigen einen vollständigen Bildsatz an und erstellen einen schriftlichen Plan. Sie gehen mit Antworten und einem klaren Weg nach vorne — nicht mit einem Kostenvoranschlag.',
      'faq.items.2.q': 'Kann alles in einem Termin erledigt werden?',
      'faq.items.2.a': 'Manchmal. Einzelkronen, Veneers und viele Reinigungen können dank unseres hauseigenen Labors am selben Tag erfolgen. Full-Mouth-Sanierungen und Implantatfälle werden über mehrere Termine verteilt — für Ihren Komfort und das beste Ergebnis.',
      'faq.items.3.q': 'Bieten Sie Ratenzahlung an?',
      'faq.items.3.a': 'Ja. Für Behandlungen ab einem bestimmten Umfang bieten wir 0%-Finanzierung über einen Drittanbieter. Wir legen die Optionen offen — inklusive der Komplettzahlung — bevor Sie sich entscheiden.',
      'faq.items.4.q': 'Was, wenn ich nur eine Reinigung brauche?',
      'faq.items.4.a': 'Das macht den Großteil unserer Arbeit aus. Hygienetermine am selben Tag sind oft verfügbar, und unsere sind die Reise wert. Vorsorge ist das Fundament der Praxis.',
      'faq.items.5.q': 'Ist die Praxis barrierefrei?',
      'faq.items.5.a': 'Ja. Die Praxis liegt im Erdgeschoss, mit stufenfreiem Zugang von der Straße, ADA-konformen WCs und ruhigen Behandlungsräumen für Patienten, die eine ruhigere Umgebung bevorzugen.',

      'contact.kicker': 'Besuchen Sie uns',
      'contact.title': 'Lassen Sie uns Ihren<br>ersten Termin planen.',
      'contact.text': 'Senden Sie uns ein paar Details und wir antworten innerhalb eines Werktags mit verfügbaren Zeiten. Keine Warteliste, keine Verpflichtungen, keine Anrufe hinterher.',
      'contact.addressKey': 'Adresse',
      'contact.address': '417 Fifth Avenue, 9. Stock<br>New York, NY 10001',
      'contact.phoneKey': 'Telefon',
      'contact.phone': '+1 (212) 555-0198',
      'contact.hoursKey': 'Öffnungszeiten',
      'contact.hours': 'Mo \u2013 Fr \u00b7 8:00 bis 18:00<br>Sa \u00b7 10:00 bis 14:00',
      'contact.emailKey': 'E-Mail',
      'contact.email': 'hallo@dentavia.nyc',
      'contact.follow': 'Folgen Sie uns',
      'contact.form.nameLabel': 'Name',
      'contact.form.name': 'Ihr Name',
      'contact.form.emailLabel': 'E-Mail',
      'contact.form.email': 'E-Mail',
      'contact.form.phoneLabel': 'Telefon',
      'contact.form.phone': 'Telefon (optional)',
      'contact.form.treatmentLabel': 'Behandlung',
      'contact.form.treatment': 'Behandlung',
      'contact.form.opt0': 'Smile-Design',
      'contact.form.opt1': 'Implantate',
      'contact.form.opt2': 'Kieferorthopädie',
      'contact.form.opt3': 'Allgemeine Kontrolle',
      'contact.form.messageLabel': 'Nachricht',
      'contact.form.message': 'Gibt es etwas, das wir wissen sollten?',
      'contact.form.submit': 'Termin anfragen',
      'contact.thanks.title': 'Danke, wir melden uns.',
      'contact.thanks.text': 'Sie erhalten innerhalb eines Werktags eine Antwort.',

      'footer.tagline': 'Eine kleine Premium-Zahnarztpraxis an der Fifth Avenue, New York. Ruhige, sorgfältige Arbeit für Menschen, die es richtig gemacht haben wollen.',
      'footer.explore': 'Entdecken',
      'footer.visit': 'Besuch',
      'footer.hours': 'Öffnungszeiten',
      'footer.hoursWeek': 'Mo \u2013 Fr \u00b7 8:00 \u2013 18:00',
      'footer.hoursSat': 'Sa \u00b7 10:00 \u2013 14:00',
      'footer.closed': 'Sonntag geschlossen',
      'footer.addressShort': '417 5th Ave, 9. OG \u00b7 NY 10001',
      'footer.copyright': '\u00a9 2026 Dentavia. Alle Rechte vorbehalten.',
      'footer.privacy': 'Datenschutz',
      'footer.terms': 'AGB',
      'footer.imprint': 'Impressum',

      'cookie.title': 'Eine kurze Notiz zu Cookies',
      'cookie.text': 'Wir verwenden einige notwendige Cookies, um die Seite am Laufen zu halten, und optionale Analytik, um zu verstehen, wie sie genutzt wird. Sie können die optionalen akzeptieren oder ablehnen.',
      'cookie.accept': 'Alle akzeptieren',
      'cookie.reject': 'Ablehnen',
    },
    tr: {
      'nav.about': 'Hakkımızda',
      'nav.treatments': 'Tedaviler',
      'nav.process': 'Süreç',
      'nav.team': 'Ekibimiz',
      'nav.results': 'Sonuçlar',
      'nav.faq': 'SSS',
      'nav.contact': 'İletişim',
      'nav.book': 'Randevu',
      'nav.bookCta': 'Randevu al',

      'hero.slide0.kicker': 'Premium diş hekimliği',
      'hero.slide0.title': 'Gülüşünüz,<br><em>yeniden tasarlandı.</em>',
      'hero.slide0.sub': "Fifth Avenue'de ciddi iş yapan küçük bir muayenehane — klinik gibi hissettirmeyen bir özenle.",
      'hero.slide0.cta1': 'Randevu al',
      'hero.slide0.cta2': 'Hikayemiz',
      'hero.slide1.kicker': 'Cerrahi hassasiyet',
      'hero.slide1.title': 'Ömür boyu<br><em>kalıcı implantlar.</em>',
      'hero.slide1.sub': '3D planlama, cerrahi rehberlerle yerleştirme, baştan sona aynı uzman tarafından restore edilir.',
      'hero.slide1.cta1': 'Teknolojimiz',
      'hero.slide1.cta2': 'Konsültasyon al',
      'hero.slide2.kicker': 'Kozmetik sanat',
      'hero.slide2.title': 'Özgüven,<br><em>teslim edildi.</em>',
      'hero.slide2.sub': 'Veneer, beyazlatma ve diş eti çalışması — her zaman istediğiniz dişlere benzeyecek şekilde tasarlandı.',
      'hero.slide2.cta1': 'Sonuçları gör',
      'hero.slide2.cta2': 'Tedavilerimiz',
      'hero.slide3.kicker': 'Güvenebileceğiniz ekip',
      'hero.slide3.title': 'Önce dinleyen<br><em>bir bakım.</em>',
      'hero.slide3.sub': 'Derin deneyime sahip sertifikalı uzmanlar. Tanıştığınız doktor, sizi tedavi eden doktordur.',
      'hero.slide3.cta1': 'Ekiple tanış',
      'hero.slide3.cta2': 'Randevu al',
      'hero.scroll': 'Aşağı',

      'marquee.0': "Fifth Avenue, New York",
      'marquee.1': 'Bilinçli olarak küçük bir muayenehane',
      'marquee.2': 'Her ziyarette aynı uzman',
      'marquee.3': 'Bekleme listesi yok, yukarı satış yok',
      'marquee.4': 'Önce plan, sonra tedavi',

      'about.kicker': 'Hikayemiz',
      'about.title': 'Sessiz mükemmelliğe<br>dayalı bir pratik.',
      'about.text': "Dentavia, 5th Avenue'de yıllardır sessiz bir sabit unsur. Hileler yok, yukarı satış yok. Sadece işini seven ve iyi yapan diş hekimleri — klinik gibi hissettirmeyen bir mekanda.",
      'about.text2': "Muayenehaneyi bilinçli olarak küçük tutuyoruz. Aynı doktorlar, aynı hijyenistler, aynı yüzler. Herkesi isimle tanırsınız, biz de dosya açmadan tıbbi geçmişinizi biliriz.",
      'about.quote': '"Bir implant için geldim ve ekip sayesinde kaldım. Gerçekten ilgileniyorlar."',
      'about.quoteBy': 'Hasta yorumu',

      'services.kicker': 'Tedaviler',
      'services.title': 'İhtiyacınız neyse,<br>muhtemelen yapıyoruz.',
      'services.text': "Rutin temizlikten tam ağız restorasyonuna kadar her plan bir konuşma ve tam röntgen setiyle başlar — fiyat teklifiyle değil. Bir şeye karar vermeden önce gördüğümüzü siz de görürsünüz.",
      'services.items.0.name': 'Gülüş tasarımı',
      'services.items.0.desc': 'Veneer, beyazlatma, diş eti şekillendirme. Bir dişe dokunmadan önce yeni gülüşünüzü ekranda görüyoruz.',
      'services.items.1.name': 'İmplant ve restorasyon',
      'services.items.1.desc': 'Tekli implant, tam ark, kemik grefti. 3D planlama, cerrahi rehberlerle yerleştirme.',
      'services.items.2.name': 'Ortodonti',
      'services.items.2.desc': 'Invisalign ve kendinden bağlı braketlerle göze çarpmayan, verimli diş dizilimi.',
      'services.items.3.name': 'Genel ve koruyucu',
      'services.items.3.desc': 'Temizlik, dolgu, kanal tedavisi — sıkıcı işler, istisnai düzeyde iyi.',
      'services.cta': 'Ziyaret planla',

      'process.kicker': 'Nasıl çalışırız',
      'process.title': 'Basit, öngörülebilir<br>bir çalışma biçimi.',
      'process.text': 'Sürpriz yok, devir yok, bekleme yok. Her seferinde aynı dört adım — ilk aramadan son kontrole kadar hep aynı uzman.',
      'process.steps.0.title': 'Dinle',
      'process.steps.0.desc': 'İlk ziyaretiniz bir muayene değil, bir konuşmadır. Dişlerinize bakmadan önce sizi dinleriz.',
      'process.steps.1.title': 'Planla',
      'process.steps.1.desc': 'Tam görüntüleme, yazılı plan ve kalem kalem maliyet. Bir şey imzalamadan önce gördüğümüzü siz de görürsünüz.',
      'process.steps.2.title': 'Tedavi et',
      'process.steps.2.desc': 'Konsültasyondan nihai restorasyona kadar aynı uzman. Stajyerlere devir asla.',
      'process.steps.3.title': 'Takip et',
      'process.steps.3.desc': 'Biz sizi ararız. Senaryo okuyan çağrı merkezi değil — sizi tedavi eden doktor, nasıl olduğunuzu sormak için arar.',

      'tech.kicker': 'Ekipman',
      'tech.title': 'Çoğu kliniğin 2010 model<br>röntgeni var. Bizde yok.',
      'tech.text': 'Pratiğimizi, randevuları kısaltan, teşhisleri daha doğru ve prosedürleri daha az invaziv hale getiren ekipmanlara yatırım yaptık. Farkı ilk ziyaretinizden itibaren hissedeceksiniz.',
      'tech.items.0.name': '3D CBCT konik ışınlı görüntüleme',
      'tech.items.0.desc': 'Tek bir düşük dozlu taramada tam görüntü — kemik, sinirler, sinüsler.',
      'tech.items.1.name': 'İntraoral tarayıcılar',
      'tech.items.1.desc': 'Ağzınızda artık macun yok. Bir dakikadan kısa sürede dijital ölçü.',
      'tech.items.2.name': 'Diyot lazer cerrahisi',
      'tech.items.2.desc': 'Daha hızlı iyileşme, daha az kanama, çoğu yumuşak doku işleminde dikiş yok.',
      'tech.items.3.name': 'CAD/CAM frezeleme',
      'tech.items.3.desc': 'Kron ve veneerler yerinde tasarlanır ve frezelenir, genellikle tek seansta.',
      'tech.chips.0': '3D CBCT',
      'tech.chips.1': 'iTero',
      'tech.chips.2': 'Yumuşak doku lazeri',
      'tech.chips.3': 'CEREC',
      'tech.chips.4': 'Cerrahi mikroskop',

      'team.kicker': 'Diş hekimleri',
      'team.title': 'Gerçek uzmanlar.<br>Stajyer yok.',
      'team.text': "Burada gördüğünüz her klinisyen, kendi alanında derin deneyime sahip sertifikalı bir uzmandır. Devretmiyoruz. Tanıştığınız doktor, sizi tedavi eden doktordur.",
      'team.text2': 'Ekipteki herkes aktif olarak sürekli eğitim alıyor ve her yıl uluslararası konferanslardan yeni teknikler ve araçlar getiriyoruz.',
      'team.doctors.0.name': 'Dr. Elias Vaughn',
      'team.doctors.0.spec': 'Protetik uzmanı',
      'team.doctors.0.bio': 'Karmaşık tam ağız rehabilitasyonu ve implant destekli restorasyonlar konusunda uzman. Columbia eğitimli.',
      'team.doctors.1.name': 'Dr. Maya Santos',
      'team.doctors.1.spec': 'Ortodontist',
      'team.doctors.1.bio': 'Invisalign Diamond Provider. Yetişkin hastalar için estetik dizilim, retansiyon odağıyla.',
      'team.doctors.2.name': 'Dr. Julian Kim',
      'team.doctors.2.spec': 'Ağız cerrahı',
      'team.doctors.2.bio': 'American Board of Oral and Maxillofacial Surgery üyesi. Minimal invaziv implant yerleştirmeye odaklı.',
      'team.doctors.3.name': 'Dr. Elena Rostova',
      'team.doctors.3.spec': 'Endodontist',
      'team.doctors.3.bio': 'Mikroskop destekli kanal tedavisi. Diğer muayenehanelerin geri çevirdiği karmaşık vakaları kabul etmesiyle tanınır.',
      'team.cta': 'Konsültasyon iste',

      'philosophy.kicker': 'Neye inanıyoruz',
      'philosophy.title': 'Bilinçli olarak küçük.<br>Tasarım gereği yavaş.',
      'philosophy.lead': 'Doğru kabul ettiğimiz kısa bir liste. Pratiğimizdeki her kararı şekillendiriyorlar — işe aldığımız uzmanlardan telefonu nasıl açtığımıza kadar.',
      'philosophy.principles.0': 'Asla devretmeyiz. Tanıştığınız doktor, sizi tedavi eden doktordur — ilk röntgenden son kontrole kadar.',
      'philosophy.principles.1': 'Bilinçli olarak küçük bir muayenehane. Aynı doktorlar, aynı hijyenistler, aynı yüzler. Herkesi isimle tanırsınız.',
      'philosophy.principles.2': 'Önce plan, sonra tedavi. Bir şey imzalamadan önce planı ve maliyeti görürsünüz.',
      'philosophy.principles.3': 'Bekleme listesi yok, yukarı satış yok, ziyaretin nasıl geçtiğini soran takip aramaları yok. İş kendini anlatır.',

      'results.kicker': 'Gerçek hastalar',
      'results.title': 'En sevdiğimiz<br>sonuçlardan bazıları.',
      'results.text': 'Aşağıdaki tüm vakalar muayenehanemizde tamamlandı. Stok fotoğraf yok, kompozit yok. Öncesi ve sonrası karşılaştırmak için kaydırıcıyı sürükleyin.',
      'results.quote': '"Veneer\'larım her zaman istediğim dişlere benziyor. İnsanlar fark ediyor ama anlayamıyor."',
      'results.quoteBy': 'Gülüş tasarımı hastası',
      'results.before': 'Önce',
      'results.after': 'Sonra',

      'testimonials.kicker': 'Onların sözleri',
      'testimonials.title': 'Hastalar birkaç ziyaret<br>sonrasında ne diyor.',
      'testimonials.items.0.text': '"Üç diş hekimi ve iki konsültasyondan sonra, çekmeceyi açmadan önce gerçekten dinleyen tek ofis burasıydı."',
      'testimonials.items.0.by': 'İlk kez gelen hasta',
      'testimonials.items.1.text': '"Dokuz yaşındaki kızım ne zaman dişçiye gideceğimizi soruyor. Başka bir şey söylemeye gerek yok."',
      'testimonials.items.1.by': 'Genç hastanın ebeveyni',
      'testimonials.items.2.text': '"Muayenehane klinik gibi hissettirmiyor. İş, ilgilenen insanlar tarafından yapılmış gibi görünüyor."',
      'testimonials.items.2.by': 'Uzun süreli hasta',
      'testimonials.items.3.text': '"Dehşete düşmüş geldim. Bu kadar beklediğime hayıflanarak çıktım. Her kuruş ve her dakika değer."',
      'testimonials.items.3.by': 'Gergin hasta',

      'faq.kicker': 'Aramadan önce',
      'faq.title': 'İnsanlar aramadan önce<br>neleri soruyor.',
      'faq.items.0.q': 'Sigorta kabul ediyor musunuz?',
      'faq.items.0.a': 'Çoğu plan için ağ dışındayız, ancak sizin adınıza talepleri biz sunuyoruz ve PPO kapsamındaki birçok hasta kısmi geri ödeme alıyor. Her tedaviden önce maliyeti her zaman önceden bildiririz.',
      'faq.items.1.q': 'İlk randevu ne kadar sürer?',
      'faq.items.1.a': 'Yaklaşık 60 dakika. Dinlemek, tam görüntü seti almak ve yazılı plan oluşturmak için kullanıyoruz. Fiyat teklifi değil, yanıtlar ve net bir yol haritasıyla ayrılırsınız.',
      'faq.items.2.q': 'Her şey tek ziyarette yapılabilir mi?',
      'faq.items.2.a': 'Bazen. Tek kronlar, veneerlar ve birçok temizlik, yerinde laboratuvarımız sayesinde aynı gün yapılabilir. Tam ağız restorasyonu ve implant vakaları, konforunuz ve en iyi sonuç için birden fazla ziyarete yayılır.',
      'faq.items.3.q': 'Taksit imkânı sunuyor musunuz?',
      'faq.items.3.a': 'Evet. Belirli bir eşiğin üzerindeki tedaviler için üçüncü bir taraf aracılığıyla %0 finansman sunuyoruz. Tüm seçenekleri — peşin ödeme dahil — siz karar vermeden önce sunarız.',
      'faq.items.4.q': 'Sadece temizlik mi istiyorum?',
      'faq.items.4.a': 'Yaptığımız işin çoğu bu. Aynı gün hijyenist randevuları sıklıkla mümkün, ve bizimkiler yolculuğa değer. Koruyucu bakım pratiğin temelidir.',
      'faq.items.5.q': 'Muayenehane erişilebilir mi?',
      'faq.items.5.a': 'Evet. Muayenehane zemin katta, sokaktan basamaksız erişim, ADA uyumlu tuvaletler ve daha sakin ortamı tercih eden hastalar için sessiz tedavi odaları sunuyoruz.',

      'contact.kicker': 'Bizi ziyaret edin',
      'contact.title': 'İlk randevunuzu<br>planlayalım.',
      'contact.text': 'Bize birkaç detay gönderin, bir iş günü içinde müsait zamanlarla yanıt verelim. Bekleme listesi yok, yükümlülük yok, ziyaretinizin nasıl geçtiğini soran takip aramaları yok.',
      'contact.addressKey': 'Adres',
      'contact.address': '417 Fifth Avenue, 9. Kat<br>New York, NY 10001',
      'contact.phoneKey': 'Telefon',
      'contact.phone': '+1 (212) 555-0198',
      'contact.hoursKey': 'Saatler',
      'contact.hours': 'Pzt \u2013 Cum \u00b7 8:00 \u2013 18:00<br>Cmt \u00b7 10:00 \u2013 14:00',
      'contact.emailKey': 'E-posta',
      'contact.email': 'merhaba@dentavia.nyc',
      'contact.follow': 'Bizi takip edin',
      'contact.form.nameLabel': 'Ad',
      'contact.form.name': 'Adınız',
      'contact.form.emailLabel': 'E-posta',
      'contact.form.email': 'E-posta',
      'contact.form.phoneLabel': 'Telefon',
      'contact.form.phone': 'Telefon (opsiyonel)',
      'contact.form.treatmentLabel': 'Tedavi',
      'contact.form.treatment': 'Tedavi',
      'contact.form.opt0': 'Gülüş tasarımı',
      'contact.form.opt1': 'İmplant',
      'contact.form.opt2': 'Ortodonti',
      'contact.form.opt3': 'Genel kontrol',
      'contact.form.messageLabel': 'Mesaj',
      'contact.form.message': 'Bilmemiz gereken bir şey var mı?',
      'contact.form.submit': 'Randevu talep et',
      'contact.thanks.title': 'Teşekkürler, sizinle iletişime geçeceğiz.',
      'contact.thanks.text': 'Bir iş günü içinde yanıt bekleyin.',

      'footer.tagline': "Fifth Avenue, New York'ta küçük bir premium diş hekimliği muayenehanesi. Doğru yapılmasını isteyen insanlar için sessiz, özenli iş.",
      'footer.explore': 'Keşfet',
      'footer.visit': 'Ziyaret',
      'footer.hours': 'Saatler',
      'footer.hoursWeek': 'Pzt \u2013 Cum \u00b7 8:00 \u2013 18:00',
      'footer.hoursSat': 'Cmt \u00b7 10:00 \u2013 14:00',
      'footer.closed': 'Pazar kapalı',
      'footer.addressShort': '417 5th Ave, 9. Kat \u00b7 NY 10001',
      'footer.copyright': '\u00a9 2026 Dentavia. Tüm hakları saklıdır.',
      'footer.privacy': 'Gizlilik',
      'footer.terms': 'Şartlar',
      'footer.imprint': 'Künye',

      'cookie.title': 'Çerezler hakkında kısa bir not',
      'cookie.text': 'Sitenin çalışması için birkaç temel çerez ve nasıl kullanıldığını anlamak için isteğe bağlı analiz kullanıyoruz. İsteğe bağlı olanları kabul edebilir veya reddedebilirsiniz.',
      'cookie.accept': 'Tümünü kabul et',
      'cookie.reject': 'Reddet',
    }
  };

  let currentLang = localStorage.getItem('dentavia-lang') || 'en';

  function applyLang(lang) {
    if (!i18n[lang]) lang = 'en';
    currentLang = lang;
    localStorage.setItem('dentavia-lang', lang);
    document.documentElement.lang = lang;

    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });
    document.querySelectorAll('.lang-switch button[data-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  // ======================
  // ELEMENTS
  // ======================
  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const sections = document.querySelectorAll('section[id], footer');
  const navLinks = document.querySelectorAll('.header .nav a');

  // section bg colors for header contrast
  const sectionBgs = {
    hero: 'dark',
    about: 'light',
    services: 'light',
    process: 'light',
    tech: 'light',
    team: 'light',
    philosophy: 'light',
    results: 'dark',
    testimonials: 'light',
    faq: 'light',
    contact: 'light',
  };

  // ======================
  // HEADER: scroll state + active section + dark detection
  // ======================
  let currentSection = 'hero';
  function updateHeader() {
    const scrollY = window.scrollY;
    const isScrolled = scrollY > 60;
    header.classList.toggle('scrolled', isScrolled);

    if (!isScrolled) {
      const bg = sectionBgs[currentSection] || 'light';
      header.classList.toggle('over-dark', bg === 'dark');
    } else {
      header.classList.remove('over-dark');
    }
  }

  function updateActiveNav() {
    let bestId = currentSection;
    let bestRatio = 0;
    sections.forEach(s => {
      const r = s.getBoundingClientRect();
      const top = Math.max(0, -r.top);
      const visible = Math.min(r.height, window.innerHeight - r.top) - top;
      const ratio = Math.max(0, visible / window.innerHeight);
      if (ratio > bestRatio) { bestRatio = ratio; bestId = s.id; }
    });
    if (bestId !== currentSection) {
      currentSection = bestId;
      updateHeader();
    }
    navLinks.forEach(a => {
      const href = a.getAttribute('href') || '';
      a.classList.toggle('active', href === '#' + bestId);
    });
  }

  // ======================
  // SCROLL PROGRESS
  // ======================
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? (window.scrollY / h) * 100 : 0;
    scrollProgress.style.width = p + '%';
  }

  let scrollRaf = null;
  window.addEventListener('scroll', () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      updateActiveNav();
      updateHeader();
      updateScrollProgress();
      scrollRaf = null;
    });
  }, { passive: true });

  // ======================
  // SMOOTH SCROLL for anchor links
  // ======================
  function getHeaderHeight() {
    return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 76;
  }
  function smoothScrollTo(target) {
    const headerH = getHeaderHeight();
    const y = target.getBoundingClientRect().top + window.scrollY - headerH + 1;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  document.addEventListener('click', (e) => {
    // language switch
    const langBtn = e.target.closest('.lang-switch button[data-lang]');
    if (langBtn) {
      e.preventDefault();
      applyLang(langBtn.dataset.lang);
      return;
    }
    // anchor links
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#' || href.length < 2) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    smoothScrollTo(target);
    closeMobileMenu();
  });

  // ======================
  // MOBILE MENU
  // ======================
  function closeMobileMenu() {
    if (!burger || !mobileMenu) return;
    burger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }
  function openMobileMenu() {
    if (!burger || !mobileMenu) return;
    burger.classList.add('active');
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  if (burger && mobileMenu) {
    burger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mobileMenu.classList.contains('active')) closeMobileMenu();
      else openMobileMenu();
    });
  }

  // ======================
  // HERO SLIDER
  // ======================
  const heroSlider = document.getElementById('heroSlider');
  const heroBg = document.getElementById('heroBg');
  const heroDotsEl = document.getElementById('heroDots');

  if (heroSlider && heroBg && heroDotsEl) {
    const frames = Array.from(heroSlider.querySelectorAll('.hero-frame'));
    let heroIndex = 0;
    let heroTimer;

    frames.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'hero-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'Slide ' + (i + 1));
      d.addEventListener('click', (e) => {
        e.stopPropagation();
        goHero(i, true);
      });
      heroDotsEl.appendChild(d);
    });
    const dots = Array.from(heroDotsEl.querySelectorAll('.hero-dot'));

    function setHeroBg() {
      const url = frames[heroIndex].dataset.img;
      heroBg.style.backgroundImage = `url(${url})`;
    }

    function goHero(i, restart) {
      heroIndex = (i + frames.length) % frames.length;
      frames.forEach((f, j) => f.classList.toggle('active', j === heroIndex));
      dots.forEach((d, j) => d.classList.toggle('active', j === heroIndex));
      heroBg.style.opacity = '0';
      setTimeout(() => {
        setHeroBg();
        setTimeout(() => { heroBg.style.opacity = '0.5'; }, 80);
      }, 500);
      if (restart) restartAuto();
    }

    function next() { goHero(heroIndex + 1, false); }
    function startAuto() { stopAuto(); heroTimer = setInterval(next, 5500); }
    function stopAuto() { if (heroTimer) clearInterval(heroTimer); }
    function restartAuto() { stopAuto(); startAuto(); }

    setHeroBg();
    startAuto();
    heroSlider.addEventListener('mouseenter', stopAuto);
    heroSlider.addEventListener('mouseleave', startAuto);

    if (window.matchMedia('(min-width: 901px)').matches) {
      const hero = document.getElementById('hero');
      if (hero) {
        hero.addEventListener('mousemove', (e) => {
          const x = (e.clientX / window.innerWidth - 0.5) * 2;
          const y = (e.clientY / window.innerHeight - 0.5) * 2;
          heroBg.style.transform = `translate3d(${x * -12}px, ${y * -8}px, 0) scale(1.05)`;
        });
        hero.addEventListener('mouseleave', () => {
          heroBg.style.transform = '';
        });
      }
    }
  }

  // ======================
  // BA SLIDER
  // ======================
  const ba = document.getElementById('ba');
  if (ba) {
    const clip = document.getElementById('baClip');
    const bar = document.getElementById('baBar');
    const baseImg = ba.querySelector('.ba-base');
    const afterImg = clip.querySelector('img');
    let dragging = false;

    const pairs = [
      { b: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1400&q=85', a: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1400&q=85' },
      { b: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1400&q=85', a: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1400&q=85' },
      { b: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1400&q=85', a: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=1400&q=85' },
      { b: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=1400&q=85', a: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1400&q=85' },
    ];

    function setPos(p) {
      p = Math.max(0, Math.min(100, p));
      clip.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
      bar.style.left = p + '%';
    }

    function update(x) {
      const r = ba.getBoundingClientRect();
      const p = ((x - r.left) / r.width) * 100;
      setPos(p);
    }

    ba.addEventListener('mousedown', (e) => { dragging = true; update(e.clientX); e.preventDefault(); });
    window.addEventListener('mousemove', (e) => { if (dragging) update(e.clientX); });
    window.addEventListener('mouseup', () => { dragging = false; });
    ba.addEventListener('touchstart', (e) => { dragging = true; update(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchmove', (e) => { if (dragging) update(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchend', () => { dragging = false; });

    const baDots = Array.from(document.querySelectorAll('.ba-dot'));
    baDots.forEach((d) => {
      d.addEventListener('click', () => {
        const i = parseInt(d.dataset.pair);
        baDots.forEach((x) => x.classList.remove('active'));
        d.classList.add('active');
        baseImg.src = pairs[i].b;
        afterImg.src = pairs[i].a;
        setPos(50);
      });
    });
  }

  // ======================
  // 3D TILT
  // ======================
  if (window.matchMedia('(min-width: 901px)').matches) {
    document.querySelectorAll('.tilt-img').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        const img = el.querySelector('img');
        if (img) img.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${y * -6}deg)`;
      });
      el.addEventListener('mouseleave', () => {
        const img = el.querySelector('img');
        if (img) img.style.transform = '';
      });
    });
  }

  // ======================
  // FORM
  // ======================
  const form = document.getElementById('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const thanks = document.getElementById('formThanks');
      if (thanks) {
        thanks.classList.add('show');
        setTimeout(() => { thanks.classList.remove('show'); form.reset(); }, 4500);
      }
    });
  }

  // ======================
  // COOKIE BANNER
  // ======================
  const cookie = document.getElementById('cookie');
  const cookieAccept = document.getElementById('cookieAccept');
  const cookieReject = document.getElementById('cookieReject');
  if (cookie) {
    if (!localStorage.getItem('dentavia-cookie')) {
      setTimeout(() => cookie.classList.add('show'), 1200);
    }
    const dismiss = (val) => {
      localStorage.setItem('dentavia-cookie', val);
      cookie.classList.remove('show');
    };
    if (cookieAccept) cookieAccept.addEventListener('click', () => dismiss('accepted'));
    if (cookieReject) cookieReject.addEventListener('click', () => dismiss('rejected'));
  }

  // ======================
  // REVEAL ANIMATIONS (with stagger for siblings)
  // ======================
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const siblings = el.parentElement
          ? el.parentElement.querySelectorAll(':scope > .reveal')
          : [];
        let idx = 0;
        siblings.forEach((s, i) => { if (s === el) idx = i; });
        setTimeout(() => el.classList.add('in'), idx * 90);
        revealObs.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  // ======================
  // INIT
  // ======================
  applyLang(currentLang);
  updateHeader();
  updateActiveNav();
  updateScrollProgress();

  // loader
  const loader = document.getElementById('loader');
  const fill = document.querySelector('.loader-bar-fill');
  if (loader && fill) {
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => {
      fill.style.transition = 'width 0.6s ease';
      fill.style.width = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        document.documentElement.style.overflow = '';
      }, 700);
    }, 100);
  }
})();
