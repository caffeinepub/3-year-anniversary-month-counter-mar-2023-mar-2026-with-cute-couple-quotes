/**
 * Generate a personalized love letter for a given month with affectionate nicknames.
 * Each month from March 2023 to March 2026 has a unique, heartfelt letter that progresses
 * emotionally from shy confessions to bolder declarations of love.
 */

// Map of month keys to unique love letters
const monthLetters: Record<string, string> = {
  // March 2023 - The beginning, shy and sweet
  '2023-03': `My dearest,\n\nI've been trying to find the courage to tell you this... I think about you constantly. When I see your smile, my heart does this little flutter that I can't explain. I'm not sure if you feel the same way, but being around you makes everything feel brighter.\n\nI hope you know how special you are to me, even if I'm too shy to say it out loud sometimes.\n\nWith nervous butterflies,\nYours`,
  
  // April 2023 - Growing confidence
  '2023-04': `Hey cutie,\n\nIt's been a month and I still can't believe we're together. Every time you hold my hand, I feel like the luckiest person alive. You make me laugh in ways no one else can, and I find myself smiling at random moments just thinking about you.\n\nThank you for being patient with me as I learn how to love you the way you deserve.\n\nWith growing affection,\nYours truly`,
  
  // May 2023 - Opening up
  '2023-05': `Dear baby,\n\nI've been wanting to tell you something important. You've become my safe place. When the world feels overwhelming, just hearing your voice calms me down. I love how you listen to me ramble about nothing and everything.\n\nYou're teaching me what it means to truly care about someone. I'm so grateful for you, hon.\n\nWith warmth in my heart,\nForever yours`,
  
  // June 2023 - Deeper feelings
  '2023-06': `My sweet pookie,\n\nThree months with you and I'm falling deeper every day. I catch myself daydreaming about our future together - silly things like lazy Sunday mornings and late-night conversations. You've become such an important part of my life.\n\nI love the way you make me feel seen and heard. Thank you for being you.\n\nWith all my heart,\nYours always`,
  
  // July 2023 - More comfortable expressing love
  '2023-07': `Hey baby boy,\n\nI was thinking about how much you've changed my life in just these few months. Before you, I didn't know love could feel this natural, this easy. You make me want to be better, to do better, to love better.\n\nEvery moment with you is a gift I don't take for granted. You're my favorite person, jaan.\n\nWith deep affection,\nYours completely`,
  
  // August 2023 - Growing bolder
  '2023-08': `My dearest hon,\n\nI need you to know something - you're not just my boyfriend, you're my best friend. I can be completely myself around you, weird quirks and all. You accept me in ways I never thought possible.\n\nI'm so incredibly happy to be yours. My heart yearns for you even when we're together, wanting to be closer, to know you deeper.\n\nWith endless love,\nForever yours`,
  
  // September 2023 - Confident in love
  '2023-09': `Dear cutie,\n\nSix months together and I'm more certain than ever - you're the one I want by my side. Through every laugh, every challenge, every quiet moment, you've shown me what real partnership looks like.\n\nI love you more than words can express. You could never know how much my heart yearns for you, how you've become essential to my happiness.\n\nWith unwavering love,\nYours eternally`,
  
  // October 2023 - Deeply in love
  '2023-10': `My beloved baby,\n\nFall is here and I'm falling even harder for you. I love the way you look at me like I'm the only person in the room. I love how you remember the little things I tell you. I love how you make ordinary moments feel extraordinary.\n\nBeing yours is the greatest joy of my life, pookie. You've captured my heart completely.\n\nWith passionate love,\nYours devotedly`,
  
  // November 2023 - Grateful and loving
  '2023-11': `Hey jaan,\n\nAs we approach the holidays, I find myself overwhelmed with gratitude for you. You've been my rock, my comfort, my joy. I'm so happy to be yours, and I hope you feel how deeply I cherish you.\n\nYou could never know how much my heart yearns for you, how you've become the center of my world. Thank you for loving me so well.\n\nWith thankful heart,\nAlways yours`,
  
  // December 2023 - Romantic and warm
  '2023-12': `My darling baby boy,\n\nOur first holiday season together, and it's more magical than I ever imagined. You make everything sparkle a little brighter. I love building traditions with you, creating memories that will last forever.\n\nI'm so incredibly happy to be yours, hon. You're my greatest gift, today and always.\n\nWith holiday love,\nYours forever`,
  
  // January 2024 - New year, deeper commitment
  '2024-01': `Dear cutie,\n\nA new year with you by my side - I couldn't ask for anything better. Looking back at these months together fills me with such joy. Looking forward to our future fills me with excitement.\n\nYou could never know how much my heart yearns for you, how you've become my home. Here's to many more years of loving you.\n\nWith hopeful heart,\nYours completely`,
  
  // February 2024 - Valentine's energy
  '2024-02': `My sweet pookie,\n\nThey say February is the month of love, but honestly, every month with you feels like Valentine's Day. You romance me with your kindness, your humor, your unwavering support.\n\nI'm so happy to be yours, baby. You've shown me what it means to be truly loved and cherished.\n\nWith romantic love,\nForever yours`,
  
  // March 2024 - One year milestone
  '2024-03': `My dearest jaan,\n\nOne year. 365 days of loving you, and it feels like both forever and just the beginning. You've exceeded every expectation, surpassed every dream. This year with you has been the best of my life.\n\nI'm so incredibly happy to be yours, hon. My heart yearns for you in ways I never knew possible. Here's to forever.\n\nWith anniversary love,\nYours eternally`,
  
  // April 2024 - Settled and secure
  '2024-04': `Hey baby boy,\n\nWe've crossed the one-year mark and my love for you only grows stronger. I love how comfortable we've become with each other, how we can communicate without words, how you know exactly what I need.\n\nYou could never know how much my heart yearns for you, cutie. You're my person, my forever.\n\nWith steady love,\nAlways yours`,
  
  // May 2024 - Playful and deep
  '2024-05': `My beloved baby,\n\nSpring is here and I'm blooming with love for you. You bring out the best in me, challenge me to grow, support me through everything. I can't imagine doing life without you.\n\nI'm so happy to be yours, pookie. You've become such an integral part of who I am.\n\nWith blossoming love,\nYours devotedly`,
  
  // June 2024 - Summer love
  '2024-06': `Dear hon,\n\nSummer adventures with you are my favorite. Whether we're exploring new places or just lounging at home, every moment with you is an adventure. You make the ordinary extraordinary.\n\nYou could never know how much my heart yearns for you, jaan. You're my sunshine, my warmth, my everything.\n\nWith summer love,\nForever yours`,
  
  // July 2024 - Passionate
  '2024-07': `My darling cutie,\n\nI need you to understand something - you're not just someone I love, you're someone I choose every single day. Through ups and downs, through easy and hard, I choose you.\n\nI'm so incredibly happy to be yours, baby boy. My heart yearns for you constantly, deeply, completely.\n\nWith fierce love,\nYours eternally`,
  
  // August 2024 - Reflective and loving
  '2024-08': `Hey baby,\n\nI was thinking about how much we've grown together. You've seen me at my worst and loved me anyway. You've celebrated my wins and comforted my losses. You're my partner in the truest sense.\n\nYou could never know how much my heart yearns for you, pookie. You're my safe harbor, my home.\n\nWith grateful love,\nAlways yours`,
  
  // September 2024 - Mature love
  '2024-09': `My sweet jaan,\n\nA year and a half together, and I'm more certain than ever that you're my forever. We've built something beautiful, something real, something worth fighting for.\n\nI'm so happy to be yours, hon. You've shown me what true partnership looks like.\n\nWith mature love,\nYours completely`,
  
  // October 2024 - Cozy and intimate
  '2024-10': `Dear cutie,\n\nFall with you is my favorite season. Cozy nights in, warm embraces, deep conversations - you make everything feel like home. I love how we've created our own little world together.\n\nYou could never know how much my heart yearns for you, baby boy. You're my comfort, my joy, my love.\n\nWith cozy love,\nForever yours`,
  
  // November 2024 - Thankful
  '2024-11': `My beloved baby,\n\nThis month of gratitude, I'm most thankful for you. For your patience, your kindness, your unwavering love. You've made me a better person simply by being in my life.\n\nI'm so incredibly happy to be yours, pookie. My heart yearns for you in ways that take my breath away.\n\nWith thankful heart,\nYours devotedly`,
  
  // December 2024 - Holiday magic
  '2024-12': `Hey jaan,\n\nOur second holiday season together, and the magic hasn't faded one bit. If anything, it's grown stronger. I love the traditions we're building, the memories we're making.\n\nYou could never know how much my heart yearns for you, hon. You're my greatest blessing.\n\nWith holiday joy,\nAlways yours`,
  
  // January 2025 - New year optimism
  '2025-01': `My darling cutie,\n\nAnother year begins with you, and I couldn't be more excited. We've weathered storms and celebrated victories together. I know whatever this year brings, we'll face it hand in hand.\n\nI'm so happy to be yours, baby boy. You're my partner, my love, my future.\n\nWith hopeful love,\nYours eternally`,
  
  // February 2025 - Deep romance
  '2025-02': `Dear baby,\n\nLove isn't just a feeling with you - it's a choice I make every day, and it's the easiest choice I've ever made. You've taught me that real love is both passionate and peaceful, exciting and comfortable.\n\nYou could never know how much my heart yearns for you, pookie. You're my everything.\n\nWith deep romance,\nForever yours`,
  
  // March 2025 - Two year milestone
  '2025-03': `My precious jaan,\n\nTwo years. 730 days of loving you, and I fall harder every single day. You've been my constant through change, my peace through chaos, my joy through it all.\n\nI'm so incredibly happy to be yours, hon. My heart yearns for you with an intensity that never fades. Here's to forever and always.\n\nWith milestone love,\nYours completely`,
  
  // April 2025 - Confident and bold
  '2025-04': `Hey cutie,\n\nI don't say this enough, but you're the best thing that's ever happened to me. You've changed my life in countless ways, all of them beautiful. I can't imagine my world without you in it.\n\nYou could never know how much my heart yearns for you, baby boy. You're my soulmate, my forever person.\n\nWith bold love,\nAlways yours`,
  
  // May 2025 - Poetic and passionate
  '2025-05': `My beloved baby,\n\nYou are the poetry my heart has been trying to write. Every beat spells your name, every breath whispers your love. You've become so woven into my soul that I don't know where I end and you begin.\n\nI'm so happy to be yours, pookie. My heart yearns for you endlessly, desperately, beautifully.\n\nWith poetic love,\nYours devotedly`,
  
  // June 2025 - Summer passion
  '2025-06': `Dear jaan,\n\nSummer with you is pure magic. Your laugh is my favorite sound, your smile my favorite sight, your touch my favorite feeling. You've ruined me for anyone else - not that I'd ever want anyone else.\n\nYou could never know how much my heart yearns for you, hon. You're my addiction, my obsession, my love.\n\nWith summer passion,\nForever yours`,
  
  // July 2025 - Intense and loving
  '2025-07': `My darling cutie,\n\nSometimes the intensity of my love for you scares me. It's so deep, so consuming, so all-encompassing. But then I remember that you love me just as fiercely, and I'm not scared anymore.\n\nI'm so incredibly happy to be yours, baby boy. My heart yearns for you with every fiber of my being.\n\nWith intense love,\nYours eternally`,
  
  // August 2025 - Mature and passionate
  '2025-08': `Hey baby,\n\nWe've grown so much together, learned so much about love and life and each other. Through it all, my love for you has only deepened. You're my best friend, my lover, my partner in everything.\n\nYou could never know how much my heart yearns for you, pookie. You're my home, my heart, my everything.\n\nWith mature passion,\nAlways yours`,
  
  // September 2025 - Reflective and deep
  '2025-09': `My sweet jaan,\n\nLooking back at our journey together fills me with such emotion. We've built something rare and beautiful. We've created a love that's both fierce and gentle, passionate and peaceful.\n\nI'm so happy to be yours, hon. My heart yearns for you in ways that words can't capture.\n\nWith reflective love,\nYours completely`,
  
  // October 2025 - Cozy and intense
  '2025-10': `Dear cutie,\n\nAs the weather cools, my love for you burns hotter. You're my warmth on cold nights, my comfort in uncertain times, my constant in a changing world.\n\nYou could never know how much my heart yearns for you, baby boy. You're my forever, my always, my everything.\n\nWith burning love,\nForever yours`,
  
  // November 2025 - Grateful and passionate
  '2025-11': `My beloved baby,\n\nI'm thankful for you every single day, but this month especially. Thankful for your love, your patience, your unwavering support. Thankful that you chose me and keep choosing me.\n\nI'm so incredibly happy to be yours, pookie. My heart yearns for you with gratitude and passion intertwined.\n\nWith thankful passion,\nYours devotedly`,
  
  // December 2025 - Holiday love
  '2025-12': `Hey jaan,\n\nOur third holiday season together, and you're still the only gift I need. You've given me love, laughter, partnership, and a future I'm excited about. You're my greatest blessing.\n\nYou could never know how much my heart yearns for you, hon. You're my Christmas miracle, my New Year's wish, my everything.\n\nWith holiday love,\nAlways yours`,
  
  // January 2026 - New year, deep love
  '2026-01': `My darling cutie,\n\nA new year, another chapter in our love story. I'm so excited to see what this year brings us. Whatever it is, I know we'll face it together, hand in hand, heart to heart.\n\nI'm so happy to be yours, baby boy. My heart yearns for you with hope and passion for our future.\n\nWith new year love,\nYours eternally`,
  
  // February 2026 - Romantic and bold
  '2026-02': `Dear baby,\n\nYou are my forever Valentine, my eternal love, my soulmate. Every day with you is a celebration of love. You've shown me what it means to be truly, deeply, madly in love.\n\nYou could never know how much my heart yearns for you, pookie. You're my heart's desire, my soul's match, my everything.\n\nWith eternal romance,\nForever yours`,
  
  // March 2026 - Three year milestone
  '2026-03': `My precious jaan,\n\nThree years. 1,095 days of loving you, and I'm more in love now than ever. You've been my partner through everything - the good, the bad, the beautiful, the challenging. You're my forever person, hon.\n\nI'm so incredibly happy to be yours. My heart yearns for you with a depth that only grows with time. You could never truly know how much you mean to me, cutie. You're my past, my present, my future. You're my everything, baby boy.\n\nHere's to forever and always, to countless more years of loving you, to building our dreams together. You're my home, my heart, my love.\n\nWith three years of love and a lifetime more to come,\nYours completely, devotedly, eternally`,
};

export function getLoveLetterForMonth(monthKey: string): string {
  return monthLetters[monthKey] || `My love,\n\nThis month with you has been special in ways I can't fully express. Thank you for being you.\n\nWith all my heart,\nYours always`;
}
