<?php

/**
 * Demo content for The Kiln House — a fictional museum of making in Stoke-on-Trent.
 * All copy is original. Images are fetched from Wikimedia Commons by the `img` search
 * queries (openly licensed, credited on each asset) — see App\Showcase\Seed\ImageLibrary.
 *
 * References to other entries use "section:slug". Blocks are [type, fields].
 * Dates are relative to "now" so the site always has current + upcoming content.
 *
 * Used by: ddev artisan showcase:seed
 */

$d = fn (string $modify): string => now()->modify($modify)->format('Y-m-d');
$dt = fn (string $modify, string $time): string => now()->modify($modify)->format('Y-m-d').' '.$time;

return [

    'topics' => [
        ['title' => 'Ceramics', 'slug' => 'ceramics', 'summary' => 'Clay in every form: thrown, slip-cast, hand-built and fired.'],
        ['title' => 'Glass', 'slug' => 'glass', 'summary' => 'Blown, cast and kiln-formed glass, from studio pieces to architecture.'],
        ['title' => 'Woodwork', 'slug' => 'woodwork', 'summary' => 'Turning, joinery and green woodworking.'],
        ['title' => 'Textiles', 'slug' => 'textiles', 'summary' => 'Weaving, dyeing and the long history of cloth.'],
        ['title' => 'Metalwork', 'slug' => 'metalwork', 'summary' => 'Forging, casting and silversmithing.'],
        ['title' => 'Craft & Industry', 'slug' => 'craft-and-industry', 'summary' => 'Where the workshop meets the factory floor.'],
    ],

    'artists' => [
        [
            'title' => 'Mara Ellison', 'slug' => 'mara-ellison', 'nationality' => 'GB', 'img' => 'potter wheel throwing clay hands',
            'summary' => 'Stoke-born potter whose tall, ash-glazed jars borrow their profiles from the bottle ovens she grew up beside.',
            'body' => "Mara Ellison trained as a mould-maker in one of the last working potbanks in Longton before setting up her own wood-fired kiln in 2009.\n\nHer work is **slow by design**: a single firing takes four days and two tonnes of offcut timber. The ash that settles on her pots during that time becomes the glaze.\n\n> \"The kiln does half the work. My job is to give it something worth finishing.\"",
            'images' => ['wood fired stoneware jar ash glaze', 'anagama kiln firing'],
        ],
        [
            'title' => 'Tomasz Wierzbicki', 'slug' => 'tomasz-wierzbicki', 'nationality' => 'PL', 'img' => 'glassblower furnace',
            'summary' => 'Glassblower working at the edge of control — vessels pulled thin enough to bend light into lines.',
            'body' => "Tomasz Wierzbicki learned to blow glass in Krosno and now runs a hot shop in the Potteries with two former apprentices.\n\nHis *Meridian* series stretches molten glass across a steel frame until it holds a single, unbroken curve.",
            'images' => ['blown glass vessels studio', 'glassblowing pipe molten glass'],
        ],
        [
            'title' => 'Aiko Brennan', 'slug' => 'aiko-brennan', 'nationality' => 'IE', 'img' => 'handloom weaving',
            'summary' => 'Weaver and natural dyer mapping the colours of a single Irish hillside across a year.',
            'body' => "Aiko Brennan collects plants from one hillside in County Clare each month and dyes wool with whatever she finds.\n\nThe resulting tapestries are calendars: twelve bands of colour, each one a month, none of them repeatable.",
            'images' => ['natural dye wool skeins', 'tapestry loom weaving detail'],
        ],
        [
            'title' => 'Samuel Okoro', 'slug' => 'samuel-okoro', 'nationality' => 'NG', 'img' => 'wood turning lathe',
            'summary' => 'Woodturner using storm-felled urban trees to make vessels that record where they grew.',
            'body' => "Samuel Okoro works only with timber from trees felled in British cities — street planes, park oaks, cemetery yews.\n\nEach bowl is stamped with the postcode of its tree.",
            'images' => ['turned wooden bowl', 'wood grain burl'],
        ],
        [
            'title' => 'Ingrid Halvorsen', 'slug' => 'ingrid-halvorsen', 'nationality' => 'NO', 'img' => 'blacksmith forge anvil',
            'summary' => 'Blacksmith and toolmaker who forges the tools other makers in this museum use.',
            'body' => "Ingrid Halvorsen began as a farrier in Telemark. Today she makes chisels, gouges and knives for woodworkers across Europe.\n\nHer exhibition pieces are tools that have been *used to destruction* by the makers she supplies — then returned to her.",
            'images' => ['hand forged chisels tools', 'blacksmith hammer hot iron'],
        ],
        [
            'title' => 'Priya Lal', 'slug' => 'priya-lal', 'nationality' => 'IN', 'img' => 'slip cast porcelain',
            'summary' => 'Ceramic designer reviving industrial slip-casting moulds for short-run porcelain.',
            'body' => "Priya Lal rescues plaster moulds from closed factories and casts new work from them, often combining parts from two or three different decades.\n\nThe seams are left visible on purpose.",
            'images' => ['porcelain tableware', 'plaster moulds pottery factory'],
        ],
        [
            'title' => 'Jonah Reyes', 'slug' => 'jonah-reyes', 'nationality' => 'US', 'img' => 'silversmith workshop',
            'summary' => 'Silversmith raising vessels from flat sheet using only hammers and stakes.',
            'body' => "Jonah Reyes spent ten years as a sheet-metal worker in the aerospace industry before turning to silver.\n\nHe raises each vessel from a single flat disc — a process that can involve forty thousand hammer blows.",
            'images' => ['silver bowl hammered', 'metal raising hammer stake'],
        ],
        [
            'title' => 'Hollis & Fenn', 'slug' => 'hollis-and-fenn', 'nationality' => 'GB', 'img' => 'furniture workshop joinery',
            'summary' => 'Furniture studio of two makers building chairs that are designed to be repaired, not replaced.',
            'body' => "Hollis & Fenn publish full repair drawings for every chair they make.\n\nTheir workshop takes in broken chairs of any age, and their exhibition space shows the before and after.",
            'images' => ['windsor chair', 'woodworking joinery dovetail'],
        ],
    ],

    'exhibitions' => [
        [
            'title' => 'Fire & Form', 'slug' => 'fire-and-form', 'img' => 'bottle kiln stoke on trent',
            'startDate' => $d('-2 months'), 'endDate' => $d('+3 months'), 'featured' => true,
            'summary' => 'Two hundred years of the Potteries told through the kiln — from bottle ovens to electric studios.',
            'artists' => ['artists:mara-ellison', 'artists:priya-lal'], 'topics' => ['topics:ceramics', 'topics:craft-and-industry'],
            'blocks' => [
                ['textBlock', ['heading' => 'A city built around fire', 'body' => "At its peak, Stoke-on-Trent had more than **2,000 bottle ovens**. Their smoke defined the skyline and the lungs of everyone who lived beneath it.\n\n*Fire & Form* follows clay from the marl pit to the dinner table, and asks what changed when the ovens went cold."]],
                ['imageBlock', ['img' => 'bottle oven interior', 'caption' => 'Inside a restored bottle oven. Saggars were stacked to the crown.']],
                ['quoteBlock', ['quote' => 'You could tell the day of the week by the colour of the sky.', 'attribution' => 'Former placer, Longton, 1958']],
                ['galleryBlock', ['heading' => 'In the galleries', 'images' => ['saggar pottery', 'pottery glazing', 'stoneware teapot']]],
                ['ctaBlock', ['heading' => 'Book a kiln-side tour', 'summary' => 'Join a curator inside our working bottle oven every Saturday.', 'linkField' => ['type' => 'entry', 'ref' => 'events:kiln-side-tour', 'label' => 'See tour dates']]],
            ],
        ],
        [
            'title' => 'Liquid Light', 'slug' => 'liquid-light', 'img' => 'studio glass art exhibition',
            'startDate' => $d('-3 weeks'), 'endDate' => $d('+4 months'), 'featured' => true,
            'summary' => 'Contemporary glass that bends, catches and holds light — including a live hot shop in the gallery.',
            'artists' => ['artists:tomasz-wierzbicki'], 'topics' => ['topics:glass'],
            'blocks' => [
                ['textBlock', ['heading' => 'Glass, in motion', 'body' => "For the first time, our east gallery houses a **working furnace**. Glassblowers from Tomasz Wierzbicki's studio demonstrate four times a day.\n\nFinished pieces from each session join the exhibition the following week, so the show grows as it runs."]],
                ['videoBlock', ['videoUrl' => ['type' => 'url', 'value' => 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Kosta-Boda_vinglas%2C_2018.webm'], 'caption' => 'Making a wine glass at Kosta Boda. Video: CC BY-SA 4.0, via Wikimedia Commons.']],
                ['galleryBlock', ['heading' => 'Selected works', 'images' => ['colored glass vase', 'glass sculpture light', 'stained glass window']]],
            ],
        ],
        [
            'title' => 'The Mended Chair', 'slug' => 'the-mended-chair', 'img' => 'antique wooden chair',
            'startDate' => $d('+3 weeks'), 'endDate' => $d('+6 months'), 'featured' => true,
            'summary' => 'Forty chairs, four centuries of repair: a case for furniture that is built to be fixed.',
            'artists' => ['artists:hollis-and-fenn', 'artists:samuel-okoro'], 'topics' => ['topics:woodwork'],
            'blocks' => [
                ['textBlock', ['heading' => 'Repair as design', 'body' => "Every chair in this exhibition has been broken and mended at least once. Some have been repaired a dozen times by different hands over three hundred years.\n\nHollis & Fenn's new commission sits alongside them — with its repair drawings printed on the gallery wall."]],
                ['imageBlock', ['img' => 'chair repair woodworking', 'caption' => 'A ladder-back chair with four generations of repairs.']],
            ],
        ],
        [
            'title' => 'Common Thread', 'slug' => 'common-thread', 'img' => 'textile mill looms',
            'startDate' => $d('-5 months'), 'endDate' => $d('-1 month'), 'featured' => false,
            'summary' => 'Hand and machine in conversation: weaving from mill floors to a single Irish hillside.',
            'artists' => ['artists:aiko-brennan'], 'topics' => ['topics:textiles', 'topics:craft-and-industry'],
            'blocks' => [
                ['textBlock', ['heading' => 'Closed — thank you for visiting', 'body' => 'Highlights from *Common Thread* are now on show in our permanent collection on the second floor.']],
            ],
        ],
        [
            'title' => 'Hammer & Hand', 'slug' => 'hammer-and-hand', 'img' => 'blacksmith workshop tools wall',
            'startDate' => $d('+2 months'), 'endDate' => $d('+8 months'), 'featured' => false,
            'summary' => 'Tools made by makers, for makers — and what they look like after a lifetime of use.',
            'artists' => ['artists:ingrid-halvorsen', 'artists:jonah-reyes'], 'topics' => ['topics:metalwork'],
            'blocks' => [
                ['textBlock', ['heading' => 'Coming soon', 'body' => 'Ingrid Halvorsen and Jonah Reyes bring the forge and the silversmith\'s bench into the museum for six months.']],
            ],
        ],
        [
            'title' => 'Made in the Potteries', 'slug' => 'made-in-the-potteries', 'img' => 'wedgwood jasperware',
            'startDate' => $d('-3 years'), 'endDate' => null, 'permanent' => true, 'featured' => false,
            'summary' => 'Our permanent collection: the people, factories and objects that made Stoke the world\'s pottery capital.',
            'artists' => [], 'topics' => ['topics:ceramics', 'topics:craft-and-industry'],
            'blocks' => [
                ['textBlock', ['heading' => 'Always on', 'body' => 'Free to visit every day we\'re open. Start on the ground floor and work your way up through two centuries of making.']],
                ['galleryBlock', ['heading' => 'From the collection', 'images' => ['victorian pottery', 'transferware plate blue', 'toby jug']]],
            ],
        ],
    ],

    'events' => [
        ['title' => 'Kiln-side Tour', 'slug' => 'kiln-side-tour', 'img' => 'bottle kiln gladstone pottery', 'eventDate' => $dt('next saturday', '11:00'), 'locationName' => 'Bottle oven courtyard', 'exhibition' => 'exhibitions:fire-and-form', 'topics' => ['topics:ceramics'], 'ticket' => 'https://example.com/tickets/kiln-tour',
            'summary' => 'A 45-minute curator-led tour inside our restored bottle oven.'],
        ['title' => 'Throwing for Beginners', 'slug' => 'throwing-for-beginners', 'img' => 'pottery class wheel', 'eventDate' => $dt('+10 days', '18:30'), 'locationName' => 'Clay studio', 'exhibition' => null, 'topics' => ['topics:ceramics'], 'ticket' => 'https://example.com/tickets/throwing',
            'summary' => 'Three evenings at the wheel. Clay, glazes and firing included.'],
        ['title' => 'Hot Shop Late', 'slug' => 'hot-shop-late', 'img' => 'glass furnace glory hole', 'eventDate' => $dt('+2 weeks', '19:00'), 'locationName' => 'East gallery', 'exhibition' => 'exhibitions:liquid-light', 'topics' => ['topics:glass'], 'ticket' => 'https://example.com/tickets/hot-shop-late',
            'summary' => 'Live glassblowing, a bar and a DJ set in the glow of the furnace.'],
        ['title' => 'In Conversation: Mara Ellison', 'slug' => 'in-conversation-mara-ellison', 'img' => 'ceramic artist talk', 'eventDate' => $dt('+3 weeks', '18:00'), 'locationName' => 'Lecture theatre', 'exhibition' => 'exhibitions:fire-and-form', 'topics' => ['topics:ceramics'], 'ticket' => 'https://example.com/tickets/mara-ellison',
            'summary' => 'The potter talks wood, ash and four-day firings with our head of collections.'],
        ['title' => 'Repair Café', 'slug' => 'repair-cafe', 'img' => 'repair cafe volunteers', 'eventDate' => $dt('+5 weeks', '10:00'), 'locationName' => 'Learning centre', 'exhibition' => 'exhibitions:the-mended-chair', 'topics' => ['topics:woodwork', 'topics:textiles'], 'ticket' => 'https://example.com/tickets/repair-cafe',
            'summary' => 'Bring something broken. Our volunteers will help you fix it — free.'],
        ['title' => 'Natural Dye Workshop', 'slug' => 'natural-dye-workshop', 'img' => 'natural dyeing pots plants', 'eventDate' => $dt('+6 weeks', '13:00'), 'locationName' => 'Clay studio', 'exhibition' => null, 'topics' => ['topics:textiles'], 'ticket' => 'https://example.com/tickets/natural-dye',
            'summary' => 'Dye a skein of wool with plants foraged from the museum garden.'],
        ['title' => 'Forge Open Day', 'slug' => 'forge-open-day', 'img' => 'blacksmith demonstration', 'eventDate' => $dt('+9 weeks', '10:30'), 'locationName' => 'Bottle oven courtyard', 'exhibition' => 'exhibitions:hammer-and-hand', 'topics' => ['topics:metalwork'], 'ticket' => 'https://example.com/tickets/forge-open-day',
            'summary' => 'Watch Ingrid Halvorsen forge a chisel from bar stock, start to finish.'],
        ['title' => 'Family Clay Morning', 'slug' => 'family-clay-morning', 'img' => 'children clay modelling', 'eventDate' => $dt('next sunday', '10:00'), 'locationName' => 'Learning centre', 'exhibition' => null, 'topics' => ['topics:ceramics'], 'ticket' => 'https://example.com/tickets/family-clay',
            'summary' => 'Squish, pinch and coil. For ages 4–11 with a grown-up.'],
    ],

    'news' => [
        ['title' => 'Our bottle oven fires again', 'slug' => 'our-bottle-oven-fires-again', 'img' => 'bottle kiln smoke', 'postDate' => '-3 days', 'topics' => ['topics:ceramics'], 'related' => ['exhibitions:fire-and-form', 'events:kiln-side-tour'],
            'summary' => 'For the first time since 1964, the oven in our courtyard has been lit for a full firing.',
            'body' => "Last weekend, a team of volunteers, former potbank workers and Mara Ellison spent **72 hours** feeding the oven in our courtyard.\n\n## Why now?\n\nThe Clean Air Act ended coal firing in the Potteries. Our oven has been fired with sustainably sourced wood under a special licence, with emissions monitored throughout.\n\n## What came out\n\nAround 400 pieces survived — about two in three. The best of them are now on show in *Fire & Form*."],
        ['title' => 'Liquid Light opens with a live hot shop', 'slug' => 'liquid-light-opens', 'img' => 'glassblowing demonstration audience', 'postDate' => '-3 weeks', 'topics' => ['topics:glass'], 'related' => ['exhibitions:liquid-light'],
            'summary' => 'Our east gallery now houses a working glass furnace — and the exhibition grows every week.',
            'body' => "Installing a 1,100°C furnace in a Grade II listed building took eighteen months of planning.\n\nThe result is an exhibition that changes daily: work blown in the morning sessions is annealed overnight and goes on display the next week."],
        ['title' => 'Call for chairs', 'slug' => 'call-for-chairs', 'img' => 'old chairs stacked', 'postDate' => '-6 weeks', 'topics' => ['topics:woodwork'], 'related' => ['exhibitions:the-mended-chair', 'events:repair-cafe'],
            'summary' => 'Have a chair with a story — and a few repairs? We\'d like to borrow it.',
            'body' => "For *The Mended Chair* we're looking for chairs that have been repaired, ideally more than once, and ideally by more than one person.\n\nTell us its story using the contact form and we'll be in touch."],
        ['title' => 'New apprenticeships in mould-making', 'slug' => 'new-apprenticeships', 'img' => 'pottery mould making workshop', 'postDate' => '-2 months', 'topics' => ['topics:ceramics', 'topics:craft-and-industry'], 'related' => ['artists:priya-lal'],
            'summary' => 'Four paid two-year apprenticeships to keep an endangered Potteries skill alive.',
            'body' => "Mould-making is on the Heritage Crafts Red List. Working with local manufacturers, we're funding four apprentices to learn it from the last generation who did it for a living.\n\nApplications open in the spring."],
        ['title' => 'Common Thread: what you told us', 'slug' => 'common-thread-what-you-told-us', 'img' => 'woven textile colourful', 'postDate' => '-4 weeks', 'topics' => ['topics:textiles'], 'related' => ['exhibitions:common-thread'],
            'summary' => 'More than 3,000 visitors left a thread on our community loom. Here\'s what they wove.',
            'body' => "The community loom at the heart of *Common Thread* is now a 14-metre length of cloth.\n\nIt will hang in the entrance hall from next month."],
        ['title' => 'The Kiln House goes carbon-literate', 'slug' => 'carbon-literate', 'img' => 'solar panels roof historic building', 'postDate' => '-3 months', 'topics' => ['topics:craft-and-industry'], 'related' => [],
            'summary' => 'Every member of staff has now completed carbon literacy training — here\'s what changes.',
            'body' => "From electric kilns on a green tariff to wood-fired firings only with certified fuel, we've published our full environmental plan.\n\nIt's a working document: tell us where we can do better."],
    ],

    // Structure pages: parent slug (or null), blocks as above.
    'pages' => [
        ['title' => 'About', 'slug' => 'about', 'parent' => null, 'img' => 'brick factory building courtyard',
            'summary' => 'A museum of making in a working pottery, in the heart of the Potteries.',
            'blocks' => [
                ['textBlock', ['heading' => 'Who we are', 'body' => "The Kiln House is an independent museum of making, housed in a nineteenth-century potbank in Stoke-on-Trent.\n\nWe collect, show and — most importantly — **teach** the skills of making things by hand."]],
                ['relatedBlock', ['heading' => 'Find out more', 'relatedEntries' => ['pages:history', 'pages:the-building']]],
            ]],
        ['title' => 'Our History', 'slug' => 'history', 'parent' => 'about', 'img' => 'historic pottery factory',
            'summary' => 'From working potbank to museum: 180 years on one site.',
            'blocks' => [
                ['textBlock', ['heading' => '1846 — 1964', 'body' => 'Built as a small earthenware works, the site made tableware for export until coal firing ended in 1964.']],
                ['textBlock', ['heading' => '1964 — today', 'body' => 'Saved from demolition by a community trust in 1979, the buildings reopened as The Kiln House in 2012.']],
            ]],
        ['title' => 'The Building', 'slug' => 'the-building', 'parent' => 'about', 'img' => 'industrial heritage brick chimney',
            'summary' => 'A Grade II listed potbank with one of the last complete bottle ovens in the city.',
            'blocks' => [
                ['imageBlock', ['img' => 'bottle kiln exterior brick', 'caption' => 'Our bottle oven, restored in 2019.']],
            ]],
        ['title' => 'Visit', 'slug' => 'visit', 'parent' => null, 'img' => 'museum entrance',
            'summary' => 'Opening times, getting here and accessibility.',
            'blocks' => [
                ['hoursBlock', ['heading' => 'Opening hours', 'openingHours' => [['days' => 'Tuesday – Sunday', 'hours' => '10:00 – 17:00'], ['days' => 'Thursday lates', 'hours' => '10:00 – 21:00'], ['days' => 'Monday', 'hours' => 'Closed (except bank holidays)']]]],
                ['mapBlock', ['locationName' => 'The Kiln House, Saggar Lane, Stoke-on-Trent', 'latitude' => 53.0027, 'longitude' => -2.1794]],
                ['textBlock', ['heading' => 'Accessibility', 'body' => "Step-free access to all galleries except the inside of the bottle oven, which we show in full on a live camera in the courtyard.\n\nQuiet hours run every Sunday from 10:00 to 11:00."]],
            ]],
        ['title' => 'Contact', 'slug' => 'contact', 'parent' => null, 'img' => 'museum reception desk',
            'summary' => 'Questions, lending enquiries and group bookings.',
            'blocks' => [
                ['textBlock', ['heading' => 'Get in touch', 'body' => 'Use the form below or email **hello@thekilnhouse.example**. We aim to reply within two working days.']],
            ]],
        ['title' => 'Support Us', 'slug' => 'support-us', 'parent' => null, 'img' => 'pottery workshop community',
            'summary' => 'Membership, donations and volunteering.',
            'blocks' => [
                ['ctaBlock', ['heading' => 'Become a member', 'summary' => 'Free entry to every exhibition, members\' evenings and 10% off workshops.', 'linkField' => ['type' => 'url', 'value' => 'https://example.com/membership', 'label' => 'Join today']]],
            ]],
    ],

    'home' => [
        'img' => 'pottery studio shelves bisque',
        'heading' => 'A museum of making.',
        'eyebrow' => 'The Kiln House · Stoke-on-Trent · Since 1846',
        'tagline' => 'Clay, glass, wood & human hands.',
        'intro' => 'Clay, glass and wood. Three ways to see the work of human hands.',
        'visitImg' => 'bottle kiln gladstone pottery',
        'summary' => 'A museum of making in the heart of the Potteries. See it made, learn to make it, take it home.',
        'featured' => ['exhibitions:fire-and-form', 'exhibitions:liquid-light', 'exhibitions:the-mended-chair'],
        'blocks' => [
            ['textBlock', ['heading' => 'Made by hand, since 1846', 'body' => 'The Kiln House is a working potbank turned museum. Our galleries, studios and bottle oven are open six days a week — and entry to the permanent collection is always free.']],
            ['relatedBlock', ['heading' => 'What\'s on', 'relatedEntries' => ['events:kiln-side-tour', 'events:hot-shop-late', 'events:family-clay-morning']]],
            ['quoteBlock', ['quote' => 'The best museum I\'ve been to where they let you get your hands dirty.', 'attribution' => 'Visitor book, 2026']],
            ['ctaBlock', ['heading' => 'Plan your visit', 'summary' => 'Open Tuesday to Sunday, 10:00–17:00. Late on Thursdays.', 'linkField' => ['type' => 'entry', 'ref' => 'pages:visit', 'label' => 'Visiting information']]],
        ],
    ],

    'siteSettings' => [
        'summary' => 'The Kiln House is a fictional museum created to showcase Craft CMS 6. All content is invented.',
        'admission' => 'Permanent collection: free entry.',
        'contactEmail' => 'hello@thekilnhouse.example',
        'locationName' => 'Saggar Lane, Stoke-on-Trent',
        'latitude' => 53.0027,
        'longitude' => -2.1794,
        'openingHours' => [['days' => 'Tue – Sun', 'hours' => '10:00 – 17:00'], ['days' => 'Thu', 'hours' => 'until 21:00']],
        'socialLinks' => [['network' => 'Instagram', 'url' => 'https://instagram.com/'], ['network' => 'Mastodon', 'url' => 'https://mastodon.social/']],
        'navigation' => ['pages:about', 'pages:visit', 'pages:contact'],
    ],

];
