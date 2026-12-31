A="""1 WR9_nsLyaEY Welcome!
2 1-U7o9xjWQc Hello, I'm Anna!
3 IEA9LMy-N3M I'm Here!
4 Z5PF-vJdUdc What is it?
5 lDaZB5BBw7M Where Are You?
6 T3AJ29_2IX8 Where Is the Gym
7 Ka33lX-kbMg What Are You Doing?
8 sp0cwcd1fGE Are You Busy?
9 ZfdNbSe7Prw Is It Cold?
10 1Lo_ICJYxZI Come Over to My Place
11 8_npDNRKGIE This Is My Neighborhood
12 cyRaZA9ZD08 Meet My Family
13 jkutq1P7AHU Happy Birthday, William Shakespeare!
14 4Xn1Ysdmuvg How About This?
15 c6_7RYaNgdA I Love People-Watching!
16 QQavoMYmMVE Where Are You From?
17 91sCUUVTDV8 Are You Free on Friday?
18 he12VfXp5Ec She Always Does That
19 lgEodUvA5Po When Do I Start?
20 2juFXfLsSJk What Can You Do?
21 A9lwBqNZEh8 Can You Come to the Party?
22 8Whu9xgm3dE Next Summer...
23 DzaLlp_kG6c What Do You Want?
24 7BDjr0Oc6VM Yesterday Was Amazing
25 bfRNAlZRiHg Watch Out!
26 x2SQcTFvVzw This Game Is Fun!
27 d_4TVWhqX4E Lesson 27
28 rn7kmGroxKs I Passed It!
29 _demyJmMyCo A Long Time Ago
30 GnQEE0gEir0 Rolling on the River
31 xfMnWypEufs Take Me Out to the Ball Game
32 1egFRwUFc48 Welcome to the Treehouse!
33 GpiXMzf3FvY Learning America's Sport
34 qIiGG0pwzwk What Will I Do?
35 6rFolPv2ntQ Let's Make Dinner!
36 NXYXu9Kcb7o I Can Fix this!
37 AGYPb0eeIs8 Let's Agree to Disagree
38 oPEzfd7ZKQs She's my best friend!
39 FpCQfJLD4K8 It's Unbelievable!
40 sHVX77yDQbs The Woods Are Alive
41 jCSHkjcmZvs Teamwork Works Best With a Team
42 0aa78zW51so I Was Minding My Own Business
43 4z_TK18v2u8 Time for Plan B
45 R4SVqLFBhVY This Land is Your Land
46 1z7pSR1nW54 May I Borrow That?
47 vlNqXVmMPNY How Can I Help?
48 Dngj5yTCQIY Have You Ever...?
49 qDqwN0mXm1o Operation Spy
50 DGAUQIcY8FA Back to School
51 GvjBCQ3KOws Lesson 51
52 vJPvOYb1K10 Taking Chances"""
B="""3 a7X5ftOnp74 He Said - She Said
4 OR0d7fb_Ls0 Run Away With the Circus!
5 yJ5fpEFx6j8 Greatest Vacation of All Time
8 WoJVDTaQQ5A Lesson 8
10 O08F0xp1UGk Visit to Peru
11 DimMV7rUOhQ The Big Snow
12 VwoIWAsBQgM Run! Bees!
13 sh-haAqZiy8 Save the Bees!
14 5fkai35hhVI Made for Each Other
15 bUvWLxbXtkE Before and After
16 0drJKfs3voQ Find Your Joy!
17 Ow8u0Zk2wV4 Flour Baby, Part 1
18 AMjUoPYXkdY Flour Baby, Part 2
19 -e3XRPYy-ig Movie Night
20 s9gHdZNuBuU The Test Drive
21 Gn383Wyl0UQ It Speaks to Me
22 EOyRn0ajkgM Trash to Treasure, Part 2
23 V_b9YReldOk Rock Star
24 yjFq34vMMJQ I Feel Super!
25 HTn-fhGncO0 Only Human
26 an8xrZuIKuQ Two Annas
28 uUl6WkwKNxs For the Birds
29 Az3f5OQDtAw Where There's Smoke...
30 mhCAuZBPaNM Dream a Little Dream"""
C="""C830bmzNjDc|Is breakfast the most important meal of the day?|6 Minute English
2lxvNnGkdTo|What's your favourite snack?|6 Minute English
Efi9tB75cZs|The story behind coffee|6 Minute English
wUF33157hYI|How to talk about likes and dislikes|Easy English Conversations
4C4wlOAscvY|Talking about food|Real Easy English
qHWtJtRSYjc|Talking about jobs|Real Easy English
kTf0V4HyFtM|Talk about what you did last weekend|Easy English Conversations
sJ7sRSK2in4|Talking about routines|Real Easy English
0b1sPJq1BaA|Talking about friends|Real Easy English
gCs4knrlnD4|Talk about your habits|Easy English Conversations
uwKJibLD1_s|In the bedroom: 10 easy words|Easy English Words
zILBxN25nJs|Shops: 10 easy words|Easy English Words
5oEhOwtp_nU|Everyday objects: 10 easy words|Easy English Words
TJ5YmA8hiwA|London life: British breakfasts|English Rewind
HEVxB7C3YuQ|Kitchens and cooking|The Vocabulary Show
ugNCvRV_9JQ|Coffee: 26 English words|The Vocabulary Show
7FJNBRuwbPU|Work: phrasal verbs with Georgie|Phrasal verbs
I0quE9MCm3A|Eating: phrasal verbs with Georgie|Phrasal verbs
7iv_fmcCsk0|6 phrasal verbs for cleaning|Phrasal verbs
0e1G8ZCOx1w|5 things you can do with a phone|Vocabulary
5ZQ65RbsAB8|Young women on social media|6 Minute English"""
def parse(x):return [(l.split(' ',2)[0],l.split(' ',2)[1],l.split(' ',2)[2]) for l in x.split('\n')]
VA=parse(A);VB=parse(B);VC=[tuple(l.split('|')) for l in C.split('\n')]
