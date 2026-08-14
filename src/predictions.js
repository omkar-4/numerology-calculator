/**
 * Anka Shastra — Prediction Dataset
 *
 * All predictions derived from the qualities and domains of the Navagraha
 * as described in Brihat Parashara Hora Shastra. Sanskrit terms are
 * translated from their dhātu (root) meanings, not societal glosses.
 *
 * "सूर्य" from √sṛ (to move/impel) — the impeller
 * "चन्द्र" from √cand (to shine) — the shining one
 * "गुरु" from √gṝ (to raise/heavy) — the weighty, the teacher
 * "राहु" from √rah (to seize) — the seizer
 * "बुध" from √budh (to awaken/perceive) — the awakened
 * "शुक्र" from √śuc (to shine/purify) — the bright, the purified
 * "केतु" from √kit (to mark/appear) — the banner, the signal
 * "शनि" from √śan (to move slowly) — the slow-moving
 * "मंगल" from √maṅg (auspiciousness) — the auspicious one
 */

export const PREDICTIONS = {
  1: {
    title: 'Sūrya — The Impeller',
    subtitle: 'One who sets all into motion',
    personality: 'You carry the nature of Sūrya — the force that impels all movement into existence. Your being is oriented toward origin: you are the one who begins, who initiates, who refuses to be a follower. This is not mere ambition — it is the quality of Agni (fire) at the center, radiating outward. You see yourself clearly, sometimes too clearly, and expect the same clarity from others. Your will is singular and concentrated.',
    strengths: [
      'Natural capacity to initiate and lead without requiring permission',
      'Self-reliance that stems from inner certainty, not pride',
      'Clarity of purpose — you know what you are here to do',
      'Ability to illuminate the path for others by walking it first',
      'Unshakable resolve when aligned with righteous purpose',
    ],
    shadows: [
      'The impeller can become the dominator — forcing motion where stillness is needed',
      'Difficulty acknowledging dependence on others; isolation mistaken for strength',
      'Rigidity of vision — seeing only one\'s own light and missing reflected wisdom',
      'Impatience with those who move at different speeds',
    ],
    career: 'You are drawn to positions where you can be the source of direction — governance, founding enterprises, commanding roles. The Sun does not orbit; it is orbited. You work best when given full authority over your domain. Administration, leadership, pioneering ventures, and anything requiring decisive individual action suits your nature.',
    health: 'Sūrya governs the heart, eyes, bones, and the vital force (prāṇa). You are prone to conditions of excess heat — inflammation, heart strain, eye weakness, and burnout from overexertion. The remedy is not rest alone but regulated rhythm: the Sun rises and sets at fixed times.',
    relationships: 'You love with the quality of light — generously, visibly, but sometimes blindingly. You desire recognition of your worth and struggle when your contributions are unseen. Partnership works when the other person has their own light rather than depending entirely on yours.',
    spiritual: 'Your dharmic path is Rāja Yoga — the path of disciplined will. Meditation on the inner fire (Agni dhyāna), the practice of Sūrya Namaskāra, and contemplation of one\'s essential nature (Ātma-vicāra) align you with your highest purpose.',
  },

  2: {
    title: 'Chandra — The Shining One',
    subtitle: 'One who reflects and illuminates the mind',
    personality: 'You carry the nature of Chandra — the one who shines not by generating fire but by reflecting the light of others and making it visible in darkness. Your essence is receptivity. You perceive what others miss: the undercurrents, the unspoken, the emotional weather of a room. Your mind (manas) is deeply active, flowing like water, constantly shifting, absorbing, and reflecting.',
    strengths: [
      'Extraordinary emotional perception — you feel the truth before it is spoken',
      'Ability to nurture and sustain others through attentive presence',
      'Adaptability that allows you to flow around obstacles rather than break against them',
      'Deep memory and capacity for holding the stories and needs of others',
      'Natural mediator — you understand both sides because you feel both sides',
    ],
    shadows: [
      'The reflecting surface can lose itself — absorbing too many impressions without discernment',
      'Emotional tides that swing between fullness and emptiness, mirroring the lunar cycle',
      'Difficulty with direct confrontation; tendency to withdraw rather than engage conflict',
      'Overthinking born from a mind that never stops processing impressions',
    ],
    career: 'You excel in roles requiring sensitivity to human needs — healing arts, counseling, caregiving, artistic expression, hospitality. The Moon nourishes; you are drawn to work that feeds, shelters, or emotionally supports others. Public-facing roles where empathy is an asset suit you well.',
    health: 'Chandra governs the mind, blood, bodily fluids, chest, and stomach. You are susceptible to disorders of excess water — fluid retention, digestive disturbances, chest congestion, and mental disturbance (anxiety, sleep disruption). Emotional equilibrium directly affects your physical body more than most.',
    relationships: 'You love with depth and devotion, seeking emotional fusion. You need to feel needed. The danger is losing your own shape by pouring entirely into the other person. Your ideal partner provides stability — a shore to your ocean — rather than another tide.',
    spiritual: 'Your dharmic path is Bhakti — devotion. The Moon worships through feeling, through surrender to something greater. Chanting, devotional practice, connection to the Divine Feminine (Devī upāsanā), and contemplation by water or under moonlight align your nature.',
  },

  3: {
    title: 'Guru — The Remover of Darkness',
    subtitle: 'The weighty one who lifts by teaching',
    personality: 'You carry the nature of Guru (Bṛhaspati) — Jupiter, the great teacher whose very mass creates gravitational pull. Your essence is expansion: you seek to know more, understand more, and share more. You are naturally philosophical, drawn to the question "why?" behind every phenomenon. Your presence is enlarging — people feel bigger around you because you see their potential.',
    strengths: [
      'Natural wisdom that draws others to seek your counsel',
      'Expansive vision — you see the larger pattern when others see fragments',
      'Capacity for joy and optimism that is genuinely uplifting, not performative',
      'Articulate self-expression through speech, writing, or creative means',
      'Generosity of spirit — you share knowledge, resources, and time freely',
    ],
    shadows: [
      'Expansion without restraint becomes excess — overcommitment, overindulgence, scattered energy',
      'The teacher can become preachy — offering wisdom when silence was requested',
      'Overconfidence in one\'s own understanding; mistaking opinion for truth',
      'Difficulty with details and follow-through — the vision is grand but the execution lags',
    ],
    career: 'You belong in roles that involve the transmission of knowledge — teaching, mentoring, writing, philosophy, law, spiritual guidance. Jupiter presides over learning institutions and sacred knowledge. Advisory roles, publishing, higher education, and creative arts call to your nature.',
    health: 'Guru governs the liver, fat tissue, thighs, and the body\'s capacity for growth. You are prone to conditions of excess — weight gain, liver congestion, elevated blood sugars. The remedy is discipline in consumption: the teacher must practice what is taught.',
    relationships: 'You love with generosity and warmth, and your relationships often have a teaching-learning dynamic. You are drawn to partners who challenge you intellectually. The risk is becoming the advisor in the relationship rather than an equal participant.',
    spiritual: 'Your dharmic path is Jñāna Yoga — the path of knowledge and discernment. Study of sacred texts (Svādhyāya), philosophical inquiry, and teaching as spiritual practice are your natural methods. You approach the divine through understanding.',
  },

  4: {
    title: 'Rāhu — The Seizer',
    subtitle: 'That which grasps and eclipses',
    personality: 'You carry the nature of Rāhu — the shadow planet that seizes, disrupts, and breaks convention. You are not meant for the well-worn path. Your essence is the hunger for experience that lies outside the sanctioned, the familiar, the ordinary. You question structures. You see through pretense. You are the eclipse — temporarily obscuring the obvious to reveal what was hidden behind it.',
    strengths: [
      'Capacity to see through illusions and social constructs that others accept unquestioned',
      'Unconventional thinking that produces genuinely original solutions',
      'Extraordinary perseverance — Rāhu does not let go once it has seized upon something',
      'Ability to operate in chaos and uncertainty where others become paralyzed',
      'Magnetic intensity that draws people and opportunities in unexpected ways',
    ],
    shadows: [
      'Insatiable desire — the seizer always wants what it does not yet hold',
      'Restlessness and dissatisfaction even after achieving goals',
      'Tendency to rebel against structure even when structure would serve you',
      'Confusion between genuine insight and contrarianism for its own sake',
    ],
    career: 'You thrive in domains where convention fails — technology, research, foreign or cross-cultural work, investigation, innovation. Rāhu operates at the boundaries. You are suited for roles that require disrupting existing systems, working with emerging technologies, or navigating unfamiliar terrain.',
    health: 'Rāhu affects the nervous system, skin, and mental equilibrium. You are susceptible to anxiety, unexplained ailments, skin conditions, and neurological sensitivity. Grounding practices — consistent routine, physical contact with earth, regulated sleep — are essential counterweights.',
    relationships: 'You love intensely and unconventionally. Standard relationship templates may not satisfy you. You are drawn to people who are different from you — different backgrounds, different worlds. The challenge is sustaining depth once the novelty of seizure fades.',
    spiritual: 'Your dharmic path is Tantra in its original sense — the expansion of awareness through direct experience, including the difficult and the taboo. Working with shadow, facing fears directly, and practices that transform obsession into liberation are your methods.',
  },

  5: {
    title: 'Budha — The Awakened Perceiver',
    subtitle: 'One who discriminates and articulates',
    personality: 'You carry the nature of Budha — Mercury, the awakened one, the planet of perception and discrimination. Your essence is the capacity to notice, analyze, and communicate. You process information faster than most and can hold multiple threads simultaneously. You are the connector, the translator, the one who moves between worlds and makes them intelligible to each other.',
    strengths: [
      'Rapid, agile intelligence that can shift between contexts effortlessly',
      'Gift of articulation — you can name what others only vaguely sense',
      'Commercial and strategic acuity; you understand exchange and negotiation intuitively',
      'Youthful adaptability — you remain flexible and curious regardless of age',
      'Capacity for learning multiple skills, languages, and systems simultaneously',
    ],
    shadows: [
      'The perceiver can become scattered — noticing everything, committing to nothing',
      'Nervous energy that manifests as anxiety, restlessness, or compulsive thinking',
      'Tendency toward cleverness over depth — knowing the surface of many things, the core of few',
      'Difficulty with emotional expression; retreating into analysis when feeling is needed',
    ],
    career: 'You belong in roles requiring communication, calculation, and quick adaptation — commerce, writing, journalism, teaching, accounting, technology, diplomacy. Mercury is the planet of trade and speech. Anything involving the movement of information or the brokering of exchange suits you.',
    health: 'Budha governs the nervous system, lungs, speech organs, skin, and intestines. You are prone to nervous disorders, respiratory issues, and digestive irregularity driven by mental stress. Calming the breath (Prāṇāyāma) calms the Budha energy.',
    relationships: 'You love through conversation and mental connection. Physical intimacy without intellectual rapport leaves you unsatisfied. You need a partner who can match your pace of thought and who finds your curiosity engaging rather than exhausting.',
    spiritual: 'Your dharmic path is Mantra Yoga — the path of sacred sound and articulated awareness. The power of speech, the practice of precise mantra recitation, and the study of language as a vehicle for consciousness are your natural spiritual tools.',
  },

  6: {
    title: 'Śukra — The Bright, The Purified',
    subtitle: 'Radiance through refinement',
    personality: 'You carry the nature of Śukra — Venus, whose name derives from the root meaning brightness achieved through purification. Your essence is the appreciation and creation of harmony, beauty, and sensory refinement. You are drawn to what is beautiful, balanced, and well-crafted. You understand that form matters — not as vanity but as the expression of inner order made visible.',
    strengths: [
      'Aesthetic intelligence — you perceive harmony and dissonance in environments, relationships, and design',
      'Capacity for deep love and loyalty; you form lasting bonds',
      'Natural diplomacy; you smooth conflict and create agreements',
      'Ability to create comfort, beauty, and pleasure in any environment',
      'Strong sense of justice and fairness in dealings with others',
    ],
    shadows: [
      'Attachment to comfort and pleasure can become dependency',
      'Avoidance of ugliness, conflict, or harshness even when confrontation is necessary',
      'Tendency to define self-worth through the quality of relationships or possessions',
      'Overgiving in relationships, depleting oneself to maintain harmony',
    ],
    career: 'You excel in domains where beauty, harmony, and human connection intersect — arts, design, music, hospitality, fashion, counseling, diplomacy, luxury goods. Venus governs Kāma (desire in its refined form) and everything that brings people together in pleasure and appreciation.',
    health: 'Śukra governs the reproductive system, kidneys, throat, and face. You are prone to disorders of the urinary and reproductive systems, throat conditions, and skin conditions affecting appearance. Balance between indulgence and discipline is your physical key.',
    relationships: 'You love deeply and seek partnership as a primary life structure. You are romantic, devoted, and invest heavily in your relationships. The challenge is maintaining your individual identity within the bond — not losing yourself in the desire to merge.',
    spiritual: 'Your dharmic path is through beauty as devotion — the path of Rasa (aesthetic essence). Sacred art, music as meditation, the practice of creating beauty as an offering, and the refinement of desire from gross to subtle are your methods.',
  },

  7: {
    title: 'Ketu — The Banner, The Signal',
    subtitle: 'That which marks what lies beyond the visible',
    personality: 'You carry the nature of Ketu — the descending node, the banner that signals what lies beyond ordinary perception. You are the mystic. Your essence is the capacity to perceive what is hidden, to sense the pattern behind appearances, and to be drawn toward liberation rather than accumulation. You carry an ancient quality — as if your awareness has been through many cycles and no longer finds the surface of things satisfying.',
    strengths: [
      'Penetrating intuition that cuts directly to the core of situations',
      'Natural capacity for research, investigation, and uncovering hidden truths',
      'Detachment that allows clear seeing when others are clouded by emotion or desire',
      'Spiritual sensitivity — you perceive dimensions of reality that others do not register',
      'Mastery through deep focus on a single subject rather than breadth',
    ],
    shadows: [
      'Detachment can become disconnection — withdrawing from life rather than engaging it',
      'Difficulty with material world responsibilities; finances, practical tasks, and social obligations may feel burdensome',
      'Tendency toward isolation, melancholy, or existential doubt',
      'The signal can become noise — psychic sensitivity without grounding leads to confusion',
    ],
    career: 'You thrive in roles requiring deep investigation and solitary mastery — research, philosophy, psychology, spirituality, metaphysics, coding, mathematics. Ketu cuts through surfaces; you are suited for work that requires penetration rather than presentation.',
    health: 'Ketu affects the nervous system (subtle), the immune system, and conditions that are difficult to diagnose. You may experience mysterious ailments, allergies, or conditions that resist conventional treatment. Spiritual and energetic healing practices may benefit you more than others.',
    relationships: 'You love with a paradox: deep longing for connection paired with an equally deep need for solitude. You may find conventional relationship structures confining. Your ideal partnership allows both intimacy and space for inner work.',
    spiritual: 'Your dharmic path is Mokṣa — liberation itself. You are drawn to the end of the spiritual journey, not the beginning. Meditation, renunciation of attachment, Advaita (non-dual) inquiry, and practices that dissolve the boundary between self and other are your natural domain.',
  },

  8: {
    title: 'Śani — The Slow-Moving One',
    subtitle: 'That which endures and disciplines through time',
    personality: 'You carry the nature of Śani — Saturn, the slow-moving one, the planet of time, discipline, and the long arc of consequence. Your essence is endurance. You understand, often from early life, that nothing of value comes without sustained effort and that shortcuts collapse. You are the builder of structures that outlast their makers. Time is your ally, not your enemy — you grow stronger with age.',
    strengths: [
      'Extraordinary capacity for sustained effort and long-term commitment',
      'Practical wisdom — you understand cause and consequence with unusual clarity',
      'Resilience forged through difficulty; you endure what would break others',
      'Organizational ability and strategic planning across long time horizons',
      'Deep sense of responsibility and duty that others rely upon',
    ],
    shadows: [
      'Heaviness — the weight of responsibility can become depression or chronic pessimism',
      'Difficulty receiving help or joy; a belief that everything must be earned through suffering',
      'Rigidity and excessive control as defense against the fear of collapse',
      'Delayed gratification taken to the extreme — denying yourself fulfillment even when it is available',
    ],
    career: 'You excel in roles requiring patience, structure, and mastery over time — engineering, architecture, administration, agriculture, mining, labor organization, law enforcement, governance of resources. Saturn builds empires, not overnight successes.',
    health: 'Śani governs bones, joints, teeth, skin (aging), and the processes of degeneration and cold. You are prone to joint disorders, dental problems, chronic conditions, and ailments that worsen slowly over time. Warmth — physical, emotional, and spiritual — is your remedy.',
    relationships: 'You love with seriousness and fidelity but struggle with lightness and spontaneity. You may attract relationships that test your patience or involve significant responsibility. Your love grows over decades — you are the partner who becomes more valuable with time.',
    spiritual: 'Your dharmic path is Karma Yoga — the path of action and duty performed without attachment to results. Service (Sevā), discipline, fasting, and practices that build endurance of the spirit are your methods. Saturn\'s lesson is that liberation comes through acceptance of limitation, not escape from it.',
  },

  9: {
    title: 'Maṅgala — The Auspicious One',
    subtitle: 'That which brings forth action and courage',
    personality: 'You carry the nature of Maṅgala — Mars, whose name paradoxically means "the auspicious" because courage itself is considered sacred. Your essence is directed energy: the warrior\'s discipline, the fire that does not merely burn but transforms. You are action-oriented, decisive, and intolerant of passivity. You carry a charge — an intensity that others either rally around or retreat from.',
    strengths: [
      'Decisive action — you move when others hesitate',
      'Physical and mental courage that does not flinch from difficulty',
      'Protective instinct — you defend the vulnerable and fight for justice',
      'Capacity to transform situations through direct intervention',
      'Stamina and physical vitality that sustain prolonged effort',
    ],
    shadows: [
      'The fire that transforms can also destroy — anger, aggression, and impulsive destruction',
      'Impatience with process; wanting immediate results from actions',
      'Difficulty with diplomacy and compromise; seeing negotiation as weakness',
      'Tendency to create conflict where none was necessary, mistaking peace for stagnation',
    ],
    career: 'You thrive in roles requiring courage, physical engagement, and decisive action — military, surgery, athletics, engineering, emergency response, martial arts, competitive fields. Mars governs the battlefield; you need a domain where your intensity is an asset, not a liability.',
    health: 'Maṅgala governs blood, muscles, the head, and the adrenal system. You are prone to injuries, fevers, blood disorders, headaches, and inflammation. Your body generates excess heat; cooling practices, measured exertion, and adequate rest between efforts are essential.',
    relationships: 'You love with passion and intensity, and you need a partner who can meet your fire without being consumed by it. You are protective and loyal but can be possessive. The challenge is channeling martial energy into devotion rather than dominance.',
    spiritual: 'Your dharmic path is through Tapas — the fire of disciplined austerity. Physical spiritual practices (Haṭha Yoga, martial arts as meditation), fire ceremonies (Agnihotra), and the cultivation of courage as a spiritual virtue are your methods. Mars teaches that true auspiciousness is the willingness to act rightly despite the cost.',
  },
};

// ─── Personal Year Themes ───────────────────────────────────────────────────

export const PERSONAL_YEAR_THEMES = {
  1: {
    theme: 'New Beginnings — The Year of Sūrya',
    description: 'The cycle begins anew. This is the year to plant seeds, initiate projects, and assert your individual direction. The energy of the Sun (Sūrya) supports bold action and self-definition. What you begin now sets the trajectory for the next nine years.',
  },
  2: {
    theme: 'Receptivity — The Year of Chandra',
    description: 'A year of patience, cooperation, and attending to relationships. The Moon\'s energy asks you to listen more than speak, to nurture what was planted in Year 1, and to develop sensitivity to timing. Partnerships and collaborations are favored.',
  },
  3: {
    theme: 'Expression — The Year of Guru',
    description: 'Jupiter\'s expansive energy supports creativity, communication, and joyful engagement with life. This is the year to express what you know, to share, to teach, to create. Social connections expand. Optimism is justified if paired with action.',
  },
  4: {
    theme: 'Foundation — The Year of Rāhu',
    description: 'The year of building, discipline, and confronting what has been avoided. Rāhu demands that you face reality and construct solid foundations. Hard work is not optional — it is the only currency accepted. Structure what matters; release what doesn\'t.',
  },
  5: {
    theme: 'Change — The Year of Budha',
    description: 'Mercury brings movement, variety, and unexpected shifts. This is the year of adaptability — travel, new experiences, freedom from stale patterns. The awakened perceiver demands you stay alert. Embrace change rather than resisting it.',
  },
  6: {
    theme: 'Responsibility — The Year of Śukra',
    description: 'Venus draws you toward home, family, beauty, and duty. This is the year to accept responsibilities willingly, to beautify your environment, and to deepen your most important relationships. Harmony is both the goal and the method.',
  },
  7: {
    theme: 'Introspection — The Year of Ketu',
    description: 'The banner signals inward. This is the year for solitude, study, spiritual deepening, and inner work. External achievements slow; internal understanding accelerates. Trust the withdrawal — what you discover inside now will fuel the years ahead.',
  },
  8: {
    theme: 'Power & Consequence — The Year of Śani',
    description: 'Saturn brings the harvest — for better or worse. This is the year where past efforts bear fruit and past neglect demands payment. Material achievement is possible but comes through legitimate effort. Authority, responsibility, and the exercise of power are the themes.',
  },
  9: {
    theme: 'Completion — The Year of Maṅgala',
    description: 'The cycle closes. Mars\' energy drives you to complete unfinished business, release what no longer serves, and prepare the ground for the next cycle. This is a year of endings, transformation, and courageous letting go. Give generously; you are about to begin again.',
  },
};

// ─── Missing Number Interpretations ─────────────────────────────────────────

export const MISSING_NUMBER_MEANINGS = {
  1: 'Absence of Sūrya energy — difficulty with self-assertion, initiating action, or claiming authority. The lesson is developing confidence in one\'s own light.',
  2: 'Absence of Chandra energy — difficulty with emotional expression, receptivity, or nurturing. The lesson is learning to feel without judgment.',
  3: 'Absence of Guru energy — difficulty with joyful expression, optimism, or sharing knowledge. The lesson is finding the courage to speak your truth.',
  4: 'Absence of Rāhu energy — difficulty with discipline, routine, or confronting uncomfortable realities. The lesson is building structure without losing spontaneity.',
  5: 'Absence of Budha energy — difficulty with adaptability, communication, or handling change. The lesson is cultivating mental flexibility.',
  6: 'Absence of Śukra energy — difficulty with receiving love, creating beauty, or accepting responsibility for others. The lesson is allowing harmony into your life.',
  7: 'Absence of Ketu energy — difficulty with introspection, solitude, or spiritual inquiry. The lesson is learning to be still and look inward.',
  8: 'Absence of Śani energy — difficulty with long-term planning, endurance, or accepting consequences. The lesson is patience and sustained commitment.',
  9: 'Absence of Maṅgala energy — difficulty with assertive action, physical courage, or completing cycles. The lesson is learning to act decisively when required.',
};

// ─── Moolank–Bhagyank Combination Readings ──────────────────────────────────

/**
 * Get the reading for a specific Moolank-Bhagyank combination.
 * Returns null if the combination doesn't have a specific reading.
 */
export function getCombinationReading(moolank, bhagyank) {
  const key = `${moolank}-${bhagyank}`;
  return COMBINATION_READINGS[key] || null;
}

const COMBINATION_READINGS = {
  '1-1': 'Double Sūrya: Immense willpower and self-direction, but the ego has no external mirror. You must learn that leading yourself is not the same as leading others. Solitary mastery.',
  '1-2': 'Sūrya-Chandra: The fire of will meets the water of feeling. Your outer drive conceals deep sensitivity. Success comes when you honor both the commander and the nurturer within.',
  '1-3': 'Sūrya-Guru: Leadership amplified by wisdom. You are meant to lead through knowledge, not force. Teaching, mentoring, and philosophical authority are your natural domain.',
  '1-4': 'Sūrya-Rāhu: The impeller seized by unconventional hunger. You will not follow any established path to success. Your authority is earned through disruption and innovation.',
  '1-5': 'Sūrya-Budha: The will to lead meets the agility to communicate. You can command and articulate simultaneously. Business, media, and strategic communication are strong paths.',
  '1-6': 'Sūrya-Śukra: Authority softened by aesthetic sensitivity. You lead with grace and attract loyalty through charm rather than force. Creative industries and diplomacy suit you.',
  '1-7': 'Sūrya-Ketu: The impeller drawn inward. You oscillate between worldly ambition and spiritual withdrawal. Your greatest achievements come when you lead from inner conviction.',
  '1-8': 'Sūrya-Śani: Fire and restraint — a powerful but tense combination. Early life may feel obstructed, but late-life mastery is exceptional. Patience transforms this friction into diamond.',
  '1-9': 'Sūrya-Maṅgala: Double fire — immense energy, courage, and will. You are a natural warrior-leader. The challenge is tempering aggression with wisdom. Military, surgery, or athletics.',

  '2-1': 'Chandra-Sūrya: Your inner nature is receptive but your destiny demands leadership. You must learn to lead gently — authority wielded through empathy rather than dominance.',
  '2-2': 'Double Chandra: Extreme emotional sensitivity and intuitive depth. You absorb everything. Protection of your inner world is essential. Healing and counseling are strong callings.',
  '2-3': 'Chandra-Guru: The nurturer meets the teacher. You are meant to care for others through wisdom and guidance. Education, spiritual counseling, and healthcare are aligned.',
  '2-4': 'Chandra-Rāhu: Emotional depth seized by unconventional desires. You feel things others cannot fathom and are drawn to unusual emotional experiences. Art therapy, psychology.',
  '2-5': 'Chandra-Budha: Feeling meets thinking. You can articulate emotions with rare precision. Writing, poetry, counseling, and communication arts are natural expressions.',
  '2-6': 'Chandra-Śukra: Double receptivity — you are deeply romantic, artistic, and devoted to beauty and love. Relationships are central to your life purpose. Creative and nurturing roles.',
  '2-7': 'Chandra-Ketu: The shining mind drawn to the invisible. Powerful psychic and intuitive gifts. You are a natural mystic who sees through the surface into hidden patterns.',
  '2-8': 'Chandra-Śani: Emotional softness meeting the demand for discipline. Early life may feel emotionally cold or restricted. Maturity brings the integration of feeling with structure.',
  '2-9': 'Chandra-Maṅgala: Water and fire — emotional passion and protective courage. You feel deeply and act decisively on those feelings. Nursing, emergency care, and social justice.',

  '3-1': 'Guru-Sūrya: Wisdom seeking expression through authority. You are a natural leader in intellectual domains — universities, courts, religious institutions.',
  '3-2': 'Guru-Chandra: The teacher who nurtures. You expand others through emotional support and wise counsel. Your destiny is to make wisdom accessible and warm.',
  '3-3': 'Double Guru: Extraordinary expansion and optimism. You must guard against excess — too many projects, too much confidence, too little discipline. Channel the abundance wisely.',
  '3-4': 'Guru-Rāhu: Wisdom seized by unconventional ambition. You will find your knowledge in unorthodox places and teach in unorthodox ways. Innovation in education or philosophy.',
  '3-5': 'Guru-Budha: The teacher who communicates brilliantly. Writing, journalism, publishing, and education are powerfully aligned. You can make complex ideas accessible.',
  '3-6': 'Guru-Śukra: Wisdom refined by beauty. You are drawn to the arts, aesthetics, and the philosophy of pleasure. Creative mentoring and artistic education are aligned.',
  '3-7': 'Guru-Ketu: The teacher drawn to the ultimate mystery. Philosophy and spirituality merge in your nature. You are a seeker-teacher who transmits through presence.',
  '3-8': 'Guru-Śani: Wisdom tempered by discipline. Slow but formidable growth. You build lasting intellectual or institutional structures. Late-blooming but enduring achievement.',
  '3-9': 'Guru-Maṅgala: Expansion fueled by courageous action. You are a crusader for truth. Law, social reform, and activism are natural channels for this powerful combination.',

  '4-1': 'Rāhu-Sūrya: The rebel who must become a leader. Your unconventional path eventually demands that you take authority over the very systems you disrupted.',
  '4-2': 'Rāhu-Chandra: The disruptor with deep emotional undercurrents. You feel out of place in conventional emotional contexts and seek unusual forms of intimacy.',
  '4-3': 'Rāhu-Guru: The seizer who hungers for wisdom. You pursue knowledge voraciously but through unconventional channels. Self-taught mastery is your hallmark.',
  '4-4': 'Double Rāhu: Extreme intensity of desire and unconventionality. You are here to shatter patterns. The challenge is building something after the shattering.',
  '4-5': 'Rāhu-Budha: The disruptor with the communicator\'s gift. Technology, innovation, and revolutionary ideas are your domain. You articulate the future before others see it.',
  '4-6': 'Rāhu-Śukra: Unconventional desires for beauty and harmony. You create new aesthetic standards. Design innovation, avant-garde art, and cross-cultural creativity.',
  '4-7': 'Rāhu-Ketu: Both nodes activated — intense karmic energy. Your life is a process of simultaneous seizing and releasing. Profound spiritual transformation is possible.',
  '4-8': 'Rāhu-Śani: The outsider who builds empires. Slow, unconventional ascent to material power. Technology, real estate, and systems architecture are aligned.',
  '4-9': 'Rāhu-Maṅgala: The rebel warrior. Enormous energy for fighting established systems. Revolution, reform, and breaking new ground in competitive fields.',

  '5-1': 'Budha-Sūrya: The communicator who leads. Your intelligence is your authority. Business leadership, media, and strategic communication are powerfully aligned.',
  '5-2': 'Budha-Chandra: Quick mind with deep emotional intelligence. You can read people and situations with extraordinary accuracy. Counseling, writing, and diplomacy.',
  '5-3': 'Budha-Guru: Perception amplified by wisdom. You are a brilliant student and teacher. Multiple degrees, lifelong learning, and cross-disciplinary mastery are natural.',
  '5-4': 'Budha-Rāhu: The perceiver drawn to the unconventional. Technology, innovation, and working at the edge of known knowledge are your domain.',
  '5-5': 'Double Budha: Extreme mental agility and nervous energy. You can do everything but must choose something. Focus is your greatest challenge and greatest reward.',
  '5-6': 'Budha-Śukra: Intelligence refined by aesthetic sensibility. Design, architecture, creative writing, and luxury commerce are powerfully aligned.',
  '5-7': 'Budha-Ketu: The perceiver who sees beyond perception. Analytical mysticism. Research, code, mathematics, and occult sciences are natural domains.',
  '5-8': 'Budha-Śani: Quick mind meeting slow discipline. Initial frustration gives way to formidable competence. Accounting, law, engineering, and strategic planning.',
  '5-9': 'Budha-Maṅgala: Sharp mind with decisive action. You think fast and act immediately. Emergency medicine, military strategy, competitive business, and debate.',

  '6-1': 'Śukra-Sūrya: Beauty seeking authority. You lead through charm, aesthetics, and harmony. Fashion, arts administration, and creative entrepreneurship.',
  '6-2': 'Śukra-Chandra: Double feminine energy — profound receptivity, nurturing, and aesthetic sensitivity. Deeply devoted in love. Healing arts, music, and counseling.',
  '6-3': 'Śukra-Guru: Beauty expanded by wisdom. You are a connoisseur of culture and a teacher of refinement. Arts education, cultural institutions, and philosophical aesthetics.',
  '6-4': 'Śukra-Rāhu: Refined desire seized by unconventional hunger. You push the boundaries of what is considered beautiful or harmonious. Avant-garde arts, fashion innovation.',
  '6-5': 'Śukra-Budha: Aesthetic intelligence paired with communicative brilliance. Design, creative writing, marketing, and artistic commerce are powerfully aligned.',
  '6-6': 'Double Śukra: Extreme sensitivity to beauty, love, and harmony. You must create beauty as a life requirement, not a luxury. The arts are not optional for you.',
  '6-7': 'Śukra-Ketu: Beauty drawn toward the invisible. You find beauty in mysticism, silence, and withdrawal. Sacred art, spiritual music, and contemplative practice.',
  '6-8': 'Śukra-Śani: Beauty disciplined by time. Late-blooming artistic mastery. You create things of enduring value — architecture, sculpture, classical music.',
  '6-9': 'Śukra-Maṅgala: Harmony meets intensity. You fight for beauty and justice. Social activism through art, passionate advocacy, and transformative creativity.',

  '7-1': 'Ketu-Sūrya: The mystic called to lead. You resist worldly authority but are drawn to it despite yourself. Your leadership comes from inner clarity, not ambition.',
  '7-2': 'Ketu-Chandra: The detached one with deep emotional reservoirs. You feel more than you show. Psychic sensitivity paired with emotional depth. Healing and intuitive arts.',
  '7-3': 'Ketu-Guru: The seeker who becomes the teacher. Your spiritual insights demand to be shared. Philosophy, metaphysics, and wisdom traditions are your natural terrain.',
  '7-4': 'Ketu-Rāhu: Both lunar nodes activated — the full karmic axis. Your life involves a constant dance between seizing the world and releasing it. Transformative intensity.',
  '7-5': 'Ketu-Budha: Mystical perception paired with analytical capability. Research, occult sciences, psychology, and coding are aligned. You decode hidden patterns.',
  '7-6': 'Ketu-Śukra: Detachment meets devotion. You are drawn to beauty but cannot fully possess it. Sacred art, music as meditation, and beauty as spiritual practice.',
  '7-7': 'Double Ketu: Extreme inwardness and spiritual sensitivity. Material life may feel like a foreign country. You are here for liberation, not accumulation. Deep meditation.',
  '7-8': 'Ketu-Śani: The mystic disciplined by time. Slow spiritual development that builds extraordinary depth. Monastic temperament. Endurance of inner work.',
  '7-9': 'Ketu-Maṅgala: Mystical warrior. You fight for truth, not territory. Spiritual activism, martial arts as meditation, and the courage to face the absolute.',

  '8-1': 'Śani-Sūrya: The disciplined one called to authority. Your path to power is slow but irreversible. Government, institution-building, and executive leadership over decades.',
  '8-2': 'Śani-Chandra: Structure meets feeling. Early emotional restriction teaches you the value of nurturing. Late-life warmth and emotional wisdom. Healthcare, social work.',
  '8-3': 'Śani-Guru: Discipline meets wisdom. You build lasting intellectual structures — institutions, legal frameworks, educational systems. Slow but formidable achievement.',
  '8-4': 'Śani-Rāhu: The builder of unconventional structures. Technology, innovation within large systems, and restructuring of outdated institutions are your domain.',
  '8-5': 'Śani-Budha: Discipline meets intelligence. Engineering, architecture, and systematic thinking are powerfully aligned. You build things that work precisely.',
  '8-6': 'Śani-Śukra: Discipline refined by beauty. You create structures of enduring elegance. Architecture, fine craftsmanship, and luxury built to last.',
  '8-7': 'Śani-Ketu: The disciplined mystic. You endure long periods of inner work without results and eventually arrive at deep realization. Monastic temperament.',
  '8-8': 'Double Śani: Extreme endurance and the weight of responsibility. Your path is harder than most but your achievements outlast all others. Legacy-building.',
  '8-9': 'Śani-Maṅgala: Discipline meets action. Slow strategic power paired with decisive execution. Military leadership, engineering, and industrial mastery.',

  '9-1': 'Maṅgala-Sūrya: Double fire — immense initiative and courage. You are a natural commander. The challenge is restraining force when diplomacy serves better.',
  '9-2': 'Maṅgala-Chandra: The warrior with a tender heart. You fight to protect those you love. Military service, nursing, emergency response, and social justice.',
  '9-3': 'Maṅgala-Guru: Action fueled by wisdom. You are a crusader for truth and justice. Law, social reform, education activism, and righteous leadership.',
  '9-4': 'Maṅgala-Rāhu: The warrior-rebel. You break systems that no longer serve. Revolution, reform, and competitive innovation in uncharted territory.',
  '9-5': 'Maṅgala-Budha: Action meets intelligence. You think fast and strike precisely. Surgery, military strategy, debate, and competitive intellectual fields.',
  '9-6': 'Maṅgala-Śukra: Passion meets beauty. You fight for harmony and create through intensity. Performing arts, passionate advocacy, and transformative relationships.',
  '9-7': 'Maṅgala-Ketu: The spiritual warrior. You fight inner battles with the same intensity others bring to external ones. Martial arts, ascetic discipline, and inner transformation.',
  '9-8': 'Maṅgala-Śani: Fire and ice — a combination of immense tension and immense power. Early conflict gives way to late mastery. Industrial and engineering leadership.',
  '9-9': 'Double Maṅgala: Pure transformative energy. You are here to complete, to close, to fight the final battle. Enormous courage but must learn the art of beginning, not just ending.',
};

// ─── Year Forecasts ─────────────────────────────────────────────────────────

/**
 * Detailed year predictions for each Personal Year number.
 * Covers career/wealth, relationships, health, and counsel.
 * Derived from the domain rulership of each Graha over time cycles.
 */
export const YEAR_FORECASTS = {
  1: {
    ruling: 'Sūrya (Sun)',
    overview: 'This is Year 1 of your nine-year cycle — the year of inception. Sūrya, the impeller, activates new beginnings across all domains. What you initiate now carries the seed of the entire cycle ahead. This is not a year for hesitation or repetition. The Sun demands originality. Every action you take plants a karmic seed that will grow for years.',
    career: 'New ventures, role changes, and independent projects are strongly favored. The Sun\'s energy supports you stepping into positions of greater authority and visibility. If you have been considering starting a business, changing careers, or proposing a bold idea — this is the year the cosmic energy aligns with initiative. Avoid partnerships that dilute your vision; this year rewards individual assertion. Financial seeds planted now will compound through the cycle.',
    relationships: 'You will feel a strong pull toward independence. Existing relationships are tested by your need for self-direction. New connections formed this year tend to be significant — the Sun illuminates clearly, and you will see people as they are. Romantic beginnings now carry intensity and purpose. If you are in a partnership, assert your needs clearly; suppression this year creates resentment that echoes through the cycle.',
    health: 'Physical vitality is high but volatile. The Sun generates heat — watch for inflammation, headaches, eye strain, and heart-related stress. This is an excellent year to begin a new exercise regime, dietary overhaul, or health practice. What you start now regarding your body sets the pattern. Avoid burnout from excessive ambition.',
    counsel: 'Act. Begin. Do not wait for permission or perfect conditions. The Sun does not ask for consensus — it rises. But act with clarity, not impulse. The difference between Sūrya\'s leadership and ego\'s tyranny is awareness. Ask yourself before every major decision: "Am I initiating from strength, or reacting from fear?"',
  },
  2: {
    ruling: 'Chandra (Moon)',
    overview: 'Year 2 is governed by Chandra — the reflective, receptive force. After the bold initiation of Year 1, the Moon asks you to slow down, observe, and nurture what was begun. This is not a year of dramatic action but of patient cultivation. The seeds planted last year need water, not more seeds. Emotional intelligence is your primary tool this year.',
    career: 'Collaboration, partnerships, and supporting roles are favored over solo ventures. Do not force growth — allow it. Negotiations, contracts, and diplomatic arrangements made this year tend to be durable because the Moon\'s energy supports mutual understanding. Financial gains come through cooperation rather than competition. Be patient with slow-moving projects; they are gestating, not stagnating.',
    relationships: 'This is the most relationship-significant year in the cycle. The Moon governs emotional bonds. Existing relationships deepen if you invest attention. New romantic connections formed this year tend to be emotionally rich and nurturing. Sensitivity is heightened — you will perceive others\' needs acutely, but you will also be more vulnerable to emotional hurt. Practice clear communication; the Moon can create illusions through unspoken assumptions.',
    health: 'The Moon governs fluids, the chest, stomach, and mental equilibrium. Watch for water retention, digestive issues, chest congestion, and emotional disturbances manifesting as anxiety or sleep disruption. This is a year to prioritize mental health — therapy, meditation, journaling. Your emotional state directly impacts your physical body more than usual.',
    counsel: 'Listen more than you speak. Observe more than you act. The Moon teaches through reflection, not projection. If Year 1 was about asserting "I am," Year 2 is about asking "Who are you?" Develop patience. The harvest is not this year — you are tending the soil. Trust the process of gradual growth.',
  },
  3: {
    ruling: 'Guru (Jupiter)',
    overview: 'Year 3 brings the expansive energy of Guru — Jupiter, the great teacher. This is the year of expression, creativity, and social expansion. After the inward patience of Year 2, Jupiter opens doors, multiplies connections, and amplifies your voice. Joy is not just permitted this year — it is strategic. The teacher planet rewards those who share what they know.',
    career: 'Creative projects flourish. Writing, teaching, speaking, performing, and any form of self-expression receive Jupiter\'s generous amplification. This is the year to publish, present, launch creative work, or expand your professional network. Financial opportunities multiply but so does the temptation to overcommit. Jupiter\'s shadow is excess — say yes to the right three things, not to everything.',
    relationships: 'Social life expands dramatically. You attract new people and opportunities through your energy and expressiveness. Friendships deepen. Romantic connections carry warmth, humor, and mutual growth. This is an excellent year for celebrations — weddings, births, reunions. The danger is superficiality: Jupiter can spread you thin across too many relationships. Prioritize depth over breadth.',
    health: 'Jupiter governs the liver, fat tissue, and growth processes. This is a year of potential weight gain, liver strain, and excess sugar in the diet. The remedy is moderation in consumption even as everything else expands. Physical activity that is joyful — dancing, swimming, group sports — suits this year better than punishing discipline.',
    counsel: 'Express. Share. Create. Teach. This is your year to be generous with your gifts and trust that abundance follows generosity. But heed Jupiter\'s ancient warning: expansion without wisdom is just inflation. Ask yourself: "Am I growing, or am I merely inflating?" True growth has roots; inflation is just air.',
  },
  4: {
    ruling: 'Rāhu (North Lunar Node)',
    overview: 'Year 4 is the year of Rāhu — the seizer, the disruptor of comfortable patterns. After the joyful expansion of Year 3, Rāhu demands you confront what is real and build on solid ground. This is the "construction year" — unglamorous, demanding, and absolutely essential. Shortcuts taken now will collapse spectacularly in later years. Discipline is not optional.',
    career: 'Hard, sustained, and often unglamorous work defines this year. Building systems, organizing finances, laying foundations, dealing with bureaucracy, and fixing structural problems are the work of Year 4. Rāhu will also introduce unexpected disruptions — don\'t resist them, adapt. Career changes forced upon you now often turn out to be necessary corrections. Financial discipline is critical: budget, save, reduce unnecessary expenses.',
    relationships: 'Relationships are tested by the demands of work and responsibility. You may feel isolated or burdened. Rāhu strips away pretense — relationships built on convenience may not survive, while those built on genuine commitment deepen through shared difficulty. This is not a year for new romance unless it arrives through unusual or unconventional circumstances.',
    health: 'Rāhu affects the nervous system and skin. Stress-related ailments, anxiety, insomnia, skin conditions, and unexplained fatigue are common in Year 4. Grounding practices are essential: consistent sleep schedule, physical exercise, time in nature, and reduced screen exposure. Do not ignore chronic symptoms — they are Rāhu\'s signal that something structural needs repair.',
    counsel: 'Build. Endure. Face what you have been avoiding. Rāhu does not reward those who flee from difficulty — it pursues them. But Rāhu also rewards those who embrace the unconventional solution. When the standard path is blocked, the shadow planet is showing you a hidden door. Trust the disruption even when it feels chaotic.',
  },
  5: {
    ruling: 'Budha (Mercury)',
    overview: 'Year 5 marks the center of the nine-year cycle — the pivot point. Budha, the awakened perceiver, brings rapid change, movement, and new information. After the heavy discipline of Year 4, Mercury liberates. Travel, new experiences, unexpected opportunities, and shifts in perspective define this year. Adaptability is everything.',
    career: 'Career changes, pivots, new skills, travel for work, and entrepreneurial ventures are strongly favored. Mercury rewards those who can think fast and move decisively. Communication-based work (writing, speaking, negotiating, marketing) reaches peak effectiveness. Financial surprises — both positive and negative — are common. Stay liquid and diversified rather than heavily committed to one stream.',
    relationships: 'Social circles shift. Old friendships may fade as new ones emerge. This is a highly attractive year — you draw people through your energy and curiosity. Romantic connections formed now tend to be intellectually stimulating but may lack depth initially. Freedom is a primary need; partners who restrict your movement will face friction. Travel with a partner can deepen bonds.',
    health: 'Mercury governs the nervous system, lungs, and speech organs. Nervous energy is very high this year — it can manifest as anxiety, restlessness, or compulsive thinking. Respiratory issues and digestive irregularity driven by erratic schedules are common. The remedy is structured breathing practices (Prāṇāyāma), consistent meal timing, and regular exercise to burn nervous energy.',
    counsel: 'Move. Explore. Change what has become stale. Year 5 is the eye of the storm — a moment of potential where all directions are open. But Mercury also warns against scattered energy. The difference between adventure and chaos is intention. Ask yourself: "Am I moving toward something, or just running from what I built?" Choose your changes; don\'t let change choose you.',
  },
  6: {
    ruling: 'Śukra (Venus)',
    overview: 'Year 6 brings the energy of Śukra — Venus, the planet of beauty, harmony, responsibility, and love. After the restless movement of Year 5, Venus calls you home. This is the year of duty accepted willingly, of relationships deepened, of environments beautified. Family, home, and community take center stage. What you nurture now will sustain you through the harder years ahead.',
    career: 'Career opportunities come through relationships — referrals, partnerships, collaborative projects, and community-based work. This is not a year for aggressive competitive strategy but for building loyalty and trust. Financial stability improves through responsible management rather than bold investments. Real estate, home improvement, and family-related financial decisions are favored.',
    relationships: 'This is the strongest year for love and partnership in the cycle. Marriages, engagements, deepening commitments, and healing old wounds are all supported by Venus\' harmonizing energy. Family responsibilities increase — you may become a caretaker, mediator, or source of support for others. New romance formed this year tends toward commitment rather than casual connection.',
    health: 'Venus governs the reproductive system, kidneys, throat, and sensory organs. This is a year to attend to these areas. Dietary indulgence is tempting (Venus loves pleasure); balance enjoyment with discipline. Throat and skin conditions may arise. This is an excellent year for aesthetic self-care — it isn\'t vanity, it\'s Venus\' medicine.',
    counsel: 'Accept responsibility as a form of love, not as a burden. The duty you resist this year becomes the regret of later years. Beautify your environment — a well-ordered, aesthetically pleasing space is not a luxury but a spiritual practice under Śukra\'s governance. Ask yourself: "What am I responsible for that I have been neglecting?" Then tend to it.',
  },
  7: {
    ruling: 'Ketu (South Lunar Node)',
    overview: 'Year 7 is governed by Ketu — the banner, the signal that points beyond the visible. This is the most introspective year in the cycle. After the warmth and engagement of Year 6, Ketu draws you inward. External achievements slow dramatically. The real work is interior: self-examination, spiritual deepening, study, and the dissolution of illusions you\'ve been carrying.',
    career: 'External career progress slows or stalls. This is expected, not a failure. Projects begun in previous years may reach a quiet plateau. Do not force growth — Ketu rewards depth, not breadth. Research, specialization, skill refinement, and strategic thinking are the appropriate work. Financial conservatism is wise; avoid major investments or risky ventures. The returns this year are internal — knowledge, clarity, wisdom.',
    relationships: 'You need more solitude than usual, and partners may find this confusing or hurtful. Communicate your need for space clearly rather than withdrawing silently. Superficial relationships naturally fall away — this is Ketu\'s pruning, and it serves you. Deep, authentic connections survive and may enter a new level of spiritual intimacy. Avoid new romantic entanglements that are based on escapism.',
    health: 'Ketu affects the immune system and can produce mysterious, hard-to-diagnose symptoms. Allergies, autoimmune flare-ups, fatigue of unknown origin, and psychological disturbances (anxiety, existential doubt, mild depression) are possible. Spiritual practices — meditation, contemplation, time in nature, fasting — are medicinal this year. Reduce stimulation: less noise, fewer screens, less social obligation.',
    counsel: 'Turn inward. What you discover in silence this year will power your actions for the next two years. Ketu asks: "What beliefs are you carrying that no longer serve you? What identity have you constructed that is actually a prison?" The discomfort of this year is the discomfort of growth. Trust the emptiness — it is making room for what comes next.',
  },
  8: {
    ruling: 'Śani (Saturn)',
    overview: 'Year 8 is the year of Śani — Saturn, the lord of time, karma, and consequence. This is the year of harvest and reckoning. Everything you have built, neglected, invested in, or ignored over the past seven years now bears its fruit — sweet or bitter. Power, authority, and material achievement are possible, but only through legitimate effort. Saturn does not reward shortcuts.',
    career: 'This is the peak year for material achievement in the cycle — if you have laid genuine foundations. Promotions, business growth, financial returns on long-term investments, and recognition of sustained effort are all possible. But Saturn also exacts payment for past negligence: legal issues, financial corrections, and structural failures surface. Deal with them directly; avoidance makes Saturn\'s lessons harsher. This is a year to exercise power responsibly.',
    relationships: 'Relationships face their most serious tests. Saturn reveals the true structural integrity of your bonds. Partnerships built on genuine commitment and mutual respect emerge stronger. Those built on convenience, avoidance, or unresolved conflicts may reach a breaking point. This is not cruelty — it is truth. Authority dynamics in relationships become visible: address imbalances now.',
    health: 'Saturn governs bones, joints, teeth, skin, and the processes of aging. Chronic conditions may worsen or finally demand attention. Dental work, joint problems, skin conditions, and bone-related issues are common in Year 8. Cold and dryness dominate — warm foods, warm environments, and warm human connection are remedies. Do not neglect preventive care; Saturn rewards those who maintain what they have.',
    counsel: 'Face the consequences of your choices with dignity. Saturn\'s lessons feel punishing but are deeply fair — you receive what you have earned. If this year feels difficult, it means previous years lacked adequate structure. If it feels empowering, your past discipline is paying dividends. Ask yourself: "What am I building that will outlast me?" That is Saturn\'s true question.',
  },
  9: {
    ruling: 'Maṅgala (Mars)',
    overview: 'Year 9 is the final year of the cycle — governed by Maṅgala, the auspicious one, the planet of courage, completion, and transformative fire. This is the year of endings, release, and clearing the ground for the next cycle. What must be completed, complete. What must be released, release. Mars gives you the courage to let go of what no longer serves your evolution.',
    career: 'Complete unfinished projects rather than starting new ones. Tie loose ends. Settle debts — financial, professional, and karmic. This is not the year to begin major new ventures (that is Year 1, which follows). Career transitions begun now are often forced rather than chosen — restructuring, industry shifts, or personal reinvention. Give generously: share knowledge, mentor successors, contribute to causes. What you give away in Year 9 returns multiplied in Year 1.',
    relationships: 'Relationships that have run their course may end. Let them go with grace rather than clinging. Forgiveness — of yourself and others — is the primary relational work of this year. Mars gives you the courage to have the difficult conversations you have been avoiding. Clear the emotional backlog. Relationships that survive this year are the ones worth carrying into the next cycle.',
    health: 'Mars governs blood, muscles, the head, and the adrenal system. Inflammation, fevers, injuries (especially head injuries), and blood-related conditions need attention. Your energy may swing between intense bursts and sudden exhaustion — this is the body releasing accumulated tension. Physical activity is essential but should be measured: controlled strength training, martial arts, or vigorous walking rather than reckless exertion.',
    counsel: 'Let go. Complete. Transform. Mars teaches that true auspiciousness is not comfort but courage — the willingness to face endings, to burn what is dead, and to prepare the ground for new life. Ask yourself: "What am I still holding that belongs to the past?" Release it. The fire that destroys the old field is the same fire that makes the soil fertile for the next planting.',
  },
};
