---
layout: home-wide 
permalink: /
title: ""
excerpt: ""
author_profile: false
lang: en
alt_url: /zh/
redirect_from:
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<section class="home-section home-welcome" id="home" markdown="1">
  <p class="home-welcome__title">Welcome to Our Group</p>
  <p>Our research focuses on multimodal spatial intelligence, structural and compositional understanding of scenes, and the application of these techniques to remote sensing interpretation and underwater environment understanding. These involve techniques like: </p>
  <ul class="home-welcome__interests">
    <li><strong>MLLM-assisted Spatial Reasoning</strong>, e.g., Object-goal Navigation, Visual-language Navigation, Multimodal Reasoning.</li>
    <li><strong>Scene Graph Generation</strong>, e.g., Remote Sensing / Under-water Scene Graph Generation. </li>
    <li>Change Detection, Semantic Segmentation, and Instance Segmentation.</li>
  </ul>
</section>

<section class="home-section home-profile" id="about-me" markdown="1">
  <div class="home-profile__avatar">
    <img src="{{ site.author.avatar | relative_url }}" alt="Wenbin Wang">
  </div>
  <div class="home-profile__content">
    <h1>Dr. Wenbin Wang</h1>
    <p>Wenbin Wang obtained his Ph.D. degree in the <a href='https://vipl.ict.ac.cn/'>VIPL group</a> (<a href='https://vipl-vsu.github.io/'>VIPL-VSU</a>) of the <a href='https://iip.ict.ac.cn/'>Key Lab. of Intelligent Information Processing (IIP)</a> at <a href='https://www.ict.ac.cn/'>Institute of Computing Technology (ICT)</a>, Chinese Academy of Sciences (CAS), advised by <a href='https://vipl.ict.ac.cn/people/xlchen/'>Prof. Xilin Chen</a> and <a href='https://vipl.ict.ac.cn/people/rpwang/'>Prof. Ruiping Wang</a>. Before this, he received his B.Eng. degree in Computer Science and Technology from Nankai University (NKU, 2013-2017). He was awarded the <a href='https://www.csig.org.cn/23/202411/52239.html'>Nomination Award of the Doctoral Dissertation Incentive Program, China Society of Image and Graphics</a>. He is the Chutian Scholar Talent Program of Hubei Province. He is an invited journal reviewer for IEEE TPAMI / IEEE TMM / PR / ESWA, and the invited conference reviewer for CVPR / ICCV / ECCV / NeurIPS. He is a member of the CAAI (Intelligent Service Professional Committee), CCF, and CSIG.  </p>

    <div class="home-profile__links">
      {% if site.author.email %}<a href="mailto:{{ site.author.email }}"><i class="fas fa-fw fa-envelope" aria-hidden="true"></i> Email</a>{% endif %}
      {% if site.author.googlescholar %}<a href="{{ site.author.googlescholar }}"><i class="fas fa-fw fa-graduation-cap"></i> Google Scholar</a> <a href='https://scholar.google.com/citations?user=V4wFbcQAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>{% endif %}
      {% if site.author.github %}<a href="https://github.com/{{ site.author.github }}"><i class="fab fa-fw fa-github" aria-hidden="true"></i> GitHub</a>{% endif %}
      {% if site.author.dblp %}<a href="{{ site.author.dblp }}"><i class="ai ai-dblp ai-fw" aria-hidden="true"></i> DBLP</a>{% endif %}
      {% if site.author.orcid %}<a href="{{ site.author.orcid }}"><i class="ai ai-orcid-square ai-fw"></i> ORCID</a>{% endif %}
    </div>
  </div>
</section>

<section class="home-section" id="news" markdown="1">

# 🔥 News
- *2026.12*: &nbsp; A paper on change detection in remote sensing imagery has been accepted at AAAI 2027 (CCF-A).
- *2026.08*: &nbsp; A paper on remote sensing scene graph generation is accepted by IEEE TGRS.
- *2026.08*: &nbsp; A paper is accepted by IEEE JSTARS.
- *2026.07*: &nbsp; A paper is accepted by IEEE TGRS. 
- *2026.05*: &nbsp; A paper is accepted by IEEE TGRS. 
- *2025.12*: &nbsp; One paper is accepted by IEEE TCSVT.
- *2024.12*: &nbsp; One paper is accepted by The Visual Computer.
- *2023.05*: &nbsp; One paper on hierarchical SGG (SGoI) is accepted by IJCV.
- *2022.07*: &nbsp; One paper is accepted by SCIENTIA SINICA Informationis.
- *2021.07*: &nbsp; One paper on SGG and image captioning is accepted by ICCV 2021.
- *2020.07*: &nbsp; One paper on hierarchical scene graph generation is accepted by ECCV 2020.
- *2019.03*: &nbsp; One paper on visual relationship detection is accepted by CVPR 2019.

</section>

<section class="home-section" id="publications" markdown="1">

# 📝 Publications

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">TGRS 2026</div><img src='{{ "/images/SARNet.jpg" | relative_url }}' alt="SARNet framework" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Spatially Anisotropic Reasoning Network for Remote Sensing Scene Graph Generation](https://ieeexplore.ieee.org/document/11677219)

**Wenbin Wang**, Yiheng Chen, Hang Sun, Dong Ren, Yansheng Li

- Remote sensing images contain multiple functional subscenes, while relation semantics are strongly shaped by objects' relative spatial configurations.
- SARNet introduces Anisotropic Ellipse Influence Propagation (AEIP) to model object-centered spatial influence and suppress noisy long-range interactions, together with Relative Spatial Configuration Attention (RSCA) to enhance geometry-discriminative relation representations.
- **CODE release**: [SARNet ![](https://img.shields.io/github/stars/Bamboo0216/SARNet?style=social&label=SARNet)](https://github.com/Bamboo0216/SARNet)
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">IJCV 2023</div><img src='{{ "/images/TGIR.png" | relative_url }}' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Importance First: Generating Scene Graph of Human Interest](https://link.springer.com/article/10.1007/s11263-023-01817-7#citeas)

**Wenbin Wang**, Ruiping Wang, Shiguang Shan, Xilin Chen

<strong><span class='show_paper_citations' data='V4wFbcQAAAAJ:eQOLeE2rZwMC'></span></strong>

- There exists a hierarchical preference about human perception when they analyze a natural scene.
- SGoI (Scene Graph of Human Interest) generation framework is proposed to present the scene graph according to the content importance.
- **CODE release**: [TGIR ![](https://img.shields.io/github/stars/Kenneth-Wong/TGIR?style=social)](https://github.com/Kenneth-Wong/TGIR)
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICCV 2021</div><img src='{{ "/images/tsg.png" | relative_url }}' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Topic Scene Graph Generation by Attention Distillation from Caption](https://openaccess.thecvf.com/content/ICCV2021/html/Wang_Topic_Scene_Graph_Generation_by_Attention_Distillation_From_Caption_ICCV_2021_paper.html)

**Wenbin Wang**, Ruiping Wang, Xilin Chen

<strong><span class='show_paper_citations' data='V4wFbcQAAAAJ:UeHWp8X0CEIC'></span></strong>

- Scene graph generation and image captioning can be viewed as two forms of scene understanding.
- A shared framework that jointly generates scene graph and image caption is proposed in this work.
- **CODE release**: [MMSceneGraph ![](https://img.shields.io/github/stars/Kenneth-Wong/MMSceneGraph?style=social)](https://github.com/Kenneth-Wong/MMSceneGraph): an SGG toolkit based on MMdetection, including most SOTA SGG methods.
</div>
</div>
- ``TGRS 2026`` **Wenbin Wang**, Yiheng Chen, Hang Sun, Dong Ren, and Yansheng Li. [Spatially Anisotropic Reasoning Network for Remote Sensing Scene Graph Generation](https://ieeexplore.ieee.org/document/11677219). IEEE TGRS, vol. 64, Art. No. 4416521, 2026. [![](https://img.shields.io/github/stars/Bamboo0216/SARNet?style=social&label=SARNet)](https://github.com/Bamboo0216/SARNet)
- ``JSTARS 2026`` Lu Wang, Chenxu Lou, Jing Wang, Junbo Yu, Lihua Zhao, **Wenbin Wang**, and Dong Ren. [Scale-aware Fusion and Spatial-Frequency Collaborative Network for Remote Sensing Imagery Semantic Segmentation](https://ieeexplore.ieee.org/document/11644392). IEEE JSTARS, vol. 19, pp. 28361-28378, 2026.
- ``TGRS 2026`` Hang Sun, Guanbo Feng, Bo Du, Yibing Zhan, Dong Ren, **Wenbin Wang** *, and Jun Wan. [Heterogeneous Prompting Cross-Domain Modulation Network for Remote Sensing Image Dehazing](https://ieeexplore.ieee.org/document/11609314). IEEE TGRS, vol. 64, Art. No. 5631618, 2026.
<!-- - ``TGRS 2026`` Dong Ren, Yang Zhang, **Wenbin Wang** *, Gui-Song Xia, and Xiang Bai. [CaUCD: Causal Unsupervised Change Detection](https://ieeexplore.ieee.org/document/11556470). IEEE TGRS, vol. 64, Art. No. 4410718, 2026. -->
- ``TGRS 2026`` Hang Sun, Runzhou Li, Chenyang Wang, Lefei Zhang, Dong Ren, and **Wenbin Wang** *. [Frequency-Domain Heterogeneous Rank-Entropy Bipolarization Network for Remote Sensing Change Detection](https://ieeexplore.ieee.org/document/11500502). IEEE TGRS, vol. 64, Art. No. 5621517, 2026.
- ``JSTAR 2025`` Lu Wang, Chenyang Wang, Runzhou Li, Junbo Yu, Hang Sun, **Wenbin Wang** *, and Dong Ren. [MDFANet: Multidimensional Feature Alignment Network for Self-Supervised Pretraining in Remote Sensing Change Detection](https://ieeexplore.ieee.org/document/11300930). IEEE JSTAR, vol. 19, pp. 2355-2372, 2025.
- ``TCSVT 2025`` Hang Sun, Qingfei Zhong, Bo Du, Zhigang Tu, Jun Wan, **Wenbin Wang** *, Dong Ren. [Bidirectional-Modulation Frequency-Heterogeneous Network for Remote Sensing Image Dehazing](https://ieeexplore.ieee.org/abstract/document/11006655). IEEE TCSVT, vol. 35, no. 11, pp. 10649-10664, 2025.
- ``TVC 2025`` Tang Xu, **Wenbin Wang** *, ALin Zhong. [HOIEdit: Human-Object Interaction Editing with Text-to-Image Diffusion Model](https://doi.org/10.1007/s00371-024-03781-w). The Visual Computer, vol. 41, pp. 6187-6199, 2025.
- ``ECCV 2024`` Yansheng Li, Tingzhu Wang, Kang Wu, Linlin Wang, Xin Guo, **Wenbin Wang**. [Fine-Grained Scene Graph Generation via Sample-Level Bias Prediction](https://www.ecva.net/papers.php). In ECCV, vol. 15084, pp. 18-35, 2024. [![](https://img.shields.io/github/stars/Kenneth-Wong/TGIR?style=social&label=SBG)](https://github.com/Zhuzi24/SBG)
[[pdf]](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/03698.pdf)
[[DOI]](https://link.springer.com/chapter/10.1007/978-3-031-73347-5_2)
[[arXiv]](https://arxiv.org/pdf/2407.19259)
[[supp]](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/03698-supp.pdf)
- ``TPAMI 2024`` Yansheng Li, Linlin Wang, Tingzhu Wang, Xue Yang, Junwei Luo, Qi Wang, Youming Deng, **Wenbin Wang** et al. [STAR: A First-Ever Dataset and A Large-Scale Benchmark for Scene Graph Generation in Large-Size Satellite Imagery](https://ieeexplore.ieee.org/document/10770756/authors#authors). TPAMI, vol. 47, no. 3, pp. 1832-1849, 2024. [![](https://img.shields.io/github/stars/Zhuzi24/SGG-ToolKit?style=social&label=SGG-Toolkit)](https://github.com/Zhuzi24/SGG-ToolKit) [[project]](https://linlin-dev.github.io/project/STAR.html)
- ``IJCV 2023`` **Wenbin Wang**, Ruiping Wang, Shiguang Shan, Xilin Chen. [Importance First: Generating Scene Graph of Human Interest](https://link.springer.com/article/10.1007/s11263-023-01817-7#citeas). IJCV, vol. 131, no. 10, pp. 2489–2515, 2023. [![](https://img.shields.io/github/stars/Kenneth-Wong/TGIR?style=social&label=TGIR)](https://github.com/Kenneth-Wong/TGIR)
- ``SCIENTIA SINICA Informationis 2022`` **Wenbin Wang**, Ruiping Wang, Xilin Chen. [Balanced Scene Graph Generation Assisted by Additional Biased Predictor](https://www.sciengine.com/SSI/doi/10.1360/SSI-2022-0105). Scientia Sinica Informationis, vol. 52, no. 11, pp. 2075-2092, 2022. [![](https://img.shields.io/github/stars/Kenneth-Wong/ABP?style=social&label=ABP)](https://github.com/Kenneth-Wong/ABP) [[pdf]](https://dds.sciengine.com/cfs/files/pdfs/view/1674-7267/040658AB77E741249ED256711F1CA00D-mark.pdf)
- ``ICCV 2021`` **Wenbin Wang**, Ruiping Wang, Xilin Chen. [Topic Scene Graph Generation by Attention Distillation from Caption](https://openaccess.thecvf.com/content/ICCV2021/html/Wang_Topic_Scene_Graph_Generation_by_Attention_Distillation_From_Caption_ICCV_2021_paper.html). In ICCV, pp. 15900-15910, 2021. [![](https://img.shields.io/github/stars/Kenneth-Wong/MMSceneGraph?style=social&label=MMSceneGraph)](https://github.com/Kenneth-Wong/MMSceneGraph) [[DOI]](https://ieeexplore.ieee.org/document/9710233) [[pdf]](https://openaccess.thecvf.com/content/ICCV2021/papers/Wang_Topic_Scene_Graph_Generation_by_Attention_Distillation_From_Caption_ICCV_2021_paper.pdf)
- ``ECCV 2020`` **Wenbin Wang**, Ruiping Wang, Shiguang Shan, Xilin Chen. [Sketching Image Gist: Human-Mimetic Hierarchical Scene Graph Generation](https://link.springer.com/chapter/10.1007/978-3-030-58601-0_14). In ECCV, vol. 12358, pp. 222–239, 2020. [![](https://img.shields.io/github/stars/Kenneth-Wong/het-eccv20?style=social&label=HET)](https://github.com/Kenneth-Wong/het=eccv20) [[pdf]](https://www.ecva.net/papers/eccv_2020/papers_ECCV/papers/123580222.pdf) [[data]](https://github.com/Kenneth-Wong/het-eccv20) [[slides]](https://drive.google.com/file/d/1_47wtPPesR5C2Oz9uD2Poi-ANXzv07Yh/view?usp=sharing) [[video]](https://drive.google.com/file/d/1bbICb2oh4A4nLtSkf45mSBrxpksf7FNn/view?usp=sharing) [[arXiv]](https://arxiv.org/pdf/2007.08760.pdf) [[proc.]](https://link.springer.com/content/pdf/10.1007%2F978-3-030-58601-0.pdf) [[supp]](https://www.ecva.net/papers/eccv_2020/papers_ECCV/papers/123580222-supp.pdf)
- ``CVPR 2019`` **Wenbin Wang**, Ruiping Wang, Shiguang Shan, Xilin Chen. [Exploring Context and Visual Pattern of Relationship for Scene Graph Generation](http://openaccess.thecvf.com/content_CVPR_2019/html/Wang_Exploring_Context_and_Visual_Pattern_of_Relationship_for_Scene_Graph_CVPR_2019_paper.html). In CVPR, pp. 8188–8197, Long Beach, CA, US, 2019. [![](https://img.shields.io/github/stars/Kenneth-Wong/sceneGraph_Mem?style=social&label=CISC)](https://github.com/Kenneth-Wong/sceneGraph_Mem) [[DOI]](https://doi.org/10.1109/CVPR.2019.00838) [[pdf]](http://openaccess.thecvf.com/content_CVPR_2019/papers/Wang_Exploring_Context_and_Visual_Pattern_of_Relationship_for_Scene_Graph_CVPR_2019_paper.pdf) [[proc.]](https://ieeexplore.ieee.org/xpl/conhome/8938205/proceeding)

</section>

<!-- # 💬 Invited Talks
- *2021.06*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.
- *2021.03*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  \| [\[video\]](https://github.com/)

# 💻 Internships
- *2019.05 - 2020.02*, [Lorem](https://github.com/), China.-->
