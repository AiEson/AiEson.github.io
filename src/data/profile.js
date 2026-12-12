const phdAdvisors = "[Yawei Luo](https://scholar.google.com/citations?user=pnVwaGsAAAAJ) and [Yi Yang](https://scholar.google.com/citations?user=RMSuNFwAAAAJ)";

const profile = {
  avatar: "./imgs/profile/cartoon.png",
  name: "Chunshi Wang",
  email: "c.s.wang@foxmail.com",
  social: {
    github: "https://github.com/AiEson",
    googleScholar: "https://scholar.google.com/citations?user=LNxEN9cAAAAJ"
  },
  education: [
    {
      period: "Sep 2025 – Present",
      institution: "Zhejiang University",
      degree: `Second-year PhD student, advised by ${phdAdvisors}.`
    },
    {
      period: "Jun 2025 – Present",
      institution: "Tencent Hunyuan3D",
      degree: "Research intern working closely with [Liu Jian](https://hitcslj.github.io/) under the supervision of [Li Yang](https://yang-l1.github.io/)."
    },
    {
      period: "Sep 2021 – Jun 2025",
      institution: "Guilin University of Electronic Technology",
      degree: "Bachelor’s degree"
    }
  ],
  introduction: `I’m a second-year PhD student at [Zhejiang University](https://www.zju.edu.cn/english/), advised by ${phdAdvisors}. I’m also a research intern at [Tencent Hunyuan3D](https://3d.hunyuan.tencent.com/).`,
  researchInterests: "My research focuses on **3D vision** and **3D generation**."
};

export default profile;
