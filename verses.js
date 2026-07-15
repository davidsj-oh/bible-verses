// Navigators Topical Memory System — 60 verses, NIV
// Scripture quotations taken from The Holy Bible, New International Version (NIV).
// See index.html "About" screen for full copyright notice (Biblica, Inc.).

const SERIES_INFO = {
  A: "Live the New Life",
  B: "Proclaim Christ",
  C: "Rely on God's Resources",
  D: "Be Christ's Disciple",
  E: "Grow in Christlikeness",
};

const VERSES = [
  // A. Live the New Life
  { series: "A", topic: "Christ the Center", reference: "2 Corinthians 5:17", text: "Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!" },
  { series: "A", topic: "Christ the Center", reference: "Galatians 2:20", text: "I have been crucified with Christ and I no longer live, but Christ lives in me. The life I now live in the body, I live by faith in the Son of God, who loved me and gave himself for me." },
  { series: "A", topic: "Obedience to Christ", reference: "Romans 12:1", text: "Therefore, I urge you, brothers and sisters, in view of God's mercy, to offer your bodies as a living sacrifice, holy and pleasing to God—this is your true and proper worship." },
  { series: "A", topic: "Obedience to Christ", reference: "John 14:21", text: "Whoever has my commands and keeps them is the one who loves me. The one who loves me will be loved by my Father, and I too will love them and show myself to them." },
  { series: "A", topic: "The Word", reference: "2 Timothy 3:16", text: "All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in righteousness." },
  { series: "A", topic: "The Word", reference: "Joshua 1:8", text: "Keep this Book of the Law always on your lips; meditate on it day and night, so that you may be careful to do everything written in it. Then you will be prosperous and successful." },
  { series: "A", topic: "Prayer", reference: "John 15:7", text: "If you remain in me and my words remain in you, ask whatever you wish, and it will be done for you." },
  { series: "A", topic: "Prayer", reference: "Philippians 4:6-7", text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus." },
  { series: "A", topic: "Fellowship", reference: "Matthew 18:20", text: "For where two or three gather in my name, there am I with them." },
  { series: "A", topic: "Fellowship", reference: "Hebrews 10:24-25", text: "And let us consider how we may spur one another on toward love and good deeds, not giving up meeting together, as some are in the habit of doing, but encouraging one another—and all the more as you see the Day approaching." },
  { series: "A", topic: "Witnessing", reference: "Matthew 4:19", text: "Come, follow me, Jesus said, and I will send you out to fish for people." },
  { series: "A", topic: "Witnessing", reference: "Romans 1:16", text: "For I am not ashamed of the gospel, because it is the power of God that brings salvation to everyone who believes: first to the Jew, then to the Gentile." },

  // B. Proclaim Christ
  { series: "B", topic: "All Have Sinned", reference: "Romans 3:23", text: "For all have sinned and fall short of the glory of God." },
  { series: "B", topic: "All Have Sinned", reference: "Isaiah 53:6", text: "We all, like sheep, have gone astray, each of us has turned to our own way; and the Lord has laid on him the iniquity of us all." },
  { series: "B", topic: "Sin's Penalty", reference: "Romans 6:23", text: "For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord." },
  { series: "B", topic: "Sin's Penalty", reference: "Hebrews 9:27", text: "Just as people are destined to die once, and after that to face judgment." },
  { series: "B", topic: "Christ Paid the Penalty", reference: "Romans 5:8", text: "But God demonstrates his own love for us in this: While we were still sinners, Christ died for us." },
  { series: "B", topic: "Christ Paid the Penalty", reference: "1 Peter 3:18", text: "For Christ also suffered once for sins, the righteous for the unrighteous, to bring you to God. He was put to death in the body but made alive in the Spirit." },
  { series: "B", topic: "Salvation is not by Works", reference: "Ephesians 2:8-9", text: "For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God—not by works, so that no one can boast." },
  { series: "B", topic: "Salvation is not by Works", reference: "Titus 3:5", text: "He saved us, not because of righteous things we had done, but because of his mercy. He saved us through the washing of rebirth and renewal by the Holy Spirit." },
  { series: "B", topic: "Must Receive Christ", reference: "John 1:12", text: "Yet to all who did receive him, to those who believed in his name, he gave the right to become children of God." },
  { series: "B", topic: "Must Receive Christ", reference: "Revelation 3:20", text: "Here I am! I stand at the door and knock. If anyone hears my voice and opens the door, I will come in and eat with that person, and they with me." },
  { series: "B", topic: "Assurance of Salvation", reference: "1 John 5:13", text: "I write these things to you who believe in the name of the Son of God so that you may know that you have eternal life." },
  { series: "B", topic: "Assurance of Salvation", reference: "John 5:24", text: "Very truly I tell you, whoever hears my word and believes him who sent me has eternal life and will not be judged but has crossed over from death to life." },

  // C. Rely on God's Resources
  { series: "C", topic: "His Spirit", reference: "1 Corinthians 3:16", text: "Don't you know that you yourselves are God's temple and that God's Spirit dwells in your midst?" },
  { series: "C", topic: "His Spirit", reference: "1 Corinthians 2:12", text: "What we have received is not the spirit of the world, but the Spirit who is from God, so that we may understand what God has freely given us." },
  { series: "C", topic: "His Strength", reference: "Isaiah 41:10", text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand." },
  { series: "C", topic: "His Strength", reference: "Philippians 4:13", text: "I can do all this through him who gives me strength." },
  { series: "C", topic: "His Faithfulness", reference: "Lamentations 3:22-23", text: "Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness." },
  { series: "C", topic: "His Faithfulness", reference: "Numbers 23:19", text: "God is not human, that he should lie, not a human being, that he should change his mind. Does he speak and then not act? Does he promise and not fulfill?" },
  { series: "C", topic: "His Peace", reference: "Isaiah 26:3", text: "You will keep in perfect peace those whose minds are steadfast, because they trust in you." },
  { series: "C", topic: "His Peace", reference: "1 Peter 5:7", text: "Cast all your anxiety on him because he cares for you." },
  { series: "C", topic: "His Provision", reference: "Romans 8:32", text: "He who did not spare his own Son, but gave him up for us all—how will he not also, along with him, graciously give us all things?" },
  { series: "C", topic: "His Provision", reference: "Philippians 4:19", text: "And my God will meet all your needs according to the riches of his glory in Christ Jesus." },
  { series: "C", topic: "His Help in Temptation", reference: "Hebrews 2:18", text: "Because he himself suffered when he was tempted, he is able to help those who are being tempted." },
  { series: "C", topic: "His Help in Temptation", reference: "Psalm 119:9,11", text: "How can a young person stay on the path of purity? By living according to your word. ... I have hidden your word in my heart that I might not sin against you." },

  // D. Be Christ's Disciple
  { series: "D", topic: "Put Christ First", reference: "Matthew 6:33", text: "But seek first his kingdom and his righteousness, and all these things will be given to you as well." },
  { series: "D", topic: "Put Christ First", reference: "Luke 9:23", text: "Then he said to them all: \"Whoever wants to be my disciple must deny themselves and take up their cross daily and follow me.\"" },
  { series: "D", topic: "Separate From the World", reference: "1 John 2:15-16", text: "Do not love the world or anything in the world. If anyone loves the world, love for the Father is not in them. For everything in the world—the lust of the flesh, the lust of the eyes, and the pride of life—comes not from the Father but from the world." },
  { series: "D", topic: "Separate From the World", reference: "Romans 12:2", text: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind." },
  { series: "D", topic: "Be Steadfast", reference: "1 Corinthians 15:58", text: "Therefore, my dear brothers and sisters, stand firm. Let nothing move you. Always give yourselves fully to the work of the Lord, because you know that your labor in the Lord is not in vain." },
  { series: "D", topic: "Be Steadfast", reference: "Hebrews 12:3", text: "Consider him who endured such opposition from sinners, so that you will not grow weary and lose heart." },
  { series: "D", topic: "Serve Others", reference: "Mark 10:45", text: "For even the Son of Man did not come to be served, but to serve, and to give his life as a ransom for many." },
  { series: "D", topic: "Serve Others", reference: "2 Corinthians 4:5", text: "For what we preach is not ourselves, but Jesus Christ as Lord, and ourselves as your servants for Jesus' sake." },
  { series: "D", topic: "Give Generously", reference: "Proverbs 3:9-10", text: "Honor the Lord with your wealth, with the firstfruits of all your crops; then your barns will be filled to overflowing, and your vats will brim over with new wine." },
  { series: "D", topic: "Give Generously", reference: "2 Corinthians 9:6-7", text: "Whoever sows sparingly will also reap sparingly, and whoever sows generously will also reap generously. Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver." },
  { series: "D", topic: "Develop World Vision", reference: "Acts 1:8", text: "You will receive power when the Holy Spirit comes on you; and you will be my witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth." },
  { series: "D", topic: "Develop World Vision", reference: "Matthew 28:19-20", text: "Go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, and teaching them to obey everything I have commanded you. And surely I am with you always, to the very end of the age." },

  // E. Grow in Christlikeness
  { series: "E", topic: "Love", reference: "John 13:34-35", text: "A new command I give you: Love one another. As I have loved you, so you must love one another. By this everyone will know that you are my disciples, if you love one another." },
  { series: "E", topic: "Love", reference: "1 John 3:18", text: "Dear children, let us not love with words or speech but with actions and in truth." },
  { series: "E", topic: "Humility", reference: "Philippians 2:3-4", text: "Do nothing out of selfish ambition or vain conceit. Rather, in humility value others above yourselves, not looking to your own interests but each of you to the interests of the others." },
  { series: "E", topic: "Humility", reference: "1 Peter 5:5-6", text: "In the same way, you who are younger, submit yourselves to your elders. All of you, clothe yourselves with humility toward one another, because, \"God opposes the proud but shows favor to the humble.\" Humble yourselves, therefore, under God's mighty hand, that he may lift you up in due time." },
  { series: "E", topic: "Purity", reference: "Ephesians 5:3", text: "But among you there must not be even a hint of sexual immorality, or of any kind of impurity, or of greed, because these are improper for God's holy people." },
  { series: "E", topic: "Purity", reference: "1 Peter 2:11", text: "Dear friends, I urge you, as foreigners and exiles, to abstain from sinful desires, which wage war against your soul." },
  { series: "E", topic: "Honesty", reference: "Leviticus 19:11", text: "Do not steal. Do not lie. Do not deceive one another." },
  { series: "E", topic: "Honesty", reference: "Acts 24:16", text: "So I strive always to keep my conscience clear before God and man." },
  { series: "E", topic: "Faith", reference: "Hebrews 11:6", text: "And without faith it is impossible to please God, because anyone who comes to him must believe that he exists and that he rewards those who earnestly seek him." },
  { series: "E", topic: "Faith", reference: "Romans 4:20-21", text: "Yet he did not waver through unbelief regarding the promise of God, but was strengthened in his faith and gave glory to God, being fully persuaded that God had power to do what he had promised." },
  { series: "E", topic: "Good Works", reference: "Galatians 6:9-10", text: "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up. Therefore, as we have opportunity, let us do good to all people, especially to those who belong to the family of believers." },
  { series: "E", topic: "Good Works", reference: "Matthew 5:16", text: "In the same way, let your light shine before others, that they may see your good deeds and glorify your Father in heaven." },
];
