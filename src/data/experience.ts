export type Role = {
  title: string;
  dates?: string;
  points: string[];
};

export type Job = {
  company: string;
  url?: string;
  dates: string;
  location: string;
  note?: string;
  roles: Role[];
  tags: string[];
  clients?: { name: string; what: string }[];
};

export const jobs: Job[] = [
  {
    company: 'Smartapp.com',
    url: 'https://smartapp.com',
    dates: 'Apr 2021 — Present',
    location: 'Ahmedabad · Remote-first team',
    note: 'On the platform since Apr 2020 as a SoluLab engineer; hired directly by Smartapp in Apr 2021.',
    roles: [
      {
        title: 'Senior Software Engineer',
        points: [
          'Primary engineer on LiveLink, the platform’s built-in video meeting product. Grew it from a scheduling tool into a full meeting platform with live transcription, multi-language captions, and meeting summaries and action items.',
          'Built AI-generated summaries and follow-ups with Vertex AI, stored in a real-time ShareDB document so every participant sees edits instantly.',
          'Integrated LiveKit alongside OpenTok; LiveLink now runs on either video provider, switched by configuration.',
          'Designed and built Python MCP servers on Google Cloud Run that give the platform’s AI assistant 35+ tools for meetings, scheduling, agendas, follow-ups and maps, with multi-tenant data scoping.',
          'Built a BigQuery meeting-data warehouse with two-source MERGE replication and semantic search over transcripts using Vertex AI embeddings.',
          'Took on .NET (C#) back-end work when the team had no dedicated back-end developer, and shipped fixes across web, Android and iOS clients.',
        ],
      },
    ],
    tags: ['Ext JS', 'React', 'Node.js', 'Python', 'C# / .NET', 'LiveKit', 'BigQuery', 'Vertex AI', 'Cloud Run'],
  },
  {
    company: 'SoluLab Inc',
    url: 'https://www.solulab.com',
    dates: 'Dec 2015 — Apr 2021',
    location: 'Ahmedabad',
    note: 'Promoted twice as the company grew from about 10 to 60+ people.',
    roles: [
      {
        title: 'Principal Software Engineer',
        dates: 'Apr 2018 — Apr 2021',
        points: [
          'Technical owner across client projects, working with teams of 30+ engineers and unblocking any project, including in technologies new to the team.',
          'Introduced AWS and moved the company off its previous host. Owned EC2, S3, RDS, Lambda, CloudFront, Route 53 and IAM, with CI/CD, auto-scaling, backups and monitoring.',
          'First SoluLab engineer sent onsite: three months with a client in Los Angeles (2018) on requirements, planning and technical direction.',
        ],
      },
      {
        title: 'Tech / Team Lead',
        dates: 'Apr 2017 — Mar 2018',
        points: [
          'Led 10–15 developers across concurrent MEAN, Angular, Ionic, React and PHP projects, owning technical decisions, code quality and delivery.',
        ],
      },
      {
        title: 'Senior Software Developer',
        dates: 'Dec 2015 — Apr 2017',
        points: [
          'Grew from PHP developer to full-stack and MEAN-stack developer; built cross-platform mobile apps with Sencha Touch.',
        ],
      },
    ],
    tags: ['AWS', 'Node.js', 'Angular', 'React', 'Ionic', 'MongoDB', 'PostgreSQL', 'Firebase'],
    clients: [
      { name: 'Lawware', what: 'Case management for US law offices' },
      { name: 'Bevvi', what: 'On-demand beverage delivery' },
      { name: 'Planoly', what: 'Instagram planning and scheduling' },
      { name: 'WissenX', what: 'Mentor marketplace with video sessions' },
    ],
  },
  {
    company: 'Verve Systems Pvt. Ltd.',
    dates: 'Jan 2014 — Dec 2015',
    location: 'Ahmedabad',
    roles: [
      {
        title: 'Junior Software Developer',
        points: [
          'Built PHP and MySQL web applications, including a US healthcare portal for patients and doctors and a location-based app with real-time chat.',
        ],
      },
    ],
    tags: ['JavaScript', 'MySQL'],
  },
];
