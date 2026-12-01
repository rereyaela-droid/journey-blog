// All blog content lives here. Replace each summary and every answer with your own writing.
// Posts appear on the site in the order listed.
const POSTS = [
  {
    id: 'first-year',
    title: '1st Year',
    category: '1st Year',
    summary: 'My first ever step into the world of coding.',
    sections: [
      {
        heading: 'Which subjects did you take?',
        text: `My major subjects includes Introduction to Computing, Computer Programming 1, Programming Languages, Computer Programming 2, Computational Science, and Operating Systems.`
      },
      {
        heading: 'What projects did you build, and what was your part?',
        text: `I honestly couldn't remember most of my projects from my first year, but I do remember that I was able to build a simple calculator. I coded the whole thing because it was an individual project.`
      },
      {
        heading: 'What was the hardest challenge, and how did you handle it?',
        text: `The hardest challenge I faced was learning how to code. I had no prior experience with programming, so it was hard to learn it at first. I handled it by practicing a lot and seeking help from my instructors and classmates when I got stuck.`
      },
      {
        heading: 'What lessons did you learn?',
        text: `One of the lessons I learned was that it's okay to ask for help when you need it and that it's important to keep trying even when things get tough.`
      }
    ]
  },
  {
    id: 'second-year',
    title: '2nd Year',
    category: '2nd Year',
    summary: 'The realizations I had to face.',
    sections: [
      {
        heading: 'Which subjects did you take?',
        text: `My second year subjects includes Data Structures and Algorithms, Discrete Structure 1, Information Assurance and Security, Object-Oriented Programming, Algorithms and Complexity, Discrete Structure 2, Fundamentals of Information Systems, Graphics and Visual Computing, information Assurance and Security 2, and System Fundamentals.`
      },
      {
        heading: 'What projects did you build, and what was your part?',
        text: `Like my first year, I couldn't remember most of my projects from my second year, but I do remember that I was able to build a simple VB6 Quiz Application Project. Since it was a duo project, my partner and I handled the coding and designing of the project together.`
      },
      {
        heading: 'What was the hardest challenge, and how did you handle it?',
        text: `My hardest challenge I faced was learning how to implement data structures and algorithms in my coding. Also, I remember using old versions of the coding tools where we need to do the projects. It was hard because I am not that knowledgable yet when it comes to the history of those apps, If i installed the wrong version my whole project would not be accepted, Luckily, i was able to do my projects successfully with the help of mostly my friends.`
      },
      {
        heading: 'What lessons did you learn?',
        text: `The lessons I learned from that year was that i should always check the requirements of the project before doing it, and it's okay to make mistakes sometimes as long as you learn from them.`
      }
    ]
  },
  {
    id: 'third-year',
    title: '3rd Year',
    category: '3rd Year',
    summary: 'I almost gave up, but I kept going.',
    sections: [
      {
        heading: 'Which subjects did you take?',
        text: `Subjects I took in my third year includes Automata Theory and Formal Languages, Information Management, Intelligent Systems, IT Infrastructure and Network Technologies, Systems Integration, Application Development and Emerging Technologies, Human Computer Interactions 1, Networks and Communications, and Parallel and Distributed Computing.`
      },
      {
        heading: 'What projects did you build, and what was your part?',
        text: `Last year, as far as I can remember, We did not do any coding projects at all! Except one, which was a group project where we need to build a simple website. We chose to build a movie recommendation website. I was in charge of the designing part and a little bit of coding.`
      },
      {
        heading: 'What was the hardest challenge, and how did you handle it?',
        text: `Honestly, the hardest challenge that I faced was not the subjects at all, it was me giving up. I had to convince myself a lot that "I'm a third year student now, I've come so far now, there's no way I'll give up now." I handled it by receiving advices from my friends and I'm thankful that I listened to them.`
      },
      {
        heading: 'What lessons did you learn?',
        text: `Lessons I've learned was that giving up is a choice but continuing is a better choice. Always look how far you've come, how much you've learned, and that will motivate you to keep going.`
      }
    ]
  },
  {
    id: 'fourth-year',
    title: '4th Year',
    category: '4th Year',
    summary: 'At last, my journey is almost over.',
    sections: [
      {
        heading: 'Which subjects did you take?',
        text: `My 4th year's first sem major subjects includes Human Computer Interaction 2, Software Engineering, and Thesis Writing. `
      },
      {
        heading: 'What projects did you build, and what was your part?',
        text: `So far the projects I have built are my thesis and this blog website. I am the one who coded this blog website and I am also in charge with a little bit of coding and designing of our thesis project since I already handles our thesis paper.`
      },
      {
        heading: 'What was the hardest challenge, and how did you handle it?',
        text: `My hardest challenge this semester was definitely my thesis. I had to do a lot of research and coding for our thesis project. I handled it by managing my time wisely.`
      },
      {
        heading: 'What lessons did you learn?',
        text: `I learned that time management is very important. I also learned that it's important to take breaks and not to overwork yourself.`
      }
    ]
  },
  {
    id: 'ojt-1',
    title: 'OJT Part 1',
    category: 'OJT',
    summary: 'A new chapter of my journey begins.',
    sections: [
      {
        heading: 'Where did you train, and how did you get in?',
        text: `I trained at Helpline Management Corp. in Silang, Cavite. I got in by passing the face-to-face interview.`
      },
      {
        heading: 'What were your first tasks?',
        text: `Since I'm new to the company, my first tasks were to learn the company's policies and procedures, as well as the tools and software that I will be using.`
      },
      {
        heading: 'What surprised you?',
        text: `The real-world of coding definitely surprised me. I thought that coding is just about writing code, but it's actually more than that. You need to understand the business and the users, and you need to be able to communicate with your team and your clients.`
      }
    ]
  },
  {
    id: 'ojt-2',
    title: 'OJT Part 2',
    category: 'OJT',
    summary: 'The beginning of it all.',
    sections: [
      {
        heading: 'Which tasks and tools did you work with?',
        text: `The company uses Laravel as their main framework for web development. I worked with tasks such as bug fixing, feature implementation, and code review, and web development.`
      },
      {
        heading: 'Which problem did you solve, and how?',
        text: `Most problems that I solved were mainly bug fixing and testing website. I put myself in the shoes of the user and tried to find out what the problem was and how to fix it. By doing this, I got complimented by my supervisor and was also called a great Quality Assurance Tester.`
      },
      {
        heading: 'Which CS subjects helped you?',
        text: `I honestly do not know since the real-world and the school world are different, but I can definitely say that some and a mixture of all of my subjects helped me in my OJT.`
      }
    ]
  },
  {
    id: 'ojt-3',
    title: 'OJT Part 3',
    category: 'OJT',
    summary: 'The end of a chapter.',
    sections: [
      {
        heading: 'What did you finish or turn over?',
        text: `I finished A LOT of projects to be honest. My OJT shaped me into a whole new person. My supervisor mostly made me do websites but aside from that a lot of other computer / coding related tasks were given to me. I was able to finish and turn over all of my tasks and projects successfully.`
      },
      {
        heading: 'What feedback did you receive?',
        text: `I received a good feedback. My supervisor even said that I was compatible as an Quality Assurance Tester and that I was a great addition to the team. She said that I was the calm and brain of our team.`
      },
      {
        heading: 'What skills did you gain?',
        text: `I gained a lot of skills in my OJT. I can say that I experienced a lot of things in my OJT rather than learning things in school. I gained skills in web development, bug fixing, testing, and a lot more. I also gained skills in communication and teamwork.`
      }
    ]
  },
  {
    id: 'reflection',
    title: 'Final Reflection',
    category: 'Reflection',
    summary: 'Almost done, but not yet.',
    sections: [
      {
        heading: 'How have you changed since 1st year?',
        text: `I have changed through my years ofexperiences in school and in my OJT. I have learned a lot of things and I have grown as a person. I have learned how to code, how to work in a team, how to communicate effectively, and how to manage my time. I have also learned how to handle stress and pressure.`
      },
      {
        heading: 'What would you tell your 1st-year self?',
        text: `I would tell her, "I know you don't want this course at first, but you will grow to like it. You will learn a lot of things and you will have a lot of experiences. Just keep going and don't give up."`
      },
      {
        heading: 'What comes next for you?',
        text: `This is still a question for me too. I am still figuring out what I want to do after graduation. I am thinking of looking for a job related to my course, but it is also not bad to consideer other options. I will just take it one step at a time and see where life takes me.`
      }
    ]
  }
];
