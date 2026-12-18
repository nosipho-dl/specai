/*
 * SpecAI resource list.
 * Each entry links out to the original publisher. SpecAI hosts no copies of their content.
 *
 * Fields:
 *   title, description, url, source  - shown to the user
 *   topic   - one of SPECAI_TOPICS
 *   format  - one of SPECAI_FORMATS
 *   level   - "Beginner" | "Intermediate" | "Advanced" | "All levels"
 *   free    - true if it can be used without paying
 */
window.SPECAI_TOPICS = [
  "Data science",
  "Machine learning & AI",
  "Programming",
  "Web development",
  "Databases & SQL",
  "Cloud & DevOps",
  "Cybersecurity",
  "Maths & statistics",
  "Careers",
  "News & research"
];

window.SPECAI_FORMATS = [
  "Course",
  "Documentation",
  "Book",
  "Practice",
  "Articles",
  "News",
  "Video",
  "Community",
  "Datasets"
];

window.SPECAI_LEVELS = ["Beginner", "Intermediate", "Advanced", "All levels"];

window.SPECAI_RESOURCES = [
  // Data science
  {
    title: "Kaggle Learn",
    description: "Short, hands-on micro-courses in Python, pandas, data visualisation, SQL and machine learning, each run in a browser notebook.",
    url: "https://www.kaggle.com/learn",
    source: "Kaggle",
    topic: "Data science", format: "Course", level: "Beginner", free: true
  },
  {
    title: "Python Data Science Handbook",
    description: "Jake VanderPlas's book on NumPy, pandas, Matplotlib and scikit-learn, published in full online as Jupyter notebooks.",
    url: "https://jakevdp.github.io/PythonDataScienceHandbook/",
    source: "Jake VanderPlas",
    topic: "Data science", format: "Book", level: "Intermediate", free: true
  },
  {
    title: "R for Data Science (2e)",
    description: "How to import, tidy, transform, visualise and model data in R with the tidyverse. The full second edition is online.",
    url: "https://r4ds.hadley.nz/",
    source: "Wickham, Çetinkaya-Rundel & Grolemund",
    topic: "Data science", format: "Book", level: "Beginner", free: true
  },
  {
    title: "pandas: Getting started",
    description: "The official introduction to pandas, with tutorials on reading, selecting, reshaping and combining tabular data.",
    url: "https://pandas.pydata.org/docs/getting_started/index.html",
    source: "pandas",
    topic: "Data science", format: "Documentation", level: "Beginner", free: true
  },
  {
    title: "Our World in Data",
    description: "Open datasets and charts on health, energy, poverty, the environment and more. Useful for practice projects and citing real figures.",
    url: "https://ourworldindata.org/",
    source: "Our World in Data",
    topic: "Data science", format: "Articles", level: "All levels", free: true
  },
  {
    title: "Storytelling with Data blog",
    description: "Practical posts on choosing the right chart, cutting clutter and presenting data so an audience understands it.",
    url: "https://www.storytellingwithdata.com/blog",
    source: "Storytelling with Data",
    topic: "Data science", format: "Articles", level: "All levels", free: true
  },
  {
    title: "Data Engineering Zoomcamp",
    description: "A free, project-based course on pipelines, workflow orchestration, data warehouses, batch and streaming processing.",
    url: "https://github.com/DataTalksClub/data-engineering-zoomcamp",
    source: "DataTalks.Club",
    topic: "Data science", format: "Course", level: "Intermediate", free: true
  },
  {
    title: "Apache Spark quick start",
    description: "The official walkthrough of Spark's interactive shell and how to write a first self-contained Spark application.",
    url: "https://spark.apache.org/docs/latest/quick-start.html",
    source: "Apache Spark",
    topic: "Data science", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "Tableau Public",
    description: "Free platform to build interactive dashboards and browse thousands of published visualisations for inspiration.",
    url: "https://public.tableau.com/",
    source: "Tableau",
    topic: "Data science", format: "Practice", level: "Beginner", free: true
  },

  // Machine learning & AI
  {
    title: "Machine Learning Crash Course",
    description: "Google's fast-paced introduction to ML with videos, visualisations and exercises, covering regression, classification and neural networks.",
    url: "https://developers.google.com/machine-learning/crash-course",
    source: "Google for Developers",
    topic: "Machine learning & AI", format: "Course", level: "Beginner", free: true
  },
  {
    title: "Practical Deep Learning for Coders",
    description: "fast.ai's top-down course that has you training working models from the first lesson, then explains how they work.",
    url: "https://course.fast.ai/",
    source: "fast.ai",
    topic: "Machine learning & AI", format: "Course", level: "Intermediate", free: true
  },
  {
    title: "Hugging Face Learn",
    description: "Free courses on large language models, transformers, diffusion models, agents and reinforcement learning using open-source tools.",
    url: "https://huggingface.co/learn",
    source: "Hugging Face",
    topic: "Machine learning & AI", format: "Course", level: "Intermediate", free: true
  },
  {
    title: "Dive into Deep Learning",
    description: "An interactive textbook with runnable code in PyTorch and other frameworks, from linear networks to attention and transformers.",
    url: "https://d2l.ai/",
    source: "D2L",
    topic: "Machine learning & AI", format: "Book", level: "Advanced", free: true
  },
  {
    title: "scikit-learn user guide",
    description: "Reference and explanations for classical ML in Python: supervised and unsupervised models, model selection and preprocessing.",
    url: "https://scikit-learn.org/stable/user_guide.html",
    source: "scikit-learn",
    topic: "Machine learning & AI", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "PyTorch tutorials",
    description: "Official tutorials from tensors and autograd through to training image, text and audio models.",
    url: "https://docs.pytorch.org/tutorials/",
    source: "PyTorch",
    topic: "Machine learning & AI", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "TensorFlow tutorials",
    description: "Notebook-based guides for building and training models with TensorFlow and Keras, runnable in the browser.",
    url: "https://www.tensorflow.org/tutorials",
    source: "TensorFlow",
    topic: "Machine learning & AI", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "Neural networks series",
    description: "3Blue1Brown's visual explanations of how neural networks, gradient descent, backpropagation and transformers work.",
    url: "https://www.3blue1brown.com/topics/neural-networks",
    source: "3Blue1Brown",
    topic: "Machine learning & AI", format: "Video", level: "Beginner", free: true
  },
  {
    title: "Hugging Face blog",
    description: "Write-ups on new open models, datasets, training techniques and libraries from the Hugging Face team and community.",
    url: "https://huggingface.co/blog",
    source: "Hugging Face",
    topic: "Machine learning & AI", format: "Articles", level: "Intermediate", free: true
  },
  {
    title: "Google Research blog",
    description: "Summaries of research from Google across machine learning, algorithms, health, climate and more.",
    url: "https://research.google/blog/",
    source: "Google Research",
    topic: "Machine learning & AI", format: "Articles", level: "Advanced", free: true
  },
  {
    title: "Distill",
    description: "An archive of clear, interactive articles explaining machine learning research. No longer publishing, but still a strong reference.",
    url: "https://distill.pub/",
    source: "Distill",
    topic: "Machine learning & AI", format: "Articles", level: "Advanced", free: true
  },

  // Programming
  {
    title: "The Python Tutorial",
    description: "The official tour of Python's core features: data structures, modules, errors, classes and the standard library.",
    url: "https://docs.python.org/3/tutorial/",
    source: "Python Software Foundation",
    topic: "Programming", format: "Documentation", level: "Beginner", free: true
  },
  {
    title: "CS50x",
    description: "Harvard's introduction to computer science: C, Python, SQL, algorithms, data structures and web basics, with problem sets.",
    url: "https://cs50.harvard.edu/x/",
    source: "Harvard University",
    topic: "Programming", format: "Course", level: "Beginner", free: true
  },
  {
    title: "The Missing Semester of Your CS Education",
    description: "MIT lectures on the tools courses skip: the shell, editors, Git, debugging, profiling and automation.",
    url: "https://missing.csail.mit.edu/",
    source: "MIT CSAIL",
    topic: "Programming", format: "Course", level: "Beginner", free: true
  },
  {
    title: "Pro Git",
    description: "The complete Pro Git book, covering everything from first commits to branching, remotes and Git internals.",
    url: "https://git-scm.com/book/en/v2",
    source: "git-scm.com",
    topic: "Programming", format: "Book", level: "All levels", free: true
  },
  {
    title: "Real Python",
    description: "In-depth Python tutorials and articles on the language, web frameworks, data science and testing. Some content needs a membership.",
    url: "https://realpython.com/",
    source: "Real Python",
    topic: "Programming", format: "Articles", level: "All levels", free: false
  },
  {
    title: "Exercism",
    description: "Coding exercises in over 70 languages, with automated tests and optional feedback from volunteer mentors.",
    url: "https://exercism.org/",
    source: "Exercism",
    topic: "Programming", format: "Practice", level: "All levels", free: true
  },
  {
    title: "MIT OpenCourseWare",
    description: "Lecture notes, videos and assignments from thousands of MIT courses, including computer science and mathematics.",
    url: "https://ocw.mit.edu/",
    source: "MIT",
    topic: "Programming", format: "Course", level: "All levels", free: true
  },
  {
    title: "Stack Overflow",
    description: "Question-and-answer site where developers ask and answer specific programming problems.",
    url: "https://stackoverflow.com/",
    source: "Stack Overflow",
    topic: "Programming", format: "Community", level: "All levels", free: true
  },
  {
    title: "martinfowler.com",
    description: "Long-form articles on software design, refactoring, architecture and agile delivery.",
    url: "https://martinfowler.com/",
    source: "Martin Fowler",
    topic: "Programming", format: "Articles", level: "Advanced", free: true
  },

  // Web development
  {
    title: "MDN: Learn web development",
    description: "Mozilla's structured curriculum for HTML, CSS and JavaScript, with the most widely used web reference behind it.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
    source: "MDN Web Docs",
    topic: "Web development", format: "Documentation", level: "Beginner", free: true
  },
  {
    title: "web.dev Learn",
    description: "Courses from Chrome's developer team on HTML, CSS, accessibility, performance, forms and responsive images.",
    url: "https://web.dev/learn",
    source: "web.dev",
    topic: "Web development", format: "Course", level: "Intermediate", free: true
  },
  {
    title: "freeCodeCamp",
    description: "A free, self-paced curriculum with certifications in responsive design, JavaScript, data analysis and more.",
    url: "https://www.freecodecamp.org/learn",
    source: "freeCodeCamp",
    topic: "Web development", format: "Course", level: "Beginner", free: true
  },
  {
    title: "The Odin Project",
    description: "An open-source, project-heavy full-stack curriculum covering JavaScript, Node.js and Ruby on Rails.",
    url: "https://www.theodinproject.com/",
    source: "The Odin Project",
    topic: "Web development", format: "Course", level: "Beginner", free: true
  },
  {
    title: "CSS-Tricks",
    description: "Articles and reference guides on CSS, including well-known guides to Flexbox and Grid.",
    url: "https://css-tricks.com/",
    source: "CSS-Tricks",
    topic: "Web development", format: "Articles", level: "All levels", free: true
  },
  {
    title: "Smashing Magazine",
    description: "Articles for web designers and developers on CSS, JavaScript, UX, accessibility and design systems.",
    url: "https://www.smashingmagazine.com/",
    source: "Smashing Magazine",
    topic: "Web development", format: "Articles", level: "Intermediate", free: true
  },

  // Databases & SQL
  {
    title: "SQLBolt",
    description: "Interactive lessons that teach SQL step by step, with an exercise to run in the browser after each one.",
    url: "https://sqlbolt.com/",
    source: "SQLBolt",
    topic: "Databases & SQL", format: "Practice", level: "Beginner", free: true
  },
  {
    title: "PostgreSQL tutorial",
    description: "The official introduction to PostgreSQL: creating tables, querying, joins, aggregates, views and transactions.",
    url: "https://www.postgresql.org/docs/current/tutorial.html",
    source: "PostgreSQL",
    topic: "Databases & SQL", format: "Documentation", level: "Beginner", free: true
  },
  {
    title: "Kaggle: Intro to SQL",
    description: "A short course on querying large public datasets with SQL in Google BigQuery.",
    url: "https://www.kaggle.com/learn/intro-to-sql",
    source: "Kaggle",
    topic: "Databases & SQL", format: "Course", level: "Beginner", free: true
  },

  // Cloud & DevOps
  {
    title: "Microsoft Learn training",
    description: "Free learning paths for Azure, data, AI and developer tools, many aligned to Microsoft certifications.",
    url: "https://learn.microsoft.com/en-us/training/",
    source: "Microsoft",
    topic: "Cloud & DevOps", format: "Course", level: "All levels", free: true
  },
  {
    title: "AWS documentation",
    description: "Guides, tutorials and API references for every Amazon Web Services product.",
    url: "https://docs.aws.amazon.com/",
    source: "Amazon Web Services",
    topic: "Cloud & DevOps", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "Google Skills",
    description: "Google's training platform (formerly Cloud Skills Boost) with hands-on labs and courses in Google Cloud, data and AI.",
    url: "https://www.skills.google/",
    source: "Google Cloud",
    topic: "Cloud & DevOps", format: "Course", level: "Intermediate", free: false
  },
  {
    title: "Docker: Get started",
    description: "Official guide to containers, images, Dockerfiles and running multi-container apps with Compose.",
    url: "https://docs.docker.com/learn/",
    source: "Docker",
    topic: "Cloud & DevOps", format: "Documentation", level: "Beginner", free: true
  },
  {
    title: "Kubernetes tutorials",
    description: "Official walkthroughs for deploying, scaling, updating and exposing applications on a Kubernetes cluster.",
    url: "https://kubernetes.io/docs/tutorials/",
    source: "Kubernetes",
    topic: "Cloud & DevOps", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "GitHub Docs: Get started",
    description: "How to use GitHub for repositories, pull requests, issues and Actions-based automation.",
    url: "https://docs.github.com/en/get-started",
    source: "GitHub",
    topic: "Cloud & DevOps", format: "Documentation", level: "Beginner", free: true
  },

  // Cybersecurity
  {
    title: "OWASP Top 10",
    description: "The standard awareness document on the most critical security risks to web applications.",
    url: "https://owasp.org/projects/top-ten",
    source: "OWASP",
    topic: "Cybersecurity", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "Web Security Academy",
    description: "Free lessons and hands-on labs on SQL injection, XSS, authentication flaws and other web vulnerabilities.",
    url: "https://portswigger.net/web-security",
    source: "PortSwigger",
    topic: "Cybersecurity", format: "Practice", level: "Intermediate", free: true
  },
  {
    title: "TryHackMe",
    description: "Guided, browser-based hacking rooms and learning paths for offensive and defensive security. Free tier with paid extras.",
    url: "https://tryhackme.com/",
    source: "TryHackMe",
    topic: "Cybersecurity", format: "Practice", level: "Beginner", free: false
  },

  // Maths & statistics
  {
    title: "Khan Academy: Statistics and probability",
    description: "Lessons and practice on distributions, sampling, hypothesis testing, regression and probability.",
    url: "https://www.khanacademy.org/math/statistics-probability",
    source: "Khan Academy",
    topic: "Maths & statistics", format: "Course", level: "Beginner", free: true
  },
  {
    title: "StatQuest",
    description: "Josh Starmer's short, clearly explained videos on statistics and machine learning concepts.",
    url: "https://statquest.org/",
    source: "StatQuest",
    topic: "Maths & statistics", format: "Video", level: "Beginner", free: true
  },
  {
    title: "Essence of linear algebra",
    description: "3Blue1Brown's visual series on vectors, matrices, determinants and eigenvectors, the maths behind most ML.",
    url: "https://www.3blue1brown.com/topics/linear-algebra",
    source: "3Blue1Brown",
    topic: "Maths & statistics", format: "Video", level: "Beginner", free: true
  },

  // Careers
  {
    title: "roadmap.sh",
    description: "Community-built learning roadmaps for roles such as data analyst, AI engineer, backend and DevOps.",
    url: "https://roadmap.sh/",
    source: "roadmap.sh",
    topic: "Careers", format: "Articles", level: "All levels", free: true
  },
  {
    title: "Tech Interview Handbook",
    description: "Free guide to preparing for technical interviews: algorithms study plan, behavioural questions, resumes and negotiation.",
    url: "https://www.techinterviewhandbook.org/",
    source: "Tech Interview Handbook",
    topic: "Careers", format: "Articles", level: "Intermediate", free: true
  },
  {
    title: "LeetCode",
    description: "Coding problems for interview practice on data structures, algorithms and SQL. Free tier with paid extras.",
    url: "https://leetcode.com/",
    source: "LeetCode",
    topic: "Careers", format: "Practice", level: "Intermediate", free: false
  },
  {
    title: "Stack Overflow Developer Survey",
    description: "Yearly survey of developers on languages, tools, salaries and AI use. Useful for seeing which skills are in demand.",
    url: "https://survey.stackoverflow.co/",
    source: "Stack Overflow",
    topic: "Careers", format: "Articles", level: "All levels", free: true
  },

  // News & research
  {
    title: "arXiv: Machine Learning (cs.LG)",
    description: "The latest machine learning preprints as they're posted, before or alongside peer review.",
    url: "https://arxiv.org/list/cs.LG/recent",
    source: "arXiv",
    topic: "News & research", format: "Articles", level: "Advanced", free: true
  },
  {
    title: "MIT Technology Review",
    description: "Reporting and analysis on AI, computing, climate tech and biotech. Some articles need a subscription.",
    url: "https://www.technologyreview.com/",
    source: "MIT Technology Review",
    topic: "News & research", format: "News", level: "All levels", free: false
  },
  {
    title: "IEEE Spectrum",
    description: "Engineering and technology news and features from the world's largest technical professional organisation.",
    url: "https://spectrum.ieee.org/",
    source: "IEEE",
    topic: "News & research", format: "News", level: "All levels", free: true
  },
  {
    title: "Ars Technica",
    description: "Technical news and in-depth explainers on software, hardware, security, science and policy.",
    url: "https://arstechnica.com/",
    source: "Ars Technica",
    topic: "News & research", format: "News", level: "All levels", free: true
  },
  {
    title: "The Verge: Tech",
    description: "Daily coverage of consumer technology, big tech companies and AI products.",
    url: "https://www.theverge.com/tech",
    source: "The Verge",
    topic: "News & research", format: "News", level: "All levels", free: true
  },
  {
    title: "WIRED",
    description: "Features and news on technology, science, business and culture. Some articles need a subscription.",
    url: "https://www.wired.com/",
    source: "WIRED",
    topic: "News & research", format: "News", level: "All levels", free: false
  },
  {
    title: "Hacker News",
    description: "Community-ranked links and discussion on programming, startups and technology.",
    url: "https://news.ycombinator.com/",
    source: "Y Combinator",
    topic: "News & research", format: "Community", level: "All levels", free: true
  },

  {
    title: "Seeing Theory",
    description: "Interactive visual introduction to probability and statistics, from chance events to regression analysis.",
    url: "https://seeing-theory.brown.edu/",
    source: "Brown University",
    topic: "Maths & statistics", format: "Course", level: "Beginner", free: true
  },
  {
    title: "OpenIntro Statistics",
    description: "A free, open-source introductory statistics textbook with videos, slides and lab exercises.",
    url: "https://www.openintro.org/book/os/",
    source: "OpenIntro",
    topic: "Maths & statistics", format: "Book", level: "Beginner", free: true
  },
  {
    title: "An Introduction to Statistical Learning",
    description: "The widely used textbook on regression, classification, resampling, trees and more, with free PDFs in R and Python editions.",
    url: "https://www.statlearning.com/",
    source: "James, Witten, Hastie, Tibshirani & Taylor",
    topic: "Maths & statistics", format: "Book", level: "Intermediate", free: true
  },
  {
    title: "Mathematics for Machine Learning",
    description: "A free textbook on the linear algebra, calculus, probability and optimisation behind machine learning.",
    url: "https://mml-book.github.io/",
    source: "Deisenroth, Faisal & Ong",
    topic: "Maths & statistics", format: "Book", level: "Intermediate", free: true
  },
  {
    title: "MIT 18.06 Linear Algebra",
    description: "Gilbert Strang's linear algebra course, with full lecture videos, problem sets and exams.",
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    source: "MIT OpenCourseWare",
    topic: "Maths & statistics", format: "Course", level: "Intermediate", free: true
  },
  {
    title: "Fundamentals of Data Visualization",
    description: "Claus Wilke's free online book on making figures that are clear, accurate and good-looking.",
    url: "https://clauswilke.com/dataviz/",
    source: "Claus O. Wilke",
    topic: "Data science", format: "Book", level: "Beginner", free: true
  },
  {
    title: "NumPy: the absolute basics for beginners",
    description: "The official starting guide to NumPy arrays: creating, indexing, reshaping and doing maths on them.",
    url: "https://numpy.org/doc/stable/user/absolute_beginners.html",
    source: "NumPy",
    topic: "Data science", format: "Documentation", level: "Beginner", free: true
  },
  {
    title: "Matplotlib tutorials",
    description: "Official tutorials on plotting in Python, from quick starts to customising every part of a figure.",
    url: "https://matplotlib.org/stable/tutorials/index.html",
    source: "Matplotlib",
    topic: "Data science", format: "Documentation", level: "Beginner", free: true
  },
  {
    title: "Polars user guide",
    description: "Guide to Polars, a fast DataFrame library for Python and Rust, covering expressions, lazy queries and transformations.",
    url: "https://docs.pola.rs/",
    source: "Polars",
    topic: "Data science", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "Project Jupyter documentation",
    description: "How to install and use Jupyter notebooks and JupyterLab for interactive computing.",
    url: "https://docs.jupyter.org/",
    source: "Project Jupyter",
    topic: "Data science", format: "Documentation", level: "Beginner", free: true
  },
  {
    title: "dbt documentation",
    description: "Guides to dbt, a tool for transforming data in a warehouse using SQL with testing and version control.",
    url: "https://docs.getdbt.com/",
    source: "dbt Labs",
    topic: "Data science", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "Apache Airflow documentation",
    description: "Official docs for Airflow, the platform for writing, scheduling and monitoring data pipelines in Python.",
    url: "https://airflow.apache.org/docs/",
    source: "Apache Airflow",
    topic: "Data science", format: "Documentation", level: "Advanced", free: true
  },
  {
    title: "Data.gov",
    description: "The US government's open data portal, with hundreds of thousands of datasets for practice projects.",
    url: "https://data.gov/",
    source: "US General Services Administration",
    topic: "Data science", format: "Datasets", level: "All levels", free: true
  },
  {
    title: "UCI Machine Learning Repository",
    description: "A long-standing collection of datasets used to teach, test and compare machine learning methods.",
    url: "https://archive.ics.uci.edu/",
    source: "UC Irvine",
    topic: "Data science", format: "Datasets", level: "All levels", free: true
  },
  {
    title: "Kaggle competitions",
    description: "Machine learning competitions with real datasets, public notebooks and leaderboards to learn from.",
    url: "https://www.kaggle.com/competitions",
    source: "Kaggle",
    topic: "Data science", format: "Practice", level: "Intermediate", free: true
  },
  {
    title: "Neural Networks: Zero to Hero",
    description: "Andrej Karpathy's video course that builds neural networks from scratch in Python, up to a small GPT.",
    url: "https://karpathy.ai/zero-to-hero.html",
    source: "Andrej Karpathy",
    topic: "Machine learning & AI", format: "Video", level: "Intermediate", free: true
  },
  {
    title: "Stanford CS229: Machine Learning",
    description: "Course site for Stanford's machine learning course, with lecture notes covering the core theory.",
    url: "https://cs229.stanford.edu/",
    source: "Stanford University",
    topic: "Machine learning & AI", format: "Course", level: "Advanced", free: true
  },
  {
    title: "Stanford CS231n: Deep Learning for Computer Vision",
    description: "Course notes on convolutional neural networks and training models for image recognition.",
    url: "https://cs231n.github.io/",
    source: "Stanford University",
    topic: "Machine learning & AI", format: "Course", level: "Advanced", free: true
  },
  {
    title: "Stanford CS224N: NLP with Deep Learning",
    description: "Course site for Stanford's natural language processing course, with slides, notes and assignments.",
    url: "https://web.stanford.edu/class/cs224n/",
    source: "Stanford University",
    topic: "Machine learning & AI", format: "Course", level: "Advanced", free: true
  },
  {
    title: "Deep Learning",
    description: "The textbook by Goodfellow, Bengio and Courville on the foundations of deep learning, readable free online.",
    url: "https://www.deeplearningbook.org/",
    source: "Goodfellow, Bengio & Courville",
    topic: "Machine learning & AI", format: "Book", level: "Advanced", free: true
  },
  {
    title: "Interpretable Machine Learning",
    description: "Christoph Molnar's free book on methods for explaining what machine learning models do and why.",
    url: "https://christophm.github.io/interpretable-ml-book/",
    source: "Christoph Molnar",
    topic: "Machine learning & AI", format: "Book", level: "Intermediate", free: true
  },
  {
    title: "Elements of AI",
    description: "A free, non-technical introduction to what AI is, what it can and can't do, and how it's built.",
    url: "https://www.elementsofai.com/",
    source: "University of Helsinki & MinnaLearn",
    topic: "Machine learning & AI", format: "Course", level: "Beginner", free: true
  },
  {
    title: "Made With ML",
    description: "A course on taking machine learning to production: design, development, deployment and iteration.",
    url: "https://madewithml.com/",
    source: "Made With ML",
    topic: "Machine learning & AI", format: "Course", level: "Intermediate", free: true
  },
  {
    title: "OpenAI Cookbook",
    description: "Example code and guides for common tasks with the OpenAI API, such as embeddings, function calling and evaluation.",
    url: "https://developers.openai.com/cookbook",
    source: "OpenAI",
    topic: "Machine learning & AI", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "Google DeepMind blog",
    description: "Research news and explainers from Google DeepMind on AI models, science and safety.",
    url: "https://deepmind.google/blog/",
    source: "Google DeepMind",
    topic: "Machine learning & AI", format: "Articles", level: "Intermediate", free: true
  },
  {
    title: "Automate the Boring Stuff with Python",
    description: "Al Sweigart's practical Python book on automating everyday tasks with files, spreadsheets, web pages and more. Free to read online.",
    url: "https://automatetheboringstuff.com/",
    source: "Al Sweigart",
    topic: "Programming", format: "Book", level: "Beginner", free: true
  },
  {
    title: "The Rust Programming Language",
    description: "The official book for learning Rust, from ownership and borrowing to concurrency.",
    url: "https://doc.rust-lang.org/book/",
    source: "The Rust Project",
    topic: "Programming", format: "Book", level: "Intermediate", free: true
  },
  {
    title: "A Tour of Go",
    description: "An interactive introduction to the Go language that runs in the browser.",
    url: "https://go.dev/tour/",
    source: "The Go Project",
    topic: "Programming", format: "Course", level: "Beginner", free: true
  },
  {
    title: "The Modern JavaScript Tutorial",
    description: "A detailed, free JavaScript tutorial from the basics to advanced topics and browser APIs.",
    url: "https://javascript.info/",
    source: "javascript.info",
    topic: "Programming", format: "Documentation", level: "All levels", free: true
  },
  {
    title: "Eloquent JavaScript",
    description: "Marijn Haverbeke's book on JavaScript and programming, free to read online with interactive examples.",
    url: "https://eloquentjavascript.net/",
    source: "Marijn Haverbeke",
    topic: "Programming", format: "Book", level: "Beginner", free: true
  },
  {
    title: "TypeScript handbook",
    description: "The official guide to TypeScript's type system and everyday language features.",
    url: "https://www.typescriptlang.org/docs/handbook/intro.html",
    source: "Microsoft",
    topic: "Programming", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "VisuAlgo",
    description: "Animated visualisations of data structures and algorithms, from sorting to graph search.",
    url: "https://visualgo.net/",
    source: "National University of Singapore",
    topic: "Programming", format: "Practice", level: "Beginner", free: true
  },
  {
    title: "Teach Yourself Computer Science",
    description: "A recommended list of books and lectures for each core area of computer science, for self-taught engineers.",
    url: "https://teachyourselfcs.com/",
    source: "teachyourselfcs.com",
    topic: "Programming", format: "Articles", level: "Intermediate", free: true
  },
  {
    title: "OSSU Computer Science",
    description: "An open-source path through a complete computer science education using free online courses.",
    url: "https://github.com/ossu/computer-science",
    source: "Open Source Society University",
    topic: "Programming", format: "Course", level: "All levels", free: true
  },
  {
    title: "Refactoring.Guru: Design patterns",
    description: "Illustrated explanations of classic software design patterns, with code examples in many languages.",
    url: "https://refactoring.guru/design-patterns",
    source: "Refactoring.Guru",
    topic: "Programming", format: "Articles", level: "Intermediate", free: true
  },
  {
    title: "Codewars",
    description: "Coding challenges ranked by difficulty in many languages, with other people's solutions to compare.",
    url: "https://www.codewars.com/",
    source: "Codewars",
    topic: "Programming", format: "Practice", level: "All levels", free: true
  },
  {
    title: "Advent of Code",
    description: "A yearly set of December programming puzzles you can solve in any language. Past years stay available.",
    url: "https://adventofcode.com/",
    source: "Eric Wastl",
    topic: "Programming", format: "Practice", level: "All levels", free: true
  },
  {
    title: "DEV Community",
    description: "Articles and discussion written by developers on every language, tool and career stage.",
    url: "https://dev.to/",
    source: "DEV Community",
    topic: "Programming", format: "Community", level: "All levels", free: true
  },
  {
    title: "React: Learn",
    description: "The official guide to React, covering components, state, effects and thinking in React.",
    url: "https://react.dev/learn",
    source: "React",
    topic: "Web development", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "Node.js: Learn",
    description: "Official introduction to Node.js, from running JavaScript on the server to working with files and HTTP.",
    url: "https://nodejs.org/learn",
    source: "Node.js",
    topic: "Web development", format: "Documentation", level: "Beginner", free: true
  },
  {
    title: "Django tutorial",
    description: "The official step-by-step tutorial that builds a small polling app with Django.",
    url: "https://docs.djangoproject.com/en/stable/intro/tutorial01/",
    source: "Django",
    topic: "Web development", format: "Documentation", level: "Beginner", free: true
  },
  {
    title: "The A11Y Project",
    description: "Practical, community-written guidance and checklists for making websites accessible.",
    url: "https://www.a11yproject.com/",
    source: "The A11Y Project",
    topic: "Web development", format: "Articles", level: "All levels", free: true
  },
  {
    title: "Can I use",
    description: "Browser support tables for HTML, CSS and JavaScript features.",
    url: "https://caniuse.com/",
    source: "Can I use",
    topic: "Web development", format: "Documentation", level: "All levels", free: true
  },
  {
    title: "SQLZoo",
    description: "Interactive SQL tutorials and exercises, from simple SELECT queries to joins and window functions.",
    url: "https://sqlzoo.net/",
    source: "SQLZoo",
    topic: "Databases & SQL", format: "Practice", level: "Beginner", free: true
  },
  {
    title: "Select Star SQL",
    description: "An interactive book that teaches SQL by asking questions of a real dataset.",
    url: "https://selectstarsql.com/",
    source: "Zi Chong Kao",
    topic: "Databases & SQL", format: "Book", level: "Beginner", free: true
  },
  {
    title: "Use The Index, Luke",
    description: "Markus Winand's guide to SQL indexing and query performance for developers.",
    url: "https://use-the-index-luke.com/",
    source: "Markus Winand",
    topic: "Databases & SQL", format: "Book", level: "Advanced", free: true
  },
  {
    title: "MongoDB University",
    description: "Free courses on MongoDB, document data modelling and building apps with it.",
    url: "https://learn.mongodb.com/",
    source: "MongoDB",
    topic: "Databases & SQL", format: "Course", level: "Beginner", free: true
  },
  {
    title: "CMU 15-445: Database Systems",
    description: "Carnegie Mellon's course on how database systems are built, with lecture videos, slides and projects.",
    url: "https://15445.courses.cs.cmu.edu/",
    source: "Carnegie Mellon University",
    topic: "Databases & SQL", format: "Course", level: "Advanced", free: true
  },
  {
    title: "Linux Journey",
    description: "Bite-sized lessons on using Linux: the command line, files, processes, networking and more.",
    url: "https://labex.io/linuxjourney",
    source: "LabEx",
    topic: "Cloud & DevOps", format: "Course", level: "Beginner", free: true
  },
  {
    title: "Learn Git Branching",
    description: "An interactive, visual way to learn Git branching, merging and rebasing in the browser.",
    url: "https://learngitbranching.js.org/",
    source: "Learn Git Branching",
    topic: "Cloud & DevOps", format: "Practice", level: "Beginner", free: true
  },
  {
    title: "Terraform tutorials",
    description: "Official tutorials on defining and managing cloud infrastructure as code with Terraform.",
    url: "https://developer.hashicorp.com/terraform/tutorials",
    source: "HashiCorp",
    topic: "Cloud & DevOps", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "Google SRE books",
    description: "Google's books on site reliability engineering, free to read online, on running large production systems.",
    url: "https://sre.google/books/",
    source: "Google",
    topic: "Cloud & DevOps", format: "Book", level: "Advanced", free: true
  },
  {
    title: "OverTheWire: Bandit",
    description: "A beginner wargame that teaches Linux command-line and security basics through progressive levels.",
    url: "https://overthewire.org/wargames/bandit/",
    source: "OverTheWire",
    topic: "Cybersecurity", format: "Practice", level: "Beginner", free: true
  },
  {
    title: "picoCTF",
    description: "A free capture-the-flag platform from Carnegie Mellon with practice challenges in cryptography, web, forensics and more.",
    url: "https://picoctf.org/",
    source: "Carnegie Mellon University",
    topic: "Cybersecurity", format: "Practice", level: "Beginner", free: true
  },
  {
    title: "Hack The Box Academy",
    description: "Structured cybersecurity modules with hands-on labs, from fundamentals to penetration testing. Some modules are free.",
    url: "https://academy.hackthebox.com/",
    source: "Hack The Box",
    topic: "Cybersecurity", format: "Course", level: "Intermediate", free: false
  },
  {
    title: "MITRE ATT&CK",
    description: "A knowledge base of real-world attacker tactics and techniques, used widely in defensive security.",
    url: "https://attack.mitre.org/",
    source: "MITRE",
    topic: "Cybersecurity", format: "Documentation", level: "Advanced", free: true
  },
  {
    title: "NIST Cybersecurity Framework",
    description: "Guidance from the US National Institute of Standards and Technology for managing cybersecurity risk.",
    url: "https://www.nist.gov/cyberframework",
    source: "NIST",
    topic: "Cybersecurity", format: "Documentation", level: "Intermediate", free: true
  },
  {
    title: "Krebs on Security",
    description: "Investigative reporting on cybercrime, data breaches and security by journalist Brian Krebs.",
    url: "https://krebsonsecurity.com/",
    source: "Brian Krebs",
    topic: "Cybersecurity", format: "News", level: "All levels", free: true
  },
  {
    title: "GitHub Student Developer Pack",
    description: "Free access to developer tools and services for verified students.",
    url: "https://education.github.com/pack",
    source: "GitHub",
    topic: "Careers", format: "Practice", level: "All levels", free: true
  },
  {
    title: "NeetCode",
    description: "Curated lists of coding interview problems with video explanations. Free roadmap with paid extras.",
    url: "https://neetcode.io/",
    source: "NeetCode",
    topic: "Careers", format: "Practice", level: "Intermediate", free: false
  },
  {
    title: "Levels.fyi",
    description: "Salary and level comparisons across tech companies, reported by employees.",
    url: "https://www.levels.fyi/",
    source: "Levels.fyi",
    topic: "Careers", format: "Articles", level: "All levels", free: true
  },
  {
    title: "The Batch",
    description: "DeepLearning.AI's weekly newsletter on AI news and what it means.",
    url: "https://www.deeplearning.ai/the-batch/",
    source: "DeepLearning.AI",
    topic: "News & research", format: "News", level: "All levels", free: true
  },
  {
    title: "Import AI",
    description: "Jack Clark's weekly newsletter summarising notable AI research and policy.",
    url: "https://importai.substack.com/",
    source: "Jack Clark",
    topic: "News & research", format: "News", level: "Intermediate", free: true
  },
  {
    title: "Quanta Magazine: Computer science",
    description: "Clear, in-depth journalism on research in computer science and the maths behind it.",
    url: "https://www.quantamagazine.org/computer-science/",
    source: "Quanta Magazine",
    topic: "News & research", format: "News", level: "All levels", free: true
  },
  {
    title: "TechCrunch",
    description: "News on startups, funding, big tech and new products.",
    url: "https://techcrunch.com/",
    source: "TechCrunch",
    topic: "News & research", format: "News", level: "All levels", free: true
  },
  {
    title: "Hugging Face Papers",
    description: "A daily, community-voted list of new AI research papers with discussion.",
    url: "https://huggingface.co/papers",
    source: "Hugging Face",
    topic: "News & research", format: "Articles", level: "Advanced", free: true
  },
  {
    title: "Semantic Scholar",
    description: "A free, AI-powered search engine for scientific papers from the Allen Institute for AI.",
    url: "https://www.semanticscholar.org/",
    source: "Allen Institute for AI",
    topic: "News & research", format: "Articles", level: "All levels", free: true
  },
  {
    title: "Google Scholar",
    description: "Search engine for academic papers, theses and citations across all disciplines.",
    url: "https://scholar.google.com/",
    source: "Google",
    topic: "News & research", format: "Articles", level: "All levels", free: true
  },
  {
    title: "Lobsters",
    description: "A community-ranked link site focused on computing, with invite-only membership and open reading.",
    url: "https://lobste.rs/",
    source: "Lobsters",
    topic: "News & research", format: "Community", level: "All levels", free: true
  }
];
