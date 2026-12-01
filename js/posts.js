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
    summary: '[Write a one-sentence summary]',
    sections: [
      {
        heading: 'Which subjects did you take?',
        text: `[Your answer here]`
      },
      {
        heading: 'What projects did you build, and what was your part?',
        text: `[Your answer here]`
      },
      {
        heading: 'What was the hardest challenge, and how did you handle it?',
        text: `[Your answer here]`
      },
      {
        heading: 'What lessons did you learn?',
        text: `[Your answer here]`
      }
    ]
  },
  {
    id: 'ojt-1',
    title: 'OJT Part 1: Getting Started',
    category: 'OJT',
    summary: '[Write a one-sentence summary]',
    sections: [
      {
        heading: 'Where did you train, and how did you get in?',
        text: `[Your answer here]`
      },
      {
        heading: 'What were your first tasks?',
        text: `[Your answer here]`
      },
      {
        heading: 'What surprised you?',
        text: `[Your answer here]`
      }
    ]
  },
  {
    id: 'ojt-2',
    title: 'OJT Part 2: Doing the Work',
    category: 'OJT',
    summary: '[Write a one-sentence summary]',
    sections: [
      {
        heading: 'Which tasks and tools did you work with?',
        text: `[Your answer here]`
      },
      {
        heading: 'Which problem did you solve, and how?',
        text: `[Your answer here]`
      },
      {
        heading: 'Which CS subjects helped you?',
        text: `[Your answer here]`
      }
    ]
  },
  {
    id: 'ojt-3',
    title: 'OJT Part 3: Wrapping Up',
    category: 'OJT',
    summary: '[Write a one-sentence summary]',
    sections: [
      {
        heading: 'What did you finish or turn over?',
        text: `[Your answer here]`
      },
      {
        heading: 'What feedback did you receive?',
        text: `[Your answer here]`
      },
      {
        heading: 'What skills did you gain?',
        text: `[Your answer here]`
      }
    ]
  },
  {
    id: 'reflection',
    title: 'Final Reflection',
    category: 'Reflection',
    summary: '[Write a one-sentence summary]',
    sections: [
      {
        heading: 'How have you changed since 1st year?',
        text: `[Your answer here]`
      },
      {
        heading: 'What would you tell your 1st-year self?',
        text: `[Your answer here]`
      },
      {
        heading: 'What comes next for you?',
        text: `[Your answer here]`
      }
    ]
  }
];
