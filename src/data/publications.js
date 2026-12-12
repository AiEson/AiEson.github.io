const publications = [
  {
    title: "PolyFlow: Continuous Topology Embedding Flow Matching for Artist-style Mesh Generation",
    preview: "polyflow.webp",
    selectedOrder: 2,
    authors: "**Chunshi Wang***, [Haohan Weng*](https://whaohan.github.io/), [Junliang Ye*](https://jamesyjl.github.io/), [Biwen Lei](https://scholar.google.com/citations?user=5d5Y9BoAAAAJ), [Yang Li](https://yang-l1.github.io/), [Zibo Zhao](https://maikouuu.github.io/), [Zeqiang Lai](https://zeqiang-lai.github.io/), Kaiyi Zhang, [Yunhan Yang](https://yhyang-myron.github.io/), Zhuo Chen, Chunchao Guo, [Yawei Luo](https://scholar.google.com/citations?user=pnVwaGsAAAAJ) | *Equal contribution",
    journal: "SIGGRAPH Asia 2026 Conference Papers.",
    abstract: "PolyFlow turns a point cloud into a mesh with a user-specified number of vertices. It learns a continuous representation of which vertices connect to one another, so a flow-matching model can generate connectivity, positions, and surface normals in parallel. A distance test then recovers the edges. On the Toys4K benchmark, the resulting meshes more closely match the target geometry than those produced by the autoregressive baselines.",
    links: {
      paper: "https://dl.acm.org/doi/10.1145/3829340.3842265",
      arxiv: "https://arxiv.org/abs/2606.30673"
    },
    bibtex: `@inproceedings{wang2026polyflow,
  title={{PolyFlow}: Continuous Topology Embedding Flow Matching for Artist-style Mesh Generation},
  author={Chunshi Wang and Haohan Weng and Junliang Ye and Biwen Lei and Yang Li and Zibo Zhao and Zeqiang Lai and Kaiyi Zhang and Yunhan Yang and Zhuo Chen and Chunchao Guo and Yawei Luo},
  booktitle={Proceedings of the SIGGRAPH Asia 2026 Conference Papers},
  year={2026},
  pages={1--10},
  publisher={Association for Computing Machinery},
  doi={10.1145/3829340.3842265},
  url={https://doi.org/10.1145/3829340.3842265}
}`
  },
  {
    title: "SARe++: Appearance-Aware 3D Fragment Reassembly with Online Diffusion Reinforcement",
    authors: "[Hanze Jia*](https://www.hzjia.website/), **Chunshi Wang***, Ziao Liu, Feiyuan Qu, Tan Tang, Dazhen Deng, [Yawei Luo](https://scholar.google.com/citations?user=pnVwaGsAAAAJ) | *Equal contribution",
    journal: "arXiv preprint, 2026.",
    abstract: "SARe++ combines surface appearance with geometry to put fragmented objects back together. It samples texture and shape features at corresponding positions on each fragment, helping the model distinguish pieces with similar shapes. During training, reinforcement learning rewards the quality of the assembled object. The method also works on fragments for which only geometry is available.",
    links: {
      paper: "https://arxiv.org/abs/2612.05199"
    },
    bibtex: `@misc{jia2026sarepp,
  title={{SARe++}: Appearance-Aware 3D Fragment Reassembly with Online Diffusion Reinforcement},
  author={Hanze Jia and Chunshi Wang and Ziao Liu and Feiyuan Qu and Tan Tang and Dazhen Deng and Yawei Luo},
  year={2026},
  eprint={2612.05199},
  archivePrefix={arXiv},
  primaryClass={cs.CV},
  url={https://arxiv.org/abs/2612.05199}
}`
  },
  {
    title: "WorldRecon: Generative Multi-View Mesh Reconstruction for Large-Scale 3D World",
    authors: "[Mengchen Zhang](https://kszpxxzmc.github.io/), [Yang Li](https://yang-l1.github.io/), **Chunshi Wang**, [Tong Wu](https://wutong16.github.io/), Chunchao Guo",
    journal: "arXiv preprint, 2026.",
    abstract: "WorldRecon builds a 3D scene mesh from photographs taken at unknown camera positions. It first estimates camera poses and a rough point cloud, then divides the scene into overlapping blocks. Each block uses nearby images and geometry to reconstruct visible surfaces and fill gaps. Sharing information between neighboring blocks keeps geometry and materials consistent across the scene.",
    links: {
      paper: "https://arxiv.org/abs/2610.18846",
      project: "https://kszpxxzmc.github.io/WorldRecon-website/",
      repository: "https://github.com/kszpxxzmc/WorldRecon"
    },
    bibtex: `@misc{zhang2026worldrecon,
  title={{WorldRecon}: Generative Multi-View Mesh Reconstruction for Large-Scale 3D World},
  author={Mengchen Zhang and Yang Li and Chunshi Wang and Tong Wu and Chunchao Guo},
  year={2026},
  eprint={2610.18846},
  archivePrefix={arXiv},
  primaryClass={cs.CV},
  url={https://arxiv.org/abs/2610.18846}
}`
  },
  {
    title: "Part-X-MLLM: Part-aware 3D Multimodal Large Language Model",
    preview: "part-x-mllm.webp",
    selectedOrder: 1,
    authors: "**Chunshi Wang***, [Junliang Ye*](https://jamesyjl.github.io/), [Yunhan Yang*](https://yhyang-myron.github.io/), [Yang Li](https://yang-l1.github.io/), Zizhuo Lin, [Jun Zhu](https://ml.cs.tsinghua.edu.cn/~jun/), Zhuo Chen, [Yawei Luo](https://scholar.google.com/citations?user=pnVwaGsAAAAJ), Chunchao Guo | *Equal contribution",
    journal: "International Conference on Learning Representations (ICLR), 2026.",
    abstract: "We introduce Part-X-MLLM, a native 3D multimodal large language model that unifies diverse 3D tasks by formulating them as programs in a structured, executable grammar. Given an RGB point cloud and a natural language prompt, our model autoregressively generates a single, coherent token sequence encoding part-level bounding boxes, semantic descriptions, and edit commands. This structured output serves as a versatile interface to drive downstream geometry-aware modules for part-based generation and editing. By decoupling the symbolic planning from the geometric synthesis, our approach allows any compatible geometry engine to be controlled through a single, language-native frontend. We pre-train a dual-encoder architecture to disentangle structure from semantics and instruction-tune the model on a large-scale, part-centric dataset. Experiments demonstrate that our model excels at producing high-quality, structured plans, enabling state-of-the-art performance in grounded Q&A, compositional generation, and localized editing through one unified interface.",
    links: {
      paper: "https://arxiv.org/abs/2511.13647",
      code: null,
      project: "https://chunshi.wang/Part-X-MLLM/"
    },
    bibtex: `@misc{wang2025partxmllmpartaware3dmultimodal,
      title={Part-X-MLLM: Part-aware 3D Multimodal Large Language Model}, 
      author={Chunshi Wang and Junliang Ye and Yunhan Yang and Yang Li and Zizhuo Lin and Jun Zhu and Zhuo Chen and Yawei Luo and Chunchao Guo},
      year={2025},
      eprint={2511.13647},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2511.13647}, 
}`
  },
  {
    title: "PhysForge: Generating Physics-Grounded 3D Assets for Interactive Virtual World",
    preview: "physforge.webp",
    authors: "[Yunhan Yang*](https://yhyang-myron.github.io/), **Chunshi Wang***, [Junliang Ye*](https://jamesyjl.github.io/), [Yang Li](https://yang-l1.github.io/), Zanxin Chen, Zehuan Huang, Yao Mu, Zhuo Chen, Chunchao Guo, Xihui Liu | *Equal contribution",
    journal: "International Conference on Machine Learning (ICML), 2026.",
    abstract: "Synthesizing physics-grounded 3D assets is a critical bottleneck for interactive virtual worlds and embodied AI. Existing methods predominantly focus on static geometry, overlooking the functional properties essential for interaction. We propose that interactive asset generation must be rooted in functional logic and hierarchical physics. To bridge this gap, we introduce PhysForge, a decoupled two-stage framework supported by PhysDB, a large-scale dataset of 150,000 assets with four-tier physical annotations. First, a VLM acts as a \"physical architect\" to plan a \"Hierarchical Physical Blueprint\" defining material, functional, and kinematic constraints. Second, a physics-grounded diffusion model realizes this blueprint by synthesizing high-fidelity geometry alongside precise kinematic parameters via a novel KineVoxel Injection (KVI) mechanism. Experiments demonstrate that PhysForge produces functionally plausible, simulation-ready assets, providing a robust data engine for interactive 3D content and embodied agents.",
    links: {
      paper: "https://arxiv.org/abs/2605.05163",
      code: "https://github.com/HKU-MMLab/PhysForge",
      project: "https://hku-mmlab.github.io/PhysForge/"
    },
    bibtex: `@article{yang2026physforge,
  title={PhysForge: Generating Physics-Grounded 3D Assets for Interactive Virtual World},
  author={Yunhan Yang and Chunshi Wang and Junliang Ye and Yang Li and Zanxin Chen and Zehuan Huang and Yao Mu and Zhuo Chen and Chunchao Guo and Xihui Liu},
  journal={arXiv preprint arXiv:2605.05163},
  year={2026}
}`
  },
  {
    title: "Hunyuan3D-Buffalo 1.0: A Unified Multimodal Model for Scalable 3D Generation, Understanding, and Editing",
    type: "technical-report",
    preview: "hunyuan3d-buffalo.webp",
    previewFit: "contain",
    authors: "**Chunshi Wang** is a core contributor to 3D editing.",
    journal: "Tencent Hunyuan3D Technical Report, 2026.",
    abstract: "Hunyuan3D-Buffalo 1.0 can answer questions about a 3D object, create a shape from a text prompt, edit an existing model, or generate an individual part. A vision-language model interprets the request and guides a diffusion transformer that produces the geometry. For edits, the system also uses the original object to preserve the regions that should stay unchanged. The report describes how the team assembled 87 million training examples and examines how learning to understand and generate shapes improves editing.",
    links: {
      paper: "https://arxiv.org/abs/2608.02711",
      repository: "https://github.com/Tencent-Hunyuan/Hunyuan3D-Buffalo1.0",
      project: "https://tencent-hunyuan.github.io/Hunyuan3D-Buffalo1.0/"
    },
    bibtex: `@misc{ye2026hunyuan3dbuffalo10unifiedmultimodal,
  title={Hunyuan3D-Buffalo 1.0: A Unified Multimodal Model for Scalable 3D Generation, Understanding, and Editing},
  author={Junliang Ye and Kenkun Liu and Guocun Wang and Yang Li and Yansong Qu and Chunshi Wang and Jingwei Xu and Yunhan Yang and Zibo Zhao and Jiachen Xu and Jiaao Yu and Lifu Wang and Zhihao Liang and Xin Huang and Zhuo Chen and Chunchao Guo},
  year={2026},
  eprint={2608.02711},
  archivePrefix={arXiv},
  primaryClass={cs.CV},
  url={https://arxiv.org/abs/2608.02711}
}`
  },
  {
    title: "Hunyuan3D Studio: End-to-End AI Pipeline for Game-Ready 3D Asset Generation",
    type: "technical-report",
    preview: "hunyuan3d.webp",
    authors: "**Chunshi Wang** is a core contributor to part generation.",
    journal: "Tencent Hunyuan3D Technical Report, 2025.",
    abstract: "The creation of high-quality 3D assets, a cornerstone of modern game development, has long been characterized by labor-intensive and specialized workflows. This paper presents Hunyuan3D Studio, an end-to-end AI-powered content creation platform designed to revolutionize the game production pipeline by automating and streamlining the generation of game-ready 3D assets. At its core, Hunyuan3D Studio integrates a suite of advanced neural modules (such as Part-level 3D Generation, Polygon Generation, Semantic UV, etc.) into a cohesive and user-friendly system. This unified framework allows for the rapid transformation of a single concept image or textual description into a fully-realized, production-quality 3D model complete with optimized geometry and high-fidelity PBR textures. We demonstrate that assets generated by Hunyuan3D Studio are not only visually compelling but also adhere to the stringent technical requirements of contemporary game engines, significantly reducing iteration time and lowering the barrier to entry for 3D content creation. By providing a seamless bridge from creative intent to technical asset, Hunyuan3D Studio represents a significant leap forward for AI-assisted workflows in game development and interactive media.",
    links: {
      paper: "https://arxiv.org/abs/2509.12815",
      code: null,
      project: "https://3d.hunyuan.tencent.com/"
    },
    bibtex: `@misc{lei2025hunyuan3dstudioendtoendai,
      title={Hunyuan3D Studio: End-to-End AI Pipeline for Game-Ready 3D Asset Generation}, 
      author={Biwen Lei and Yang Li and Xinhai Liu and Shuhui Yang and Lixin Xu and Jingwei Huang and Ruining Tang and Haohan Weng and Jian Liu and Jing Xu and Zhen Zhou and Yiling Zhu and Jiankai Xing and Jiachen Xu and Changfeng Ma and Xinhao Yan and Yunhan Yang and Chunshi Wang and Duoteng Xu and Xueqi Ma and Yuguang Chen and Jing Li and Mingxin Yang and Sheng Zhang and Yifei Feng and Xin Huang and Di Luo and Zebin He and Puhua Jiang and Changrong Hu and Zihan Qin and Shiwei Miao and Haolin Liu and Yunfei Zhao and Zeqiang Lai and Qingxiang Lin and Zibo Zhao and Kunhong Li and Xianghui Yang and Huiwen Shi and Xin Yang and Yuxuan Wang and Zebin Yao and Yihang Lian and Sicong Liu and Xintong Han and Wangchen Qin and Caisheng Ouyang and Jianyin Liu and Tianwen Yuan and Shuai Jiang and Hong Duan and Yanqi Niu and Wencong Lin and Yifu Sun and Shirui Huang and Lin Niu and Gu Gong and Guojian Xiao and Bojian Zheng and Xiang Yuan and Qi Chen and Jie Xiao and Dongyang Zheng and Xiaofeng Yang and Kai Liu and Jianchen Zhu and Lifu Wang and Qinglin Lu and Jie Liu and Liang Dong and Fan Jiang and Ruibin Chen and Lei Wang and Chao Zhang and Jiaxin Lin and Hao Zhang and Zheng Ye and Peng He and Runzhou Wu and Yinhe Wu and Jiayao Du and Jupeng Chen and Xinyue Mao and Dongyuan Guo and Yixuan Tang and Yulin Tsai and Yonghao Tan and Jiaao Yu and Junlin Yu and Keren Zhang and Yifan Li and Peng Chen and Tian Liu and Di Wang and Yuhong Liu and Linus and Jie Jiang and Zhuo Chen and Chunchao Guo},
      year={2025},
      eprint={2509.12815},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2509.12815}, 
}`
  },
  {
    title: "SARe: Structure-Aware Large-Scale 3D Fragment Reassembly",
    authors: "[Hanze Jia](https://www.hzjia.website/), **Chunshi Wang**, Yuxiao Yang, Zhonghua Jiang, [Yawei Luo](https://scholar.google.com/citations?user=pnVwaGsAAAAJ), Shuainan Ye, Tan Tang",
    journal: "Proceedings of the AAAI Conference on Artificial Intelligence (AAAI 2027), to appear.",
    abstract: "3D fragment reassembly aims to recover the rigid poses of unordered fragment point clouds or meshes in a common object coordinate system to reconstruct the complete shape. The problem becomes particularly challenging as the number of fragments grows, since the target shape is unknown and fragments provide weak semantic cues. Existing end-to-end approaches are prone to cascading failures due to unreliable contact reasoning, most notably inaccurate fragment adjacencies. To address this, we propose Structure-Aware Reassembly (SARe), a generative framework with SARe-Gen for Euclidean-space assembly generation and SARe-Refine for inference-time refinement, with explicit contact modeling. SARe-Gen jointly predicts fracture-surface token probabilities and an inter-fragment contact graph to localize contact regions and infer candidate adjacencies. It adopts a query-point-based conditioning scheme and extracts aligned local geometric tokens at query locations from a frozen geometry encoder, yielding queryable structural representations without additional structural pretraining. We further introduce an inference-time refinement stage, SARe-Refine. By verifying candidate contact edges with geometric-consistency checks, it selects reliable substructures and resamples the remaining uncertain regions while keeping verified parts fixed, leading to more stable and consistent assemblies in the many-fragment regime. We evaluate SARe across three settings, including synthetic fractures, simulated fractures from scanned real objects, and real physically fractured scans. The results demonstrate state-of-the-art performance, with more graceful degradation and higher success rates as the fragment count increases in challenging large-scale reassembly.",
    links: {
      paper: "https://arxiv.org/abs/2603.21611",
      code: null,
      project: "https://cyber-loafing.github.io/SARe/"
    },
    bibtex: `@inproceedings{jia2027sare,
  title={{SARe}: Structure-Aware Large-Scale 3D Fragment Reassembly},
  author={Hanze Jia and Chunshi Wang and Yuxiao Yang and Zhonghua Jiang and Yawei Luo and Shuainan Ye and Tan Tang},
  booktitle={Proceedings of the AAAI Conference on Artificial Intelligence},
  year={2027},
  note={To appear},
  eprint={2603.21611},
  archivePrefix={arXiv},
  primaryClass={cs.CV},
  url={https://arxiv.org/abs/2603.21611}
}`
  },
  {
    title: "QuadGPT: Native Quadrilateral Mesh Generation with Autoregressive Models",
    authors: "[Jian Liu](https://hitcslj.github.io/), **Chunshi Wang**, [Song Guo](https://scholar.google.com/citations?user=Ib-sizwAAAAJ), [Haohan Weng](https://whaohan.github.io/), Zhen Zhou, [Zhiqi Li](https://scholar.google.com/citations?user=AnyChZAAAAAJ), Jiaao Yu, Yiling Zhu, Jing Xu, [Biwen Lei](https://scholar.google.com/citations?user=5d5Y9BoAAAAJ), Zhuo Chen, Chunchao Guo",
    journal: "International Conference on Learning Representations (ICLR), 2026.",
    abstract: "The generation of quadrilateral-dominant meshes is a cornerstone of professional 3D content creation. However, existing generative models generate quad meshes by first generating triangle meshes and then merging triangles into quadrilaterals with some specific rules, which typically produces quad meshes with poor topology. In this paper, we introduce QuadGPT, the first autoregressive framework for generating quadrilateral meshes in an end-to-end manner. QuadGPT formulates this as a sequence prediction paradigm, distinguished by two key innovations: a unified tokenization method to handle mixed topologies of triangles and quadrilaterals, and a specialized Reinforcement Learning fine-tuning method tDPO for better generation quality. Extensive experiments demonstrate that QuadGPT significantly surpasses previous triangle-to-quad conversion pipelines in both geometric accuracy and topological quality. Our work establishes a new benchmark for native quad-mesh generation and showcases the power of combining large-scale autoregressive models with topology-aware RL refinement for creating structured 3D assets.",
    links: {
      paper: "https://arxiv.org/abs/2509.21420",
      code: null,
      project: null
    },
    bibtex: `@misc{liu2025quadgptnativequadrilateralmesh,
      title={QuadGPT: Native Quadrilateral Mesh Generation with Autoregressive Models}, 
      author={Jian Liu and Chunshi Wang and Song Guo and Haohan Weng and Zhen Zhou and Zhiqi Li and Jiaao Yu and Yiling Zhu and Jing Xu and Biwen Lei and Zhuo Chen and Chunchao Guo},
      year={2025},
      eprint={2509.21420},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2509.21420}, 
}`
  },
  {
    title: "UniVerse3D: Emerging Properties of Unified Multimodal Models in 3D Understanding and Generation",
    authors: "[Junliang Ye](https://jamesyjl.github.io/), [Zehuan Huang](https://huanngzh.github.io/), [Yansong Qu](https://quyans.github.io/), **Chunshi Wang**, [Yunhan Yang](https://yhyang-myron.github.io/), [Yang Li](https://yang-l1.github.io/), [Yawei Luo](https://scholar.google.com/citations?user=pnVwaGsAAAAJ), Zhuo Chen, Sheng Lu, Jun Zhu, Chunchao Guo",
    journal: "Computer Vision and Pattern Recognition (CVPR) Findings, 2026.",
    abstract: "While unified multimodal models have made progress in the 2D domain, extending this paradigm to 3D remains in its nascent stages, hindered by data scarcity, high generative complexity, and the lack of well-aligned semantic representations. To address these challenges, we introduce UniVerse3D, a foundational model that unifies 3D understanding, generation, and editing. To overcome the data bottleneck, we construct UniVerse-1M, a large-scale, reasoning-centric dataset comprising rich, interleaved text–image–3D data designed to foster deep reasoning and world-knowledge modeling. Architecturally, we adopt a hybrid design in which a powerful Vision Language Model serves as the multimodal “brain” for complex understanding and reasoning, while a 3D diffusion decoder specializes in high-quality content creation and editing. This setup introduces 3D modeling capabilities while preserving the pretrained multimodal priors of the VLM. Driven by our proposed dataset and architectural design, UniVerse3D effectively incorporates vision–language knowledge into the 3D domain, enabling fine-grained 3D understanding, extending generation capabilities from descriptive synthesis to concept-level, reasoning-driven 3D creation, and supporting stable, consistent text-guided 3D editing.",
    links: {
      paper: "https://openaccess.thecvf.com/content/CVPR2026F/papers/Ye_UniVerse3D_Emerging_Properties_of_Unified_Multimodal_Models_in_3D_Understanding_CVPRF_2026_paper.pdf",
      code: null,
      project: null
    },
    bibtex: `@inproceedings{ye2026universe3d,
  title={UniVerse3D: Emerging Properties of Unified Multimodal Models in 3D Understanding and Generation},
  author={Junliang Ye and Zehuan Huang and Yansong Qu and Chunshi Wang and Yunhan Yang and Yang Li and Yawei Luo and Zhuo Chen and Sheng Lu and Jun Zhu and others},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition},
  pages={613--623},
  year={2026}
}`
  },
  {
    title: "X-Part: high fidelity and structure coherent shape decomposition",
    authors: "[Xinhao Yan](https://scholar.google.com/citations?user=rgfQe54AAAAJ), [Jiachen Xu](https://scholar.google.com/citations?user=GcznIXIAAAAJ), [Yang Li](https://yang-l1.github.io/), [Changfeng Ma](https://www.njumeta.com/macf/), [Yunhan Yang](https://yhyang-myron.github.io/), **Chunshi Wang**, [Zibo Zhao](https://maikouuu.github.io/), [Zeqiang Lai](https://zeqiang-lai.github.io/), [Yunfei Zhao](https://scholar.google.com/citations?user=gnQMmMQAAAAJ), Zhuo Chen, Chunchao Guo",
    journal: "Computer Vision and Pattern Recognition (CVPR), 2026.",
    abstract: "Generating 3D shapes at part level is pivotal for downstream applications such as mesh retopology, UV mapping, and 3D printing. However, existing part-based generation methods often lack sufficient controllability and suffer from poor semantically meaningful decomposition. To this end, we introduce X-Part, a controllable generative model designed to decompose a holistic 3D object into semantically meaningful and structurally coherent parts with high geometric fidelity. X-Part exploits the bounding box as prompts for the part generation and injects point-wise semantic features for meaningful decomposition. Furthermore, we design an editable pipeline for interactive part generation. Extensive experimental results show that X-Part achieves state-of-the-art performance in part-level shape generation. This work establishes a new paradigm for creating production-ready, editable, and structurally sound 3D assets. Codes will be released for public research.",
    links: {
      paper: "https://arxiv.org/abs/2509.08643",
      code: null,
      project: null
    },
    bibtex: `@misc{yan2025xparthighfidelitystructure,
      title={X-Part: high fidelity and structure coherent shape decomposition}, 
      author={Xinhao Yan and Jiachen Xu and Yang Li and Changfeng Ma and Yunhan Yang and Chunshi Wang and Zibo Zhao and Zeqiang Lai and Yunfei Zhao and Zhuo Chen and Chunchao Guo},
      year={2025},
      eprint={2509.08643},
      archivePrefix={arXiv},
      primaryClass={cs.GR},
      url={https://arxiv.org/abs/2509.08643}, 
}`
  },
  {
    title: "P3-SAM: Native 3D Part Segmentation",
    authors: "[Changfeng Ma](https://www.njumeta.com/macf/), [Yang Li](https://yang-l1.github.io/), [Xinhao Yan](https://scholar.google.com/citations?user=rgfQe54AAAAJ), [Jiachen Xu](https://scholar.google.com/citations?user=GcznIXIAAAAJ), [Yunhan Yang](https://yhyang-myron.github.io/), **Chunshi Wang**, [Zibo Zhao](https://maikouuu.github.io/), Yanwen Guo, Zhuo Chen, Chunchao Guo",
    journal: "European Conference on Computer Vision (ECCV), 2026.",
    abstract: "Segmenting 3D assets into their constituent parts is crucial for enhancing 3D understanding, facilitating model reuse, and supporting various applications such as part generation. However, current methods face limitations such as poor robustness when dealing with complex objects and cannot fully automate the process. In this paper, we propose a native 3D point-promptable part segmentation model termed P3-SAM, designed to fully automate the segmentation of any 3D objects into components. Inspired by SAM, P3-SAM consists of a feature extractor, multiple segmentation heads, and an IoU predictor, enabling interactive segmentation for users. We also propose an algorithm to automatically select and merge masks predicted by our model for part instance segmentation. Our model is trained on a newly built dataset containing nearly 3.7 million models with reasonable segmentation labels. Comparisons show that our method achieves precise segmentation results and strong robustness on any complex objects, attaining state-of-the-art performance. Our code will be released soon.",
    links: {
      paper: "https://arxiv.org/abs/2509.06784",
      code: null,
      project: "https://murcherful.github.io/P3-SAM/"
    },
    bibtex: `@misc{ma2025p3samnative3dsegmentation,
      title={P3-SAM: Native 3D Part Segmentation}, 
      author={Changfeng Ma and Yang Li and Xinhao Yan and Jiachen Xu and Yunhan Yang and Chunshi Wang and Zibo Zhao and Yanwen Guo and Zhuo Chen and Chunchao Guo},
      year={2025},
      eprint={2509.06784},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2509.06784}, 
}`
  },
  {
    title: "SonicGauss: Position-Aware Physical Sound Synthesis for 3D Gaussian Representations",
    preview: "sonicgauss.webp",
    authors: "**Chunshi Wang**, [Hongxing Li](https://github.com/hongxingli319), [Yawei Luo](https://scholar.google.com/citations?user=pnVwaGsAAAAJ)",
    journal: "33rd ACM International Conference on Multimedia (ACMMM), 2025.",
    abstract: "While 3D Gaussian representations (3DGS) have proven effective for modeling the geometry and appearance of objects, their potential for capturing other physical attributes—such as sound—remains largely unexplored. In this paper, we present a novel framework dubbed SonicGauss for synthesizing impact sounds from 3DGS representations by leveraging their inherent geometric and material properties. Specifically, we integrate a diffusion-based sound synthesis model with a PointTransformer-based feature extractor to infer material characteristics and spatial-acoustic correlations directly from Gaussian ellipsoids. Our approach supports spatially varying sound responses conditioned on impact locations and generalizes across a wide range of object categories. Experiments on the ObjectFolder dataset and real-world recordings demonstrate that our method produces realistic, position-aware auditory feedback. The results highlight the framework's robustness and generalization ability, offering a promising step toward bridging 3D visual representations and interactive sound synthesis.",
    links: {
      paper: "https://dl.acm.org/doi/10.1145/3746027.3755035",
      arxiv: "https://arxiv.org/abs/2507.19835",
      code: "https://github.com/AiEson/SonicGauss",
      project: "https://chunshi.wang/SonicGauss/"
    },
    bibtex: `@inproceedings{wang2025sonicgauss,
  title={{SonicGauss}: Position-Aware Physical Sound Synthesis for 3D Gaussian Representations},
  author={Chunshi Wang and Hongxing Li and Yawei Luo},
  booktitle={Proceedings of the 33rd ACM International Conference on Multimedia},
  year={2025},
  pages={10886--10895},
  publisher={Association for Computing Machinery},
  doi={10.1145/3746027.3755035},
  url={https://doi.org/10.1145/3746027.3755035}
}`
  }
];

export default publications;
