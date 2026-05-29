const stories = [
  {
    id: 1,
    title: "Noah's Ark",
    emoji: "🚢",
    color: "#4A90D9",
    category: "Old Testament",
    summary: "God asks Noah to build a giant boat to save animals from a great flood.",
    content: [
      { text: "Long, long ago, God looked at the world and was very sad. People had forgotten how to be kind and good. But there was one man who loved God with all his heart — his name was Noah." },
      { text: "God spoke to Noah and said, \"I am going to send a great flood to wash the earth clean. But you and your family will be safe. I want you to build a very big boat called an ark!\"" },
      { text: "Noah trusted God completely. He and his sons worked hard for many years, cutting wood and building the enormous ark. The neighbors laughed at them — there was no rain in sight!" },
      { text: "When the ark was finished, God told Noah to bring two of every kind of animal — big and small, fast and slow — into the ark. Elephants, lions, butterflies, and even tiny ants all came aboard! 🦁🐘🦋🐜", ref: "Genesis 6–7" },
      { text: "Then the rain began. It rained for forty days and forty nights! Water covered every mountain. But Noah, his family, and all the animals were safe inside the ark." },
      { text: "After many months, the rain stopped and the waters went down. Noah sent out a dove, and it came back with a fresh olive leaf — land was near! 🕊️" },
      { text: "When they finally left the ark, God put a beautiful rainbow in the sky as a promise: He would never flood the whole earth again. Every time we see a rainbow, we can remember God's love and promises! 🌈", ref: "Genesis 9:13" }
    ],
    quiz: [
      {
        question: "Why did God ask Noah to build the ark?",
        options: ["To go on vacation", "To save his family and animals from a flood", "To sail across the sea", "To store food for winter"],
        answer: 1
      },
      {
        question: "How many of each animal did Noah bring onto the ark?",
        options: ["One", "Three", "Two", "Ten"],
        answer: 2
      },
      {
        question: "What did God put in the sky as a promise?",
        options: ["A star", "A rainbow", "A cloud", "A dove"],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    title: "David and Goliath",
    emoji: "🏹",
    color: "#E74C3C",
    category: "Old Testament",
    summary: "A young shepherd boy trusts God and defeats a giant warrior with just a sling and a stone.",
    content: [
      { text: "The Israelite army was camped on one hill, and the enemy Philistine army was on another. Every day, a giant soldier named Goliath came out and shouted, \"Send me your best fighter! If he beats me, we will be your servants!\"" },
      { text: "Goliath was huge — over nine feet tall! He wore heavy bronze armor and carried a massive spear. All the Israelite soldiers were terrified. No one dared to fight him." },
      { text: "One day, a young boy named David came to bring food to his brothers in the army. When he heard Goliath mocking God's people, he was not afraid. David said, \"I will fight this giant!\" 💪" },
      { text: "King Saul was surprised. \"You are just a boy!\" he said. David answered, \"When I watched my father's sheep, God helped me fight lions and bears. God will help me now too!\"", ref: "1 Samuel 17:37" },
      { text: "David chose five smooth stones from a stream and picked up his sling. He walked toward the giant without any armor — just his faith in God." },
      { text: "Goliath laughed when he saw the small boy coming. But David shouted, \"You come against me with a sword, but I come in the name of the LORD!\" He put a stone in his sling, swung it around, and let it fly!" },
      { text: "The stone hit Goliath right in the forehead and the giant fell down. The whole army saw that God can use anyone — even a young boy — to do amazing things! 🌟", ref: "1 Samuel 17:50" }
    ],
    quiz: [
      {
        question: "How tall was Goliath?",
        options: ["Five feet", "Seven feet", "Over nine feet", "Twelve feet"],
        answer: 2
      },
      {
        question: "What did David use to defeat Goliath?",
        options: ["A sword and shield", "A bow and arrow", "A stone and a sling", "His bare hands"],
        answer: 2
      },
      {
        question: "What was David's job before he fought Goliath?",
        options: ["A soldier", "A fisherman", "A shepherd", "A cook"],
        answer: 2
      }
    ]
  },
  {
    id: 3,
    title: "Jonah and the Big Fish",
    emoji: "🐋",
    color: "#1ABC9C",
    category: "Old Testament",
    summary: "Jonah runs from God, gets swallowed by a giant fish, and learns that we can never hide from God's love.",
    content: [
      { text: "God told a man named Jonah, \"Go to the big city of Nineveh and tell the people there to stop doing wrong things.\" But Jonah did not want to go. Instead, he ran the other way and got on a ship!" },
      { text: "While Jonah was on the ship, God sent a huge storm. The waves crashed over the boat and the sailors were very scared. They threw things overboard to make the ship lighter, but the storm kept raging." },
      { text: "Jonah told the sailors, \"I am running away from God. Throw me into the sea and the storm will stop.\" The sailors did not want to, but finally they threw Jonah overboard — and the storm stopped immediately! ⛈️" },
      { text: "God sent a giant fish to swallow Jonah whole! Jonah sat inside the fish for three days and three nights. It was dark and smelly, but Jonah prayed with all his heart.", ref: "Jonah 1:17" },
      { text: "\"Lord, I am sorry I ran away. Thank You for saving my life. I will do what You ask!\" God heard Jonah's prayer, and the fish spit Jonah out onto dry land. 🌊" },
      { text: "This time, Jonah went to Nineveh. He walked through the city telling everyone to turn back to God. And something amazing happened — the people listened! They said sorry to God and changed their ways." },
      { text: "God showed great kindness to Nineveh. This story reminds us that God loves ALL people, and we can never run so far that God's love cannot find us! ❤️", ref: "Jonah 4:11" }
    ],
    quiz: [
      {
        question: "Where did God tell Jonah to go?",
        options: ["Jerusalem", "Egypt", "Nineveh", "Babylon"],
        answer: 2
      },
      {
        question: "How long was Jonah inside the big fish?",
        options: ["One day", "Three days and three nights", "One week", "One month"],
        answer: 1
      },
      {
        question: "What did Jonah do while inside the fish?",
        options: ["Slept", "Sang songs", "Prayed", "Cried"],
        answer: 2
      }
    ]
  },
  {
    id: 4,
    title: "The Creation Story",
    emoji: "🌍",
    color: "#27AE60",
    category: "Old Testament",
    summary: "In six days, God creates the entire universe — light, sky, land, animals, and people — and rests on the seventh day.",
    content: [
      { text: "In the very beginning, there was nothing — no light, no sky, no earth, no animals, no people. Just darkness and emptiness. Then God began to create!" },
      { text: "On Day 1, God said, \"Let there be light!\" And brilliant light filled the darkness. God separated the light from the dark, calling them Day and Night. ☀️🌙" },
      { text: "On Day 2, God made the sky. He separated the waters above from the waters below, creating the beautiful blue sky with clouds floating through it. ☁️" },
      { text: "On Day 3, God gathered the water into seas and let dry land appear. Then He filled the land with plants — tall trees, colorful flowers, soft grass, and juicy fruits! 🌺🌳🍎", ref: "Genesis 1:9-13" },
      { text: "On Day 4, God placed the bright sun to rule the day and the glowing moon and sparkling stars to light up the night sky. 🌟⭐" },
      { text: "On Day 5, God filled the seas with fish of every color and the sky with birds of every kind — penguins, eagles, tiny sparrows, and giant pelicans! 🐟🦅🐧" },
      { text: "On Day 6, God made every land animal — from tiny ants to massive elephants. Then, most special of all, God made the first people — Adam and Eve — and breathed life into them. They were made to be His friends! 👫" },
      { text: "On Day 7, God rested and enjoyed everything He had made. He blessed this day and called it holy. That is why we have a day of rest each week — to remember God's wonderful creation! 🌈", ref: "Genesis 2:2-3" }
    ],
    quiz: [
      {
        question: "What did God create on Day 1?",
        options: ["Animals", "Light", "People", "Stars"],
        answer: 1
      },
      {
        question: "On which day did God make people?",
        options: ["Day 3", "Day 5", "Day 6", "Day 7"],
        answer: 2
      },
      {
        question: "What did God do on Day 7?",
        options: ["Made the sea", "Created animals", "Rested", "Made the stars"],
        answer: 2
      }
    ]
  },
  {
    id: 5,
    title: "Daniel in the Lions' Den",
    emoji: "🦁",
    color: "#F39C12",
    category: "Old Testament",
    summary: "Daniel is thrown into a pit of hungry lions because he prays to God, but God protects him through the night.",
    content: [
      { text: "Daniel was a young man taken far from home to serve in the palace of King Darius. He was so wise and good at his work that the king wanted to put him in charge of the whole kingdom." },
      { text: "This made the other leaders very jealous. They watched Daniel carefully, looking for something to get him in trouble. But Daniel always did the right thing!" },
      { text: "The jealous men came up with a plan. They convinced the king to make a new law: for thirty days, no one could pray to anyone except the king. Anyone who broke this law would be thrown to the lions! 📜" },
      { text: "Daniel heard about the new law — but he went home, opened his windows toward Jerusalem, and prayed to God three times that day, just as he always did. He was not going to stop praying!", ref: "Daniel 6:10" },
      { text: "The men caught Daniel praying and ran to tell the king. The king was very sad — he liked Daniel! But the law could not be changed, so Daniel was thrown into the pit full of hungry lions. 😢" },
      { text: "The king could not sleep that night. Early in the morning he ran to the lions' den and called out, \"Daniel, did your God save you?\" And Daniel answered, \"Yes! God sent His angel to shut the lions' mouths!\"" },
      { text: "Daniel was completely unhurt! The king was so amazed that he declared everyone in his kingdom should respect Daniel's God. Daniel's courage and faith showed that God is always with those who trust Him! 🙏", ref: "Daniel 6:22-23" }
    ],
    quiz: [
      {
        question: "Why were the other leaders jealous of Daniel?",
        options: ["He was richer than them", "The king wanted to give him a high position", "He was taller", "He had more friends"],
        answer: 1
      },
      {
        question: "How many times a day did Daniel pray?",
        options: ["Once", "Twice", "Three times", "Five times"],
        answer: 2
      },
      {
        question: "How did God protect Daniel in the lions' den?",
        options: ["The lions were asleep", "An angel shut the lions' mouths", "Daniel ran away", "The lions liked him"],
        answer: 1
      }
    ]
  },
  {
    id: 6,
    title: "Baby Moses",
    emoji: "🌿",
    color: "#9B59B6",
    category: "Old Testament",
    summary: "A brave mother hides her baby in a basket in the river, and God leads him to safety with a princess.",
    content: [
      { text: "Long ago in Egypt, God's people — the Israelites — were slaves. The king of Egypt, called Pharaoh, was very cruel. He was afraid there were too many Israelite people, so he gave a terrible order." },
      { text: "Pharaoh commanded that every Israelite baby boy must be thrown into the river Nile. It was a heartbreaking time for many families." },
      { text: "One mother had a beautiful baby boy. She loved him so much that she hid him for three months. But babies grow, and soon she could not hide him anymore." },
      { text: "With great love and faith, she made a little basket from reeds and waterproofed it with tar. She placed her baby gently inside and set it among the tall grass at the edge of the Nile river. 🧺", ref: "Exodus 2:3" },
      { text: "The baby's older sister, Miriam, hid nearby and watched to see what would happen. Then Pharaoh's own daughter came down to bathe in the river. She spotted the basket and sent her servant to bring it to her." },
      { text: "When she opened the basket, the baby was crying. Her heart melted with love! She said, \"This must be one of the Hebrew children.\" She decided to keep him as her own son." },
      { text: "Quick-thinking Miriam stepped forward and said, \"Shall I find a Hebrew woman to nurse the baby for you?\" The princess agreed — so the baby's own mother got to care for him! God had protected Moses and had a great plan for his life! ✨", ref: "Exodus 2:9-10" }
    ],
    quiz: [
      {
        question: "Why did Moses' mother put him in a basket?",
        options: ["She was going on a trip", "To protect him from Pharaoh's cruel order", "He liked the water", "To give him to the princess"],
        answer: 1
      },
      {
        question: "Who watched the basket from a hiding place?",
        options: ["Moses' father", "A neighbor", "His sister Miriam", "A soldier"],
        answer: 2
      },
      {
        question: "Who found the baby Moses?",
        options: ["A fisherman", "A priest", "Pharaoh's daughter", "An Israelite woman"],
        answer: 2
      }
    ]
  },
  {
    id: 7,
    title: "Jesus Feeds 5,000",
    emoji: "🍞",
    color: "#E67E22",
    category: "New Testament",
    summary: "Jesus takes five loaves of bread and two fish from a boy and miraculously feeds a crowd of 5,000 people.",
    content: [
      { text: "One day, huge crowds followed Jesus to a quiet hillside near a lake. They had been listening to Him teach and watching Him heal sick people all day long. Jesus cared so much about each person there." },
      { text: "As evening came, the disciples were worried. \"It is getting late and we are far from any town,\" they said. \"We should send the people away to buy food.\"" },
      { text: "But Jesus said, \"You give them something to eat.\" The disciples were shocked! There were 5,000 men, plus women and children. How could they possibly feed so many people?" },
      { text: "Andrew, one of the disciples, found a small boy in the crowd. The boy had brought his own lunch: five small barley loaves of bread and two little fish. He offered them all to Jesus! 🐟🍞", ref: "John 6:9" },
      { text: "Jesus took the loaves and fish. He looked up to heaven and gave thanks to God. Then He broke the bread and gave it to His disciples to hand out to the crowd." },
      { text: "And something wonderful happened — there was enough for everyone! More than enough! Every single person ate until they were completely full." },
      { text: "When everyone had finished eating, the disciples collected the leftovers. They filled twelve baskets full! From one small boy's lunch, Jesus fed thousands of people. With God, nothing is impossible! 🌟", ref: "John 6:13" }
    ],
    quiz: [
      {
        question: "How many people were in the crowd?",
        options: ["500", "1,000", "5,000", "10,000"],
        answer: 2
      },
      {
        question: "What food did the boy have?",
        options: ["Bread and grapes", "5 loaves and 2 fish", "Rice and vegetables", "Fruit and cheese"],
        answer: 1
      },
      {
        question: "How many baskets of leftovers were collected?",
        options: ["Three", "Five", "Seven", "Twelve"],
        answer: 3
      }
    ]
  },
  {
    id: 8,
    title: "The Good Samaritan",
    emoji: "🤝",
    color: "#2ECC71",
    category: "New Testament",
    summary: "Jesus tells a story about a kind stranger who helps a hurt man, teaching us to love our neighbors.",
    content: [
      { text: "One day a man asked Jesus, \"Who is my neighbor?\" Jesus answered with a story — a parable that would change how people thought about love and kindness." },
      { text: "A man was traveling from Jerusalem to Jericho. It was a dangerous, rocky road. Robbers jumped out and attacked him! They beat him up, stole everything he had, and left him lying hurt on the road. 😔" },
      { text: "A priest came walking down the same road. He saw the hurt man — but he crossed to the other side and kept walking. Then a Levite — a church helper — came by. He looked at the man and also walked past without helping." },
      { text: "Then came a Samaritan. People at that time thought Samaritans and Jews were enemies. But when this Samaritan saw the hurt man, his heart was filled with compassion.", ref: "Luke 10:33" },
      { text: "The Samaritan knelt down and carefully cleaned the man's wounds. He put bandages on him and helped him onto his own donkey. He walked alongside to make sure the man was safe." },
      { text: "The Samaritan took the hurt man to an inn and looked after him all night. In the morning, he paid the innkeeper with his own money and said, \"Take care of him. I will pay any extra cost when I come back.\"" },
      { text: "Jesus then asked, \"Which of the three was a real neighbor to the hurt man?\" The answer was clear — the one who showed kindness! Jesus said, \"Go and do the same.\" 💛", ref: "Luke 10:37" }
    ],
    quiz: [
      {
        question: "What happened to the man on the road?",
        options: ["He got lost", "He fell down a hill", "Robbers attacked and hurt him", "He got sick"],
        answer: 2
      },
      {
        question: "Who stopped to help the hurt man?",
        options: ["A priest", "A Levite", "A Samaritan", "A soldier"],
        answer: 2
      },
      {
        question: "What is the main lesson of this story?",
        options: ["Avoid dangerous roads", "Carry money with you", "Show kindness and love to everyone", "Never travel alone"],
        answer: 2
      }
    ]
  },
  {
    id: 9,
    title: "Joseph's Colorful Coat",
    emoji: "🌈",
    color: "#8E44AD",
    category: "Old Testament",
    summary: "Joseph is sold by his jealous brothers, but God turns the bad into good and Joseph saves many lives.",
    content: [
      { text: "Jacob had twelve sons, but Joseph was his favorite. Jacob gave Joseph a beautiful coat of many colors. This made Joseph's brothers very jealous and angry." },
      { text: "Joseph also had dreams from God. He dreamed that one day his brothers would bow down to him. When he told them this, they were furious! They began to hate Joseph." },
      { text: "One day when they were far from home, the brothers saw their chance. They grabbed Joseph, tore off his beautiful coat, and threw him into an empty well. Then they sold him to traveling merchants for twenty pieces of silver. 😢" },
      { text: "The merchants took Joseph all the way to Egypt, where he was sold as a slave. Joseph was far from his family and in a strange land, but God was with him every step of the way.", ref: "Genesis 39:2" },
      { text: "Joseph worked hard and was honest. God gave him the ability to understand dreams. Years later, Pharaoh — the king of Egypt — had a troubling dream that no one could explain." },
      { text: "Joseph was brought out of prison to help. He told Pharaoh that the dream meant there would be seven good years of food followed by seven years of terrible hunger. Pharaoh was so impressed that he made Joseph the second most powerful man in Egypt!" },
      { text: "When famine struck, Joseph's brothers came to Egypt for food — and bowed before Joseph, just as the dream said! Joseph forgave his brothers and said, \"You meant to hurt me, but God used it for good.\" What an amazing God! 🌟", ref: "Genesis 50:20" }
    ],
    quiz: [
      {
        question: "What special gift did Jacob give Joseph?",
        options: ["A golden ring", "A colorful coat", "A white horse", "A silver sword"],
        answer: 1
      },
      {
        question: "What special ability did God give Joseph?",
        options: ["Great strength", "Understanding dreams", "Singing beautifully", "Running fast"],
        answer: 1
      },
      {
        question: "What did Joseph say to his brothers when they met again?",
        options: ["He punished them", "He sent them away", "He forgave them", "He ignored them"],
        answer: 2
      }
    ]
  },
  {
    id: 10,
    title: "The Easter Story",
    emoji: "✝️",
    color: "#E91E63",
    category: "New Testament",
    summary: "Jesus dies on the cross and rises from the dead on Easter Sunday, giving hope and eternal life to all who believe.",
    content: [
      { text: "Jesus, God's own Son, came to earth as a baby and grew up to teach, heal, and show God's love. But religious leaders were angry at Jesus and wanted to get rid of Him." },
      { text: "On what we now call Good Friday, Jesus was arrested, put on trial, and sentenced to be crucified — nailed to a cross. It was the saddest day. His friends watched and cried. Even the sky went dark." },
      { text: "Before He died, Jesus prayed for the people hurting Him: \"Father, forgive them. They don't know what they are doing.\" Even in His greatest pain, Jesus showed love. 💕", ref: "Luke 23:34" },
      { text: "Jesus died on that cross. But this was not the end — it was part of God's plan. Jesus was dying to take the punishment for every wrong thing every person would ever do." },
      { text: "Jesus was taken down from the cross and placed in a tomb — a cave sealed with a huge stone. Soldiers guarded it. His followers were heartbroken, hiding behind locked doors." },
      { text: "Three days later, on Sunday morning, some women went to the tomb to bring spices. But when they arrived, the huge stone was rolled away! The tomb was EMPTY! 😲" },
      { text: "An angel appeared and said, \"Do not be afraid! Jesus is not here — He has risen from the dead!\" Jesus was alive! He appeared to His disciples, ate with them, talked with them. This is why we celebrate Easter with so much joy: Jesus is alive! He gives us hope forever! 🌸", ref: "Matthew 28:6" }
    ],
    quiz: [
      {
        question: "What did Jesus pray for the people who were hurting Him?",
        options: ["That God would punish them", "That God would forgive them", "That He could escape", "Nothing"],
        answer: 1
      },
      {
        question: "What happened three days after Jesus died?",
        options: ["His friends found Him in the garden", "The tomb was still sealed", "Jesus rose from the dead", "The soldiers ran away"],
        answer: 2
      },
      {
        question: "What is the main reason Christians celebrate Easter?",
        options: ["Spring flowers", "Jesus rose from the dead", "To remember Noah", "To eat chocolate eggs"],
        answer: 1
      }
    ]
  },
  {
    id: 11,
    title: "Moses Parts the Red Sea",
    emoji: "🌊",
    color: "#2980B9",
    category: "Old Testament",
    summary: "God performs a mighty miracle as Moses stretches out his staff and the Red Sea splits in two!",
    content: [
      { text: "After many terrible plagues, Pharaoh finally let God's people go free from Egypt. Moses led thousands of men, women, and children through the desert — following a pillar of cloud by day and a pillar of fire by night!" },
      { text: "But Pharaoh changed his mind. He sent his entire army — horses, chariots, and soldiers — chasing after the Israelites to drag them back as slaves." },
      { text: "The Israelites came to the edge of the Red Sea. Water was ahead, the army was behind. They were terrified! \"Did you bring us to the desert to die?\" they cried to Moses." },
      { text: "Moses said calmly, \"Do not be afraid! Stand still and watch what God will do for you today!\" Then God told Moses to raise his staff over the water.", ref: "Exodus 14:13" },
      { text: "Moses stretched out his hand. God sent a mighty east wind that blew all night — and the sea split apart! There was a wall of water on the left and a wall on the right, with dry ground in the middle! 🌊" },
      { text: "All the Israelites walked safely across. When Pharaoh's army tried to follow, Moses stretched out his hand again — and the waters crashed back. The army was swept away." },
      { text: "God's people were safe on the other side. Moses and all the Israelites burst into a joyful song of praise! When things seem impossible, God always makes a way. 🎶", ref: "Exodus 15:1" }
    ],
    quiz: [
      {
        question: "What was blocking the Israelites' escape path?",
        options: ["A mountain", "The Red Sea", "A desert", "A forest"],
        answer: 1
      },
      {
        question: "What did Moses use to part the Red Sea?",
        options: ["A prayer only", "His staff", "A sword", "A boat"],
        answer: 1
      },
      {
        question: "What did the Israelites do after crossing safely?",
        options: ["Built a city", "Went back to Egypt", "Sang praise to God", "Went to sleep"],
        answer: 2
      }
    ]
  },
  {
    id: 12,
    title: "The Birth of Jesus",
    emoji: "⭐",
    color: "#F39C12",
    category: "New Testament",
    summary: "A bright star, singing angels, and humble shepherds all celebrate the most wonderful birth in all of history!",
    content: [
      { text: "God sent an angel named Gabriel to a young woman named Mary. \"Do not be afraid,\" the angel said. \"You are going to have a very special baby — God's own Son. You will call Him Jesus!\"" },
      { text: "Mary was engaged to a kind man named Joseph. They had to travel to the town of Bethlehem because the government was counting all the people." },
      { text: "When they arrived, Bethlehem was packed with travelers. Every inn was completely full. Finally, someone offered them a stable — a warm place where animals slept. That night, baby Jesus was born! 🐄🐑" },
      { text: "Mary wrapped baby Jesus in soft cloths and laid Him gently in a manger — a feeding box for animals. It was not a palace, but it was warm, and it was exactly where God planned.", ref: "Luke 2:7" },
      { text: "Out in the fields, shepherds were watching their flocks. Suddenly an angel blazed with light before them! The shepherds were terrified." },
      { text: "\"Do not be afraid!\" the angel said. \"I bring the best news ever — today in Bethlehem, a Savior has been born!\" Then the whole sky filled with angels singing praise to God! ✨" },
      { text: "The shepherds ran to Bethlehem and found everything just as the angel had said. They knelt and worshipped. This is why we celebrate Christmas — God sent His greatest gift to the whole world! 🎁", ref: "Luke 2:11" }
    ],
    quiz: [
      {
        question: "What did the angel say to name the baby?",
        options: ["Joseph", "David", "Jesus", "Gabriel"],
        answer: 2
      },
      {
        question: "Where was Jesus born?",
        options: ["A palace", "An inn", "A stable in Bethlehem", "In Jerusalem"],
        answer: 2
      },
      {
        question: "Who did the angels first tell about Jesus' birth?",
        options: ["Kings", "Shepherds", "Priests", "Soldiers"],
        answer: 1
      }
    ]
  },
  {
    id: 13,
    title: "Zacchaeus",
    emoji: "🌳",
    color: "#16A085",
    category: "New Testament",
    summary: "A short, dishonest tax collector climbs a tree to see Jesus — and his whole life is changed in one day!",
    content: [
      { text: "In the city of Jericho lived a man named Zacchaeus. He was a chief tax collector who kept extra money for himself. People strongly disliked him." },
      { text: "One day Zacchaeus heard Jesus was passing through. He desperately wanted to see Him! But there was a big problem — he was very short, and the crowd was very thick." },
      { text: "Zacchaeus had an idea. He ran ahead and climbed a tall sycamore tree. From up in the branches, he had a perfect view of the road. 🌳" },
      { text: "When Jesus reached the tree, He stopped, looked up, and said, \"Zacchaeus, come down immediately! I must stay at your house today!\" Jesus knew his name! 😲", ref: "Luke 19:5" },
      { text: "Zacchaeus scrambled down, his heart pounding with joy! The crowd grumbled: \"Jesus is going to the house of that dishonest man!\"" },
      { text: "But something incredible happened inside Zacchaeus when Jesus showed him love. He stood up and said, \"I will give half my money to the poor! And anyone I cheated, I will pay back four times as much!\"" },
      { text: "Jesus said, \"Today, salvation has come to this house!\" Jesus came to find and save lost people. No one is too small or too sinful for His love! ❤️", ref: "Luke 19:9-10" }
    ],
    quiz: [
      {
        question: "Why did Zacchaeus climb a tree?",
        options: ["To hide", "He was playing", "He was too short to see over the crowd", "To pick fruit"],
        answer: 2
      },
      {
        question: "What did Jesus say to Zacchaeus in the tree?",
        options: ["\"Come down, you cheat!\"", "\"I must stay at your house today\"", "\"Why are you up there?\"", "\"Follow Me\""],
        answer: 1
      },
      {
        question: "How did Zacchaeus change after meeting Jesus?",
        options: ["He left the city", "He became a priest", "He gave back money and helped the poor", "Nothing changed"],
        answer: 2
      }
    ]
  },
  {
    id: 14,
    title: "The Lost Sheep",
    emoji: "🐑",
    color: "#7F8C8D",
    category: "New Testament",
    summary: "Jesus tells a story about a shepherd who leaves 99 sheep to search for just one lost lamb — showing how much God loves each of us.",
    content: [
      { text: "Some people complained that Jesus spent time with sinners. So Jesus told them a beautiful story to help them understand God's heart." },
      { text: "\"Imagine a shepherd who has 100 sheep,\" Jesus said. \"He knows each one by name. One day he counts and realizes — one is missing!\"" },
      { text: "Ninety-nine sheep are safe. But one little lamb has wandered off somewhere in the hills. Scared. Lost. Alone." },
      { text: "The shepherd leaves the 99 in a safe place and goes searching — over hills, through valleys, through the dark and cold. He does not give up! 🐑", ref: "Luke 15:4" },
      { text: "Finally he finds the lost lamb! Maybe it is trapped in thorns, shivering and scared. The shepherd gently lifts it up and places it on his shoulders." },
      { text: "He carries it all the way home, full of joy. He calls his neighbors: \"Celebrate with me! I found my lost sheep!\" There is a great party!" },
      { text: "Jesus said: \"There is more joy in heaven over one person who comes back to God than over ninety-nine who never wandered away.\" You matter so much to God! 💛", ref: "Luke 15:7" }
    ],
    quiz: [
      {
        question: "How many sheep did the shepherd have in total?",
        options: ["10", "50", "99", "100"],
        answer: 3
      },
      {
        question: "What did the shepherd do when one sheep was lost?",
        options: ["Stayed home and waited", "Let it go", "Searched until he found it", "Sent other sheep to look"],
        answer: 2
      },
      {
        question: "What does this story teach us about God?",
        options: ["God only loves good people", "God gives up on sinners", "God loves and searches for every single person", "God prefers sheep to people"],
        answer: 2
      }
    ]
  },
  {
    id: 15,
    title: "The Tower of Babel",
    emoji: "🏗️",
    color: "#D35400",
    category: "Old Testament",
    summary: "People try to build a tower all the way to heaven out of pride — but God has very different plans!",
    content: [
      { text: "After Noah's flood, all the people on earth spoke the same language. They traveled together and settled in a great plain called Shinar." },
      { text: "The people were clever and ambitious. They said, \"Let us build a great city with a tower that reaches all the way to the sky! It will make us famous!\"" },
      { text: "They made bricks and mixed tar for mortar. The tower grew higher and higher. But their hearts were full of pride, not love for God. 🧱" },
      { text: "God looked at the tower and said, \"They are one people with one language. With pride in their hearts, this will lead them away from Me.\"", ref: "Genesis 11:6" },
      { text: "God confused their language. Suddenly workers could not understand each other! One asked for bricks — his helper brought water. The building ground to a halt." },
      { text: "Without being able to talk to each other, they could not keep building. The city was named Babel — which means confused." },
      { text: "The people scattered across the whole earth in different language groups. This is why there are so many languages and nations today! True greatness comes from trusting God, not building our own glory. 🌍", ref: "Genesis 11:9" }
    ],
    quiz: [
      {
        question: "What did the people want to build?",
        options: ["A great palace", "A tower reaching to the sky", "A big wall", "A giant ship"],
        answer: 1
      },
      {
        question: "How did God stop the building project?",
        options: ["Sent a flood", "Made the tower fall", "Confused their language", "Sent angels"],
        answer: 2
      },
      {
        question: "What does the name 'Babel' mean?",
        options: ["Sky high", "Confused", "Together", "Famous"],
        answer: 1
      }
    ]
  }
];
