/**
 * 论文按会议年份倒序显示。暂未开放的链接省略 href 即可。
 */

export interface PubLink {
  label: string;
  href?: string;
}

export interface Publication {
  title: string;
  authors: string[];
  /** 需要加粗的作者名 */
  me: string;
  venue: string;
  venueFull: string;
  year: number;
  /** 相对于 public/ 的路径,如 '/images/panogs-teaser.png' */
  image?: string;
  links: PubLink[];
  abstract?: string;
  bibtex: string;
}

export const publications: Publication[] = [
  {
    title: 'Manifold4D: Denoising on Point Cloud Rendered Manifolds for Video Re-shooting',
    authors: [
      'Yongqi Mao',
      'Zijia Dai',
      'Zhishuo Liu',
      'Wei Xu',
      'Kaiwei Wang',
      'Guotao Meng',
    ],
    me: 'Yongqi Mao',
    venue: 'ICLR 2027',
    venueFull: 'International Conference on Learning Representations',
    year: 2027,
    image: '/images/manifold4d-teaser.png',
    links: [
      // { label: 'PDF', href: 'https://arxiv.org/pdf/2608.28174' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2608.28174' },
      { label: 'Code', href: 'https://github.com/ManifoldTechLtd/Manifold4D' },
      { label: 'Project Page', href: 'https://yongxuqixiang.github.io/Manifold4D-Project-Page/' },
    ],
    abstract:
      'Video re-shooting re-renders a monocular video of a dynamic scene along a user-specified camera trajectory. We identify a trust dilemma in the dominant paradigm, where point-cloud renders and the source video provide conflicting visual cues as denoising conditions. Manifold4D injects the render directly into the initial noise of flow matching — a geometry-bearing noise distribution we term the point cloud rendered manifold — leaving the source video as the only visual condition. It attains the best camera-control accuracy on every metric, lowering rotation error by 25–27% and translation error by up to 32% over the strongest baseline, while matching it in video fidelity.',
    bibtex: `@inproceedings{mao2027manifold4d,
  title     = {{Manifold4D}: Denoising on Point Cloud Rendered Manifolds for Video Re-shooting},
  author    = {Mao, Yongqi and Dai, Zijia and Liu, Zhishuo and Xu, Wei and Wang, Kaiwei and Meng, Guotao},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}`,
  },
  {
    title: 'PanoGS-SLAM: Panoramic 3D Gaussian Splatting SLAM',
    authors: [
      'Yongqi Mao',
      'Hao Shi',
      'Yufan Zhang',
      'Zhonghua Yi',
      'Xiangfei Guo',
      'Kaiwei Wang',
    ],
    me: 'Yongqi Mao',
    venue: 'IROS 2026',
    venueFull:
      'IEEE/RSJ International Conference on Intelligent Robots and Systems',
    year: 2026,
    image: '/images/panogs-teaser.png',
    links: [
      // { label: 'PDF', href: '/papers/panogs-slam.pdf' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2609.17387' },
      { label: 'Code', href: 'https://github.com/yongxuqixiang/PanoGS-SLAM' },
      { label: 'Project Page' },
    ],
    abstract:
      'We present PanoGS-SLAM, the first panoramic dense SLAM system built on 3D Gaussian Splatting. Our method performs differentiable rendering and pose optimization directly in the spherical domain, enabling omnidirectional photometric constraints for more stable tracking. A sphere-consistent photometric loss and a depth-guided Gaussian initialization strategy further improve geometric consistency and robustness. Experiments on the PALVIO and SynPano benchmarks show that PanoGS-SLAM consistently outperforms geometric and GS-based baselines in tracking accuracy and rendering quality, while achieving real-time performance.',
    bibtex: `@inproceedings{mao2026panogsslam,
  title     = {PanoGS-SLAM: Panoramic 3D Gaussian Splatting SLAM},
  author    = {Mao, Yongqi and Shi, Hao and Zhang, Yufan and Yi, Zhonghua and Guo, Xiangfei and Wang, Kaiwei},
  booktitle = {IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
  year      = {2026}
}`,
  },
];
