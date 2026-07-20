import type { StageConfig } from '../types/question'

/**
 * Question bank for all 5 stages of the quest.
 * Content is adapted from EN30203's real teaching materials: Useful Phrases
 * for Introduction, the 5 Key Questions answer key (caffeine/breast cancer
 * study), The 3Cs Examples, Report vs Synthesis Examples, the Describing a
 * Process handout (RESS gap-fill + equipment passive-voice sentences), and
 * the Phrasal Verbs list.
 *
 * Each question is deliberately built with exactly one easy-to-eliminate
 * distractor and three close, plausible-sounding options — students have to
 * actually read carefully to find the flaw in the other two wrong answers.
 *
 * Each stage has a `primary` set (shown first) and a `reserve` set (used as
 * an anti-softlock fallback — see the scoring engine in src/engine).
 */

const stage1Primary: StageConfig['primary'] = [
  {
    id: 's1-p1',
    kind: 'mcq',
    tier: 'primary',
    prompt:
      'A student is writing the introduction for "Caffeine Consumption and the Risk of Breast Cancer in a Large Prospective Cohort of Women." Which sentence correctly states the study\'s SIGNIFICANCE?',
    choices: [
      'This research is significant because previous findings on caffeine and breast cancer risk have been conflicting, leaving the true relationship unresolved.',
      'Caffeine is probably the most widely consumed drug in the world, found in coffee, tea, and many soft drinks.',
      'Breast cancer consists of diverse subtypes with different risk factors and clinical responses to treatment.',
      'Caffeine is really popular and everyone should know more about it.',
    ],
    correctIndex: 0,
    explanation:
      'Significance names the unresolved problem this study addresses. Options 2 and 3 are true, real facts about the topic — but they are BACKGROUND, not a justification for why this particular study matters.',
  },
  {
    id: 's1-p2',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which of the following is BACKGROUND information rather than a significance statement?',
    choices: [
      'Women with benign breast disease have reported symptom relief after eliminating caffeine from their diet.',
      'Clarifying this relationship could directly inform dietary guidance for women at elevated risk of breast cancer.',
      'No large-scale prospective study has yet tracked caffeine intake and breast cancer incidence in a single cohort.',
      'Coffee is usually served hot, though some people prefer it iced.',
    ],
    correctIndex: 0,
    explanation:
      'Option 1 reports an existing observation (context). Options 2 and 3 both justify why the study matters — one by naming a beneficiary, one by naming a gap — so both are significance, not background.',
  },
  {
    id: 's1-p3',
    kind: 'mcq',
    tier: 'primary',
    prompt: "What is the primary purpose of a proposal's rationale section?",
    choices: [
      'To justify why this specific study needs to be conducted now, given what is and is not already known',
      'To summarize the anticipated findings of the study before data collection begins',
      'To provide a full account of every source consulted during background reading',
      'To list the fonts and formatting used in the final report',
    ],
    correctIndex: 0,
    explanation: 'Option 2 describes a hypothesis, and option 3 describes a reference list — neither is what a rationale does.',
  },
  {
    id: 's1-p4',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which is the strongest PROBLEM STATEMENT?',
    choices: [
      'Despite school-wide recycling initiatives, over 60% of canteen packaging waste remains non-recyclable, and the reasons for this gap have not been investigated.',
      'Plastic waste in the canteen is clearly a serious problem that needs to be solved as soon as possible.',
      'Canteen staff have reported that plastic packaging makes up the majority of daily waste collected.',
      'The canteen menu changes every semester.',
    ],
    correctIndex: 0,
    explanation:
      'Option 2 is an unsupported opinion. Option 3 states a fact but not an unresolved problem — option 1 combines evidence with an explicit unanswered "why."',
  },
  {
    id: 's1-p5',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which sentence uses significance-signaling language, in the style of the course\'s "Useful Phrases for Introduction"?',
    choices: [
      'This research aims to address a real-world problem related to declining pollinator populations in urban gardens.',
      'Recent surveys report a steady decline in pollinator sightings across urban gardens over the past five years.',
      'Previous studies have shown that pesticide exposure reduces bee foraging efficiency, though results vary by species.',
      'Bees are cute, and I like watching them in my garden.',

    ],
    correctIndex: 0,
    explanation:
      '"This research aims to address a real-world problem related to..." is a direct significance phrase. Options 2 and 3 read similarly academic, but they report background statistics and prior literature — not why this study matters.',
  },
  {
    id: 's1-p6',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which of the following is NOT an appropriate justification for research significance?',
    choices: [
      'It reflects a topic the researcher has always found personally fascinating.',
      'It contributes new empirical data to a context where local data is currently unavailable.',
      'It has direct, practical implications for how school administrators allocate resources.',
      'It fills a specific, previously unaddressed gap identified in the existing literature.',
    ],
    correctIndex: 0,
    explanation: 'Options 2, 3, and 4 are all standard, academically accepted justifications — personal interest alone is not.',
  },
  {
    id: 's1-p7',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'A strong significance statement should primarily answer which question?',
    choices: [
      'So what? Why should a reader care that this research was conducted?',
      'What background information does a reader need before understanding the study?',
      'What methodology will best answer the research question?',
      'What font size should the proposal use?',
    ],
    correctIndex: 0,
    explanation: 'Option 2 describes the background section\'s job, and option 3 describes the methodology section\'s job — neither is what significance answers.',
  },
  {
    id: 's1-p8',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which sentence uses a "gap in the literature" style to justify significance?',
    choices: [
      'While several studies have examined recycling behavior in universities, few have focused on high school canteens in Southeast Asia.',
      'Several studies confirm that recycling bins placed near exits increase correct sorting behavior.',
      'Recycling rates in Southeast Asian schools have remained below 40% for the past several years.',
      'Recycling is good for the planet, and everyone agrees on that.',
    ],
    correctIndex: 0,
    explanation:
      'Options 2 and 3 sound academic and relevant, but they report a finding and a statistic — they don\'t name what remains unstudied the way option 1 does.',
  },
  {
    id: 's1-p9',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which revision most improves this weak significance sentence: "This topic is interesting to study"?',
    choices: [
      "This study is significant because it provides the first empirical data on plastic waste patterns in KVIS's canteen, directly informing evidence-based policy.",
      'This study is significant because understanding plastic waste patterns is valuable for the school community.',
      'This topic is interesting to study because plastic waste is something many students care about.',
      'I chose this topic because I like the environment.',
    ],
    correctIndex: 0,
    explanation:
      'Option 2 uses the right sentence frame but stays generic ("valuable," with no named gap or beneficiary) — option 1 is specific about the contribution (first empirical data) and who benefits (policy-makers).',
  },
  {
    id: 's1-p10',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'A well-written background section should primarily:',
    choices: [
      'Summarize the existing context and established facts that lead up to the problem being investigated',
      "Present the researcher's predictions about what the study will find",
      'Explain in detail how data will be collected and analyzed',
      "State the researcher's personal opinions about the topic",
    ],
    correctIndex: 0,
    explanation: 'Option 2 describes a hypothesis and option 3 describes methodology — both belong to later sections, not background.',
  },
]

const stage1Reserve: StageConfig['reserve'] = [
  {
    id: 's1-r1',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which sentence best distinguishes "background" from "significance"?',
    choices: [
      'Background explains the existing situation; significance explains why addressing it matters and who benefits.',
      'Background presents the hypothesis; significance presents the methodology.',
      "Background comes from other studies; significance comes only from the researcher's own data.",
      'They mean exactly the same thing and can be used interchangeably.',
    ],
    correctIndex: 0,
    explanation: 'Options 2 and 3 misassign the terms to the wrong sections entirely — a tempting mix-up if you haven\'t studied the distinction closely.',
  },
  {
    id: 's1-r2',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Choose the strongest significance sentence for a study on smartphone use and sleep among teenagers.',
    choices: [
      'This study will equip school counselors and parents with local evidence to design more effective digital wellness programs for KVIS students.',
      'Smartphone use before bed has been linked to poor sleep quality in several previous studies.',
      "This study is important because sleep affects nearly every aspect of a teenager's daily functioning.",
      'Everyone knows phones are bad for sleep, so this is obviously worth studying.',
    ],
    correctIndex: 0,
    explanation:
      'Option 2 is background (a literature claim), and option 3 is too generic to justify this specific study — option 1 names a concrete beneficiary and use.',
  },
  {
    id: 's1-r3',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'A problem statement is weak when it:',
    choices: [
      'Is based only on unsupported personal opinion, without evidence',
      'Cites a specific, measurable gap supported by evidence',
      'Identifies a clearly defined population affected by the issue',
      'References findings from prior research to support the claim',
    ],
    correctIndex: 0,
    explanation: 'Options 2, 3, and 4 are all hallmarks of a strong problem statement, not a weak one.',
  },
  {
    id: 's1-r4',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which best completes: "This research is significant because ___"?',
    choices: [
      'it addresses a documented gap in how KVIS students manage single-use plastic, offering data the school currently lacks',
      'plastic waste has been a widely discussed environmental issue for many years',
      'it will help the researcher better understand a topic of personal interest',
      'the topic sounds cool and my teacher assigned it',
    ],
    correctIndex: 0,
    explanation:
      'Option 2 sounds relevant but is background, not justification. Option 3 sounds like a reason but is self-serving rather than academically framed.',
  },
  {
    id: 's1-r5',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which sentence correctly opens a rationale paragraph, in the style of the course\'s signal phrases?',
    choices: [
      'Recent statistics reveal that plastic waste in Thai schools has risen sharply, highlighting the need for this investigation.',
      'It is widely believed that plastic waste is harmful to the environment.',
      'Plastic waste has become an increasingly important research topic in recent years.',
      'The weather today is warm, which reminded me of this topic.',
    ],
    correctIndex: 0,
    explanation:
      'Options 2 and 3 sound academic but are vague, unsupported filler — "it is widely believed" and "increasingly important" cite no evidence and name no gap.',
  },
]

const stage2Primary: StageConfig['primary'] = [
  {
    id: 's2-p1',
    kind: 'mcq',
    tier: 'primary',
    prompt:
      'Which of the 3Cs does this real example demonstrate? "Both Rodriguez (2022) and Al-Mansoori (2024) observed a significant reduction in bacterial adhesion when titanium implants were modified with laser-induced periodic surface structures."',
    choices: ['Compare', 'Contrast', 'Connect', 'Report'],
    correctIndex: 0,
    explanation: '"Both... observed" signals two independent sources agreeing on the same finding — a COMPARE move.',
  },
  {
    id: 's2-p2',
    kind: 'mcq',
    tier: 'primary',
    prompt:
      'Which of the 3Cs does this real example demonstrate? "While early field trials by Henderson (2018) claimed that perovskite solar cells maintain stability for over 1,000 hours under direct sunlight, subsequent testing by Zhao et al. (2021) revealed rapid degradation within the first 200 hours."',
    choices: ['Compare', 'Contrast', 'Connect', 'Report'],
    correctIndex: 1,
    explanation: '"While... claimed... revealed" sets up two sources that disagree — a CONTRAST move.',
  },
  {
    id: 's2-p3',
    kind: 'mcq',
    tier: 'primary',
    prompt:
      'Which of the 3Cs does this real example demonstrate? "Collectively, these spectral anomalies indicate that current stellar evolution models fail to account for low-metallicity environments, highlighting a significant gap in our understanding of early galaxy formations."',
    choices: ['Compare', 'Contrast', 'Connect', 'Report'],
    correctIndex: 2,
    explanation: '"Collectively... indicate... highlighting a gap" builds a new insight from combined findings — a CONNECT move.',
  },
  {
    id: 's2-p4',
    kind: 'mcq',
    tier: 'primary',
    prompt:
      'Which style does this real example use? "According to Kim (2022), silver nanoparticles synthesized via green chemistry exhibit a 90% inhibition rate against E. coli. Additionally, research by Silva (2024) suggests that zinc oxide nanoparticles offer similar antimicrobial properties against gram-negative bacteria."',
    choices: ['Compare', 'Contrast', 'Connect', 'Report'],
    correctIndex: 3,
    explanation:
      'The word "similar" might make this look like Compare, but "Additionally" just lists Silva\'s finding after Kim\'s without integrating them into one claim — that is REPORT style, not synthesis.',
  },
  {
    id: 's2-p5',
    kind: 'mcq',
    tier: 'primary',
    prompt:
      'Which style does this real example use? "Building on early breakthroughs in perovskite solar stability, modern silicon-tandem cells combine dual light-absorbing layers to push efficiency past 30%; however, scalable manufacturing pathways for these hybrid systems remain largely unoptimized."',
    choices: ['Compare', 'Contrast', 'Connect', 'Report'],
    correctIndex: 2,
    explanation:
      '"Building on... however... remain largely unoptimized" moves from prior work to a new implication — naming what\'s still missing. That combined move is CONNECT, even though it also contains a "however."',
  },
  {
    id: 's2-p6',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which passage is written in REPORT style rather than SYNTHESIS style?',
    choices: [
      'Wang (2021) found that carbon-fibre composites crack at 150°C. Jackson (2023) found that thermal degradation speeds up under low pressure.',
      'Wang (2021) found that carbon-fibre composites crack at 150°C, which Jackson (2023) later explained was accelerated under low-pressure conditions.',
      'Across both studies, thermal degradation of carbon-fibre composites appears strongly dependent on atmospheric pressure, not temperature alone.',
      'Composites are studied by many scientists around the world.',
    ],
    correctIndex: 0,
    explanation:
      'Option 2 uses "which... explained" to link the two findings, and option 3 draws a combined conclusion — only option 1 just lists both findings side by side with no integration.',
  },
  {
    id: 's2-p7',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which sentence correctly identifies a research gap?',
    choices: [
      'However, no study to date has examined how canteen layout influences correct-sorting behavior among Thai international-school students.',
      'Several studies have examined canteen layout and recycling behavior in different countries.',
      'Canteen layout is thought to influence how students interact with recycling bins.',
      'Recycling bins are usually placed near the exit.',
    ],
    correctIndex: 0,
    explanation:
      'Options 2 and 3 sound gap-adjacent, but option 2 actually reports existing coverage (not a gap) and option 3 is a vague, unsupported claim — only option 1 states what remains unstudied.',
  },
  {
    id: 's2-p8',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which sentence uses "Connect" most effectively to build toward a research gap?',
    choices: [
      'Together, Smith (2019) and Lee (2021) suggest feedback effects vary by role, yet neither examined administrators — a gap this study addresses.',
      'Smith (2019) studied teachers, and Lee (2021) studied students, using similar survey instruments.',
      'Smith (2019) surveyed 50 participants, while Lee (2021) surveyed 120 participants across three schools.',
      'Lee (2021) was published in a peer-reviewed journal.',
    ],
    correctIndex: 0,
    explanation:
      'Options 2 and 3 do compare the two studies\' designs, but neither builds toward an unanswered question the way option 1 does with "yet neither examined... a gap this study addresses."',
  },
  {
    id: 's2-p9',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which pair of signal words, drawn from the course\'s highlighted examples, is most associated with CONTRAST?',
    choices: ['While, unlike, conversely', 'Similarly, in the same way', 'Building on, thereby', 'Firstly, secondly, finally'],
    correctIndex: 0,
    explanation: 'Option 2 signals Compare and option 3 signals Connect — both are real synthesis-move words, just the wrong move.',
  },
  {
    id: 's2-p10',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which pair of signal words is most associated with COMPARE?',
    choices: ['Both, similarly, in accordance with', 'However, conversely', 'Taken together, collectively', 'Next, after that'],
    correctIndex: 0,
    explanation: 'Option 2 signals Contrast and option 3 signals Connect — both are real synthesis-move words, just the wrong move.',
  },
]

const stage2Reserve: StageConfig['reserve'] = [
  {
    id: 's2-r1',
    kind: 'mcq',
    tier: 'reserve',
    prompt:
      'Which of the 3Cs does this real example demonstrate? "Parallel investigations into microbial fuel cells have shown that utilizing Shewanella oneidensis enhances power density outputs. This phenomenon was documented extensively in the independent trials of both Kim (2019) and Nguyen (2022)."',
    choices: ['Compare', 'Contrast', 'Connect', 'Report'],
    correctIndex: 0,
    explanation: '"Independent trials of both" confirms two sources reaching the same finding — a COMPARE move.',
  },
  {
    id: 's2-r2',
    kind: 'mcq',
    tier: 'reserve',
    prompt:
      'Which of the 3Cs does this real example demonstrate? "Unlike the rule-based processing models advocated by Tanaka (2017), modern deep learning architectures handle linguistic context dynamically without requiring manual semantic tagging."',
    choices: ['Compare', 'Contrast', 'Connect', 'Report'],
    correctIndex: 1,
    explanation: '"Unlike" directly signals a difference between an older and newer approach — CONTRAST.',
  },
  {
    id: 's2-r3',
    kind: 'mcq',
    tier: 'reserve',
    prompt:
      'Which of the 3Cs does this real example demonstrate? "These converging findings suggest that while liposomal encapsulation successfully shields therapeutic proteins from premature enzymatic degradation, further investigation is required to optimize cell-specific targeting mechanisms."',
    choices: ['Compare', 'Contrast', 'Connect', 'Report'],
    correctIndex: 2,
    explanation: '"These converging findings suggest... further investigation is required" builds toward a gap from combined evidence — CONNECT.',
  },
  {
    id: 's2-r4',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which sentence signals a research gap most clearly?',
    choices: [
      'Despite this body of work, how motivation changes across a single school year remains unexplored.',
      'Several studies discuss classroom motivation using a range of methods.',
      'Motivation is supported by a growing body of evidence linking it to achievement.',
      'Motivation was measured using a Likert scale in this study.',
    ],
    correctIndex: 0,
    explanation: 'Options 2 and 3 sound like they could be leading to a gap, but both actually emphasize how much IS already known — the opposite of a gap statement.',
  },
  {
    id: 's2-r5',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'A synthesis paragraph is stronger than a report-style paragraph because it:',
    choices: [
      'Integrates multiple sources into a single, coherent argument that points toward a research gap',
      'Cites more sources than a report-style paragraph typically would',
      'Uses more complex sentence structures and longer paragraphs',
      'Avoids using any citations at all',
    ],
    correctIndex: 0,
    explanation: 'Options 2 and 3 describe surface features (source count, sentence length) — synthesis is about integration, not quantity or complexity.',
  },
]

const stage3Primary: StageConfig['primary'] = [
  {
    id: 's3-p1',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which is the most researchable question about social media and teen sleep?',
    choices: [
      'How does nightly social media use (in hours) relate to self-reported sleep quality among Grade 11 students at KVIS?',
      'How does social media use relate to sleep quality among teenagers?',
      "Isn't it obvious that heavy social media use ruins teenagers' sleep?",
      'Do you like using social media before bed?',
    ],
    correctIndex: 0,
    explanation:
      'Option 2 is close but lacks a defined population and measurable unit ("in hours," "at KVIS") — option 3 also presupposes its own answer.',
  },
  {
    id: 's3-p2',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which of the following is a VAGUE TOPIC phrased to look like a question, rather than a genuine research question?',
    choices: [
      'What is the issue with plastic pollution in our school?',
      'How does canteen layout affect the volume of recyclable waste collected per week?',
      'What proportion of Grade 10 students separate recyclables correctly during lunch?',
      'Plastic pollution.',
    ],
    correctIndex: 0,
    explanation:
      'Option 1 has a question mark but no measurable variables or defined relationship — it just restates the topic. Options 2 and 3 both specify a measurable outcome.',
  },
  {
    id: 's3-p3',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which sentence is an OPINION, not a research question?',
    choices: [
      'Single-use plastic should be banned from all school canteens immediately.',
      'To what extent do students support a ban on single-use plastic in the canteen?',
      'How does the availability of reusable containers affect single-use plastic consumption in the canteen?',
      'Plastic bad!',
    ],
    correctIndex: 0,
    explanation:
      'Options 2 and 3 raise the same real-world issue but frame it as something measurable ("to what extent," "how does... affect") rather than asserting what should happen.',
  },
  {
    id: 's3-p4',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which sentence is a DISGUISED HYPOTHESIS rather than a genuine research question?',
    choices: [
      "Isn't it obvious that more teacher feedback always leads to better student motivation?",
      'Does increased teacher feedback frequency improve student motivation scores?',
      'To what extent is teacher feedback frequency associated with student motivation among Grade 10 students?',
      'Feedback is good, right?',
    ],
    correctIndex: 0,
    explanation:
      'Options 2 and 3 ask about the same relationship neutrally. Option 1\'s "isn\'t it obvious... always" presupposes the answer before any data is collected.',
  },
  {
    id: 's3-p5',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'A strong research question should be:',
    choices: [
      'Specific, researchable, and focused on a measurable relationship between defined variables',
      'Broad and flexible enough to be answered in more than one way',
      "Centered on the researcher's personal prediction about the outcome",
      'Written in the most complicated vocabulary possible',
    ],
    correctIndex: 0,
    explanation: 'Option 2 describes vagueness as a virtue (it isn\'t), and option 3 describes a hypothesis, not a research question quality.',
  },
  {
    id: 's3-p6',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which RQ is most researchable for a proposal on canteen food waste?',
    choices: [
      'What factors contribute to the amount of plate waste generated by Grade 9–12 students during lunch at KVIS?',
      'How much food waste does the canteen produce?',
      'Why do students waste so much food at lunch?',
      "Isn't food waste a huge problem everywhere?",
    ],
    correctIndex: 0,
    explanation:
      'Option 2 is measurable but purely descriptive, with no relationship between variables. Option 3\'s open "why" risks drifting into unfocused opinion without defined variables.',
  },
  {
    id: 's3-p7',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which of these is a weakness in a research question?',
    choices: [
      'It presupposes its own answer, biasing the research design',
      'It focuses on a narrowly defined population',
      'It specifies exactly which variables will be measured',
      'It is written as a complete sentence',
    ],
    correctIndex: 0,
    explanation: 'Options 2 and 3 describe strengths (specificity), not weaknesses — only option 1 describes an actual flaw.',
  },
  {
    id: 's3-p8',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Identify the well-formed research question about school uniforms.',
    choices: [
      "What is the relationship between uniform policy strictness and students' reported sense of belonging at KVIS?",
      'Do students think uniform policy is fair?',
      'How strict is the current uniform policy at KVIS?',
      'Should uniforms be optional?',
    ],
    correctIndex: 0,
    explanation:
      'Options 2 and 3 are both researchable, but neither specifies a relationship between two variables — option 1 links policy strictness to a measurable outcome.',
  },
  {
    id: 's3-p9',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'For the topic "sleep and academic performance," which sentence turns it into a research question?',
    choices: [
      'What is the relationship between average nightly sleep duration and GPA among Grade 11 students?',
      'How many hours of sleep do Grade 11 students get on average?',
      'Does more sleep help students perform better in school?',
      'Sleep is important, right?',
    ],
    correctIndex: 0,
    explanation:
      'Option 2 is descriptive only (no second variable), and option 3 leaves "perform better" unoperationalized — option 1 names both variables (sleep duration, GPA) precisely.',
  },
  {
    id: 's3-p10',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'A disguised hypothesis is problematic in a proposal because:',
    choices: [
      'It already assumes the answer, biasing the research design before data is even collected',
      'It is usually too long to fit in a proposal',
      'It requires more participants than a normal study',
      'It uses difficult vocabulary',
    ],
    correctIndex: 0,
    explanation: 'Options 2 and 3 sound like real practical constraints, but they are not the actual reason disguised hypotheses are a problem.',
  },
]

const stage3Reserve: StageConfig['reserve'] = [
  {
    id: 's3-r1',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which is the most researchable RQ about screen time and mood?',
    choices: [
      'How does daily recreational screen time relate to self-reported mood scores among Grade 9 students?',
      'How much time do Grade 9 students spend on screens?',
      'Does screen time affect how students feel?',
      "Screens are everywhere these days, aren't they?",
    ],
    correctIndex: 0,
    explanation:
      'Option 2 is descriptive only, and option 3\'s "how students feel" is too vague to measure compared to option 1\'s "mood scores."',
  },
  {
    id: 's3-r2',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which sentence is a VAGUE TOPIC, not yet a question?',
    choices: [
      'What is the deal with mental health among teenagers?',
      'What is the relationship between exercise frequency and reported anxiety among Grade 10 students?',
      'Does mindfulness training reduce test anxiety in Grade 12 students?',
      'Mental health.',
    ],
    correctIndex: 0,
    explanation:
      'Option 1 has a question mark but no measurable variables — it\'s a topic dressed up as a question. Options 2 and 3 both define real, measurable relationships.',
  },
  {
    id: 's3-r3',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which is an OPINION disguised as a research topic?',
    choices: [
      'Standardized tests are fundamentally unfair and should be abolished.',
      'To what extent do students perceive standardized tests as unfair?',
      'How does test-taking anxiety relate to standardized test scores?',
      'Tests are the worst.',
    ],
    correctIndex: 0,
    explanation: 'Options 2 and 3 investigate the same real concern but as something measurable, not asserted as fact.',
  },
  {
    id: 's3-r4',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which is a DISGUISED HYPOTHESIS?',
    choices: [
      'Isn\'t it true that project-based learning is always more effective than lectures?',
      'How does project-based learning affect test performance compared to lecture-based instruction?',
      'To what extent does student engagement differ between project-based and lecture-based classrooms?',
      "Lectures are boring, aren't they?",
    ],
    correctIndex: 0,
    explanation: '"Isn\'t it true that... always" presupposes the answer — options 2 and 3 ask the same real question neutrally.',
  },
  {
    id: 's3-r5',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'The best research questions usually specify:',
    choices: [
      'A clearly defined population, measurable variables, and a specific context',
      "The researcher's best guess at the final answer",
      'A comprehensive list of every related study',
      'As many big words as possible',
    ],
    correctIndex: 0,
    explanation: 'Option 2 describes a hypothesis, and option 3 describes a literature review — neither is what a research question specifies.',
  },
]

const stage4Primary: StageConfig['primary'] = [
  {
    id: 's4-p1',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which hypothesis correctly matches this RQ: "What is the relationship between sleep duration and GPA among Grade 11 students?"',
    choices: [
      'It is expected that students who sleep longer will report higher GPAs.',
      'It is expected that students who study more will report higher GPAs.',
      'Students who slept longer reported higher GPAs in this study.',
      'Sleep is important for teenagers.',
    ],
    correctIndex: 0,
    explanation:
      'Option 2 swaps in the wrong variable ("study more" instead of "sleep duration"). Option 3 uses the right variables but is phrased as a completed result, not a prediction.',
  },
  {
    id: 's4-p2',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which sentence uses correct hypothesis phrasing for a proposal?',
    choices: [
      'We hypothesize that peer feedback will increase motivation more than teacher feedback.',
      'Peer feedback has been shown to increase motivation more than teacher feedback.',
      'Will peer feedback increase motivation more than teacher feedback?',
      'Peer feedback definitely works better — everyone knows that.',
    ],
    correctIndex: 0,
    explanation: 'Option 2 states it as an already-proven fact, and option 3 is phrased as a research question, not a prediction.',
  },
  {
    id: 's4-p3',
    kind: 'mcq',
    tier: 'primary',
    prompt: "A proposal's hypothesis section should describe:",
    choices: [
      'Expected outcomes before data collection, expressed as a testable prediction',
      'A brief restatement of the research question in different words',
      "The researcher's confidence level in the study's overall success",
      "The researcher's opinion of the topic",
    ],
    correctIndex: 0,
    explanation: 'Options 2 and 3 sound hypothesis-adjacent, but neither captures the predictive, directional claim a real hypothesis makes.',
  },
  {
    id: 's4-p4',
    kind: 'mcq',
    tier: 'primary',
    prompt: "Which of these is NOT appropriate in a research proposal's hypothesis section?",
    choices: ['"The results showed that..."', '"It is hypothesized that..."', '"Based on prior findings, it is expected that..."', '"We predict that..."'],
    correctIndex: 0,
    explanation: 'The other three all correctly hedge the claim as a prediction — only "the results showed" implies data that doesn\'t exist yet.',
  },
  {
    id: 's4-p5',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which hypothesis correctly matches this RQ: "Does canteen layout affect recycling rates?"',
    choices: [
      'It is expected that a more visible recycling station will increase correct sorting rates.',
      'It is expected that students who attend more assemblies about recycling will sort waste more accurately.',
      'A more visible recycling station increased correct sorting rates in this study.',
      'Canteens should just have more bins.',
    ],
    correctIndex: 0,
    explanation:
      'Option 2 swaps in a different variable (assembly attendance, not layout). Option 3 uses the right variable but is phrased as a completed result.',
  },
  {
    id: 's4-p6',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which sentence correctly signals a hypothesis using appropriate proposal language?',
    choices: [
      'It is expected that students exposed to structured study time will report lower stress than those without it.',
      "Structured study time will definitely reduce every student's stress levels.",
      "Structured study time reduced stress in this study's participants.",
      'Should structured study time reduce stress?',
    ],
    correctIndex: 0,
    explanation: 'Option 2 overstates certainty ("will definitely... every student"), and option 3 is phrased as a completed result.',
  },
  {
    id: 's4-p7',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Why must a hypothesis in a proposal avoid describing actual results?',
    choices: [
      "Because the study hasn't been conducted yet at proposal stage, so only expectations can be honestly stated",
      'Because journals do not accept proposals that contain results',
      'Because results must first be approved by an ethics committee',
      'Because results are always disappointing',
    ],
    correctIndex: 0,
    explanation: 'Options 2 and 3 sound like real academic-process rules, but neither is the actual logical reason.',
  },
  {
    id: 's4-p8',
    kind: 'mcq',
    tier: 'primary',
    prompt:
      'RQ: "How does daily screen time relate to reported anxiety among Grade 10 students?" Which hypothesis is MISMATCHED to this RQ?',
    choices: [
      'It is expected that higher daily screen time will be associated with higher reported anxiety.',
      'It is predicted that students with more screen time will report more anxiety symptoms.',
      'It is expected that higher daily screen time will be associated with shorter sleep duration.',
      'It is expected that students who sleep more will have higher GPAs.',

    ],
    correctIndex: 2,
    explanation:
      'Option 4 is an obviously different topic (sleep and GPA). Option 3 is subtler — it keeps the right variable (screen time) but swaps in the wrong outcome (sleep duration instead of anxiety), so it doesn\'t actually match this RQ either.',
  },
  {
    id: 's4-p9',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which phrase correctly hedges a hypothesis as a prediction, not a certainty?',
    choices: ['"is expected to"', '"has been proven to"', '"was found to"', '"will definitely"'],
    correctIndex: 0,
    explanation: 'Options 2 and 3 both imply the study has already concluded — inappropriate for a hypothesis written before data collection.',
  },
  {
    id: 's4-p10',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'A well-formed hypothesis should include:',
    choices: [
      'The variables from the RQ and a predicted direction of relationship between them',
      'A full literature review supporting every possible outcome',
      'The exact statistical test that will be used to analyze results',
      'The final conclusion of the study',
    ],
    correctIndex: 0,
    explanation: 'Option 2 describes a literature review and option 3 describes methodology — both relevant to a proposal, but not what a hypothesis itself contains.',
  },
]

const stage4Reserve: StageConfig['reserve'] = [
  {
    id: 's4-r1',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'RQ: "What is the relationship between exercise frequency and reported anxiety among Grade 10 students?" Which hypothesis matches?',
    choices: [
      'It is expected that students who exercise more frequently will report lower anxiety.',
      'It is expected that students who exercise more frequently will report higher GPAs.',
      'Students who exercised more frequently reported lower anxiety in this study.',
      'Exercise is good for everyone.',
    ],
    correctIndex: 0,
    explanation: 'Option 2 swaps in the wrong outcome variable (GPA instead of anxiety). Option 3 uses the right variables but as a completed result.',
  },
  {
    id: 's4-r2',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which sentence uses correct hypothesis phrasing?',
    choices: [
      'It is hypothesized that students receiving test-prep coaching will score higher than those who do not.',
      'Test-prep coaching improved scores for students this year.',
      'Will test-prep coaching improve scores for students?',
      'Coaching obviously works — everyone knows that.',
    ],
    correctIndex: 0,
    explanation: 'Option 2 is phrased as a completed result, and option 3 is a research question, not a hypothesis.',
  },
  {
    id: 's4-r3',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'RQ: "Does mindfulness training reduce test anxiety in Grade 12 students?" Which hypothesis is MISMATCHED?',
    choices: [
      'It is expected that students completing mindfulness training will report lower test anxiety.',
      'It is predicted that mindfulness training will reduce reported test anxiety scores.',
      'It is expected that mindfulness training will reduce test anxiety in university students.',
      'It is expected that students with more screen time will report higher anxiety.',
    ],
    correctIndex: 2,
    explanation:
      'Option 4 swaps the topic entirely (screen time). Option 3 is subtler — same variables, but the wrong population (university students instead of Grade 12 students named in the RQ).',
  },
  {
    id: 's4-r4',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'A proposal presents expected outcomes, never actual results, because:',
    choices: [
      'The study has not yet been conducted at proposal stage, so only expectations can honestly be stated',
      'Ethical approval processes prevent researchers from reporting results early',
      'Peer reviewers require hypotheses to remain unconfirmed until publication',
      'Actual results are boring',
    ],
    correctIndex: 0,
    explanation: 'Options 2 and 3 sound like plausible academic-process rules, but neither is the real, simple logical reason.',
  },
  {
    id: 's4-r5',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which phrase correctly hedges a hypothesis?',
    choices: ['"it is predicted that"', '"was found to"', '"proved conclusively that"', '"the data show that"'],
    correctIndex: 0,
    explanation: 'All three wrong options imply results already exist — a hypothesis must stay in predictive, not retrospective, language.',
  },
]

const gapfillCapstone: StageConfig['primary'][number] = {
  id: 's5-capstone',
  kind: 'gapfill',
  tier: 'primary',
  prompt:
    "The dragon's final trial: complete this real process description from the course's Describing a Process handout. Drag each word from the bank into its correct blank — every word is used exactly once.",
  segments: [
    '',
    ', the supercritical fluid (SF) ',
    ' pumped into the vessel ',
    ' contained the solid solute. The SF dissolved and became saturated ',
    ' the solute. The resultant solution was ',
    ' introduced ',
    ' a precipitation chamber ',
    ' expansion through a laser-drilled nozzle. The precipitation unit ',
    ' maintained ',
    ' conditions where the solute had low solubility in the SF. As the SF expanded, its solubility decreased, ',
    ' resulted in a high degree of solute supersaturation and subsequent precipitation.',
  ],
  answers: ['First', 'was', 'which', 'with', 'then', 'into', 'by', 'was', 'at', 'which'],
  explanation:
    'This passage uses passive voice ("was pumped," "was introduced," "was maintained") throughout, plus sequence words (First, then), the method-linker "by expansion," and relative/result linkers (which) — exactly the language pattern expected in a methodology section.',
}

const stage5Primary: StageConfig['primary'] = [
  {
    id: 's5-p1',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which sentence correctly uses passive voice to describe what a piece of equipment is used for?',
    choices: [
      'An electron microscope is used to produce magnified images of very small objects.',
      'Researchers use an electron microscope to produce magnified images of very small objects.',
      'An electron microscope was used once to look at a sample.',
      'Electron microscopes are really cool machines.',
    ],
    correctIndex: 0,
    explanation:
      'Option 2 states the same fact in active voice. Option 3 is passive but describes a one-time past action rather than the equipment\'s general function.',
  },
  {
    id: 's5-p2',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which sentence correctly uses passive voice to describe what this equipment is used for?',
    choices: [
      'A fume cupboard is used to control exposure to toxic, offensive, or flammable vapors, gases, and aerosols.',
      'Scientists use a fume cupboard to control exposure to toxic vapors.',
      'A fume cupboard is used to sterilize laboratory equipment before use.',
      'Fume cupboards look like big boxes.',
    ],
    correctIndex: 0,
    explanation: 'Option 2 is active voice. Option 3 is passive but describes the wrong equipment\'s function — sterilizing equipment is what an autoclave does.',
  },
  {
    id: 's5-p3',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which phrasal verb best completes: "The study will ___ a systematic review of the literature."',
    choices: ['carry out', 'set up', 'look into', 'rule out'],
    correctIndex: 0,
    explanation: '"Carry out" means to perform or execute a task or procedure — the other three phrasal verbs are real research verbs, just the wrong meaning here.',
  },
  {
    id: 's5-p4',
    kind: 'mcq',
    tier: 'primary',
    prompt: "Which phrasal verb means 'to reduce a large set of options to a smaller, more specific set'?",
    choices: ['narrow down', 'rule out', 'look into', 'carry out'],
    correctIndex: 0,
    explanation: '"Rule out" is close in feel (also about reducing options) but means eliminating a possibility entirely, not gradually focusing.',
  },
  {
    id: 's5-p5',
    kind: 'mcq',
    tier: 'primary',
    prompt: "Which phrasal verb means 'to eliminate a possibility'?",
    choices: ['rule out', 'narrow down', 'account for', 'set up'],
    correctIndex: 0,
    explanation: '"Narrow down" is a tempting near-miss — it also reduces options, but by focusing rather than eliminating.',
  },
  {
    id: 's5-p6',
    kind: 'mcq',
    tier: 'primary',
    prompt: "Which phrasal verb means 'to explain the cause of something'?",
    choices: ['account for', 'find out', 'carry out', 'set up'],
    correctIndex: 0,
    explanation: '"Find out" is close in feel (also about discovering something) but means to learn new information, not to explain a cause.',
  },
  {
    id: 's5-p7',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which linking word correctly signals the FIRST step in a method description?',
    choices: ['First', 'Subsequently', 'Then', 'As a result'],
    correctIndex: 0,
    explanation: '"Subsequently" and "then" are also sequence words, but both signal a LATER step, not the opening one.',
  },
  {
    id: 's5-p8',
    kind: 'mcq',
    tier: 'primary',
    prompt: 'Which linking word signals a RESULT or consequence in a method description?',
    choices: ['As a result', 'Subsequently', 'Then', 'First'],
    correctIndex: 0,
    explanation: '"Subsequently" and "then" both signal time order, not causation — "as a result" is the only one that signals a consequence.',
  },
  gapfillCapstone,
]

const stage5Reserve: StageConfig['reserve'] = [
  {
    id: 's5-r1',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which sentence correctly uses passive voice to describe what this equipment is used for?',
    choices: [
      'Petri dishes are used to culture cells.',
      'We use petri dishes to culture cells.',
      'Petri dishes are used to hold several test tubes at once.',
      'Petri dishes are round and flat.',
    ],
    correctIndex: 0,
    explanation: 'Option 2 is active voice. Option 3 is passive but describes the wrong equipment — holding test tubes is a test tube rack\'s job.',
  },
  {
    id: 's5-r2',
    kind: 'mcq',
    tier: 'reserve',
    prompt: "Which phrasal verb means 'to prepare equipment or a system for use'?",
    choices: ['set up', 'carry out', 'look into', 'rule out'],
    correctIndex: 0,
    explanation: '"Carry out" is a tempting near-miss — it\'s also about doing a procedure, but means executing a task, not preparing equipment.',
  },
  {
    id: 's5-r3',
    kind: 'mcq',
    tier: 'reserve',
    prompt: "Which phrasal verb means 'to investigate'?",
    choices: ['look into', 'find out', 'account for', 'set up'],
    correctIndex: 0,
    explanation: '"Find out" is close in meaning (also about gaining knowledge) but refers to learning a specific fact, not investigating a matter.',
  },
  {
    id: 's5-r4',
    kind: 'mcq',
    tier: 'reserve',
    prompt: "Which phrasal verb means 'to discover information'?",
    choices: ['find out', 'look into', 'narrow down', 'carry out'],
    correctIndex: 0,
    explanation: '"Look into" is a tempting near-miss — it\'s also about seeking information, but describes the act of investigating, not the moment of discovery.',
  },
  {
    id: 's5-r5',
    kind: 'mcq',
    tier: 'reserve',
    prompt: 'Which sentence correctly uses "which" to add a result clause, as in academic process writing?',
    choices: [
      'The pH was lowered, which increased precipitation.',
      'The pH was lowered, which had increased precipitation.',
      'The pH, which was lowered, then increased precipitation.',
      'Which the pH was lowered, precipitation increased.',
    ],
    correctIndex: 0,
    explanation:
      'Option 2\'s tense ("had increased") illogically implies precipitation rose before the pH was even lowered. Option 3 reorders the clause so "which" now describes the pH itself, muddling what actually caused the increase.',
  },
]

export const STAGES: StageConfig[] = [
  {
    id: 1,
    routeSlug: 'find-the-egg',
    title: 'Find the Egg',
    subtitle: 'The Significance of the Study',
    instructionFlavor:
      'The egg lies hidden in the deep cave, wrapped in fog and rubble. Answer true to your knowledge of why research matters, and the stone will crack open to reveal it.',
    visualMetaphor: 'cave',
    primary: stage1Primary,
    reserve: stage1Reserve,
  },
  {
    id: 2,
    routeSlug: 'hatch-the-egg',
    title: 'Hatch the Egg',
    subtitle: 'The Literature Review',
    instructionFlavor:
      'The egg rests on its pedestal, warm with promise. Every correct answer about the 3Cs, synthesis, and the research gap adds a crack — until new life breaks free.',
    visualMetaphor: 'pedestal',
    primary: stage2Primary,
    reserve: stage2Reserve,
  },
  {
    id: 3,
    routeSlug: 'feed-the-dragon',
    title: 'Feed the Dragon',
    subtitle: 'The Research Question',
    instructionFlavor:
      'Your hatchling is hungry for strong, well-formed questions. Feed it wisely — vague topics, opinions, and disguised hypotheses will not nourish it.',
    visualMetaphor: 'feeding',
    primary: stage3Primary,
    reserve: stage3Reserve,
  },
  {
    id: 4,
    routeSlug: 'bond-with-the-dragon',
    title: 'Bond with the Dragon',
    subtitle: 'The Hypothesis',
    instructionFlavor:
      'Trust between rider and dragon is forged through precision. Match each hypothesis to its question, and speak only of expected outcomes — never results not yet earned.',
    visualMetaphor: 'bond',
    primary: stage4Primary,
    reserve: stage4Reserve,
  },
  {
    id: 5,
    routeSlug: 'ride-the-dragon',
    title: 'Ride the Dragon',
    subtitle: 'The Methodology',
    instructionFlavor:
      'The dragon readies its wings. Command it with the precise language of method — passive voice, the right verbs, the right sequence — and the sky is yours.',
    visualMetaphor: 'liftoff',
    primary: stage5Primary,
    reserve: stage5Reserve,
  },
]

export const SCORE_PER_CORRECT = 10
export const SCORE_PENALTY_PER_INCORRECT = 5
export const PASS_THRESHOLD_RATIO = 0.6

export function maxPrimaryScore(stage: StageConfig): number {
  return stage.primary.length * SCORE_PER_CORRECT
}

export function passThreshold(stage: StageConfig): number {
  return Math.ceil(maxPrimaryScore(stage) * PASS_THRESHOLD_RATIO)
}
