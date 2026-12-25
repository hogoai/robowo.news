---
title: "Nature Will: the Beijing start-up teaching robot hands with a million hours of human video"
description: "Founded in January 2026 by a Tsinghua professor, Nature Will builds no robots. Its Natura-1 model steers other makers’ dexterous hands. The wonton video impresses, but the company’s own test leaves plenty of room to improve."
date: 2026-12-25
kind: news
category: humanoids
region: china
tags: ["Nature Will", "Natura-1", "Ding Ning", "Dexterous Hands", "Embodied AI", "Tsinghua"]
logoDomain: naturewill.ai
image: /images/news/nature-will-natura-1-robot-hands.jpg
imageAlt: "Two robot hands fold a wonton at a kitchen table while film frames of human hands at work stream towards them."
imageCredit: "Illustration: robowo.news. Product drawings show the type of robot, not the manufacturer’s exact design."
keyPoints:
  - "Nature Will, founded in Beijing in January 2026, develops the ‘brain’ for robot hands and leaves the hardware to others."
  - "Its first model, Natura-1, was released on 13 October 2026. It has 50 billion parameters and was pretrained on more than one million hours of first-person human video."
  - "On the company’s own 12-part test it scored 53.4, or 59.1 with memory and error correction added. Nobody outside has reproduced the results."
  - "Investors reportedly valued the start-up at about 4 billion yuan in its first round; Ant Group and CATL joined in July."
  - "Model weights, prices and customers have not been published."
facts:
  - label: "Company"
    value: "Nature Will (自然意志), Beijing"
  - label: "Founder"
    value: "Ding Ning, assistant professor, Tsinghua University"
  - label: "Founded"
    value: "January 2026"
  - label: "Model"
    value: "Natura-1, 50 billion parameters"
  - label: "Controls"
    value: "Dexterous hands with 20 degrees of freedom"
  - label: "Reaction loop"
    value: "100 milliseconds"
sources:
  - https://www.prnewswire.com/news-releases/physical-ai-lab-nature-will-unveils-natura-1-as-first-general-foundational-model-for-the-physical-world-302906608.html
  - https://www.163.com/dy/article/L959HHLI0531M1CO.html
  - https://robottoday.com/suppliers-discovery/nature-will
  - https://humanoid.guide/nature-will-unveils-natura-1-robot-model-for-dexterous-hands/
  - https://www.bit.fan/en/news/list/nature-will-natura-1-dexterous-hands-zero-shot-robotics-920f4215-en-keyName-d8b0b898
  - https://techflowpost.substack.com/p/235
  - https://www.forbes.com/sites/johnkoetsier/2026/10/13/startup-releases-50-billion-parameter-physical-general-foundation-model-for-instant-robot-intelligence/
  - https://theroboradar.com/companies/nature-will
  - https://zhuanlan.zhihu.com/p/2032251845364728488
sponsored: false
---

A pair of robot hands wraps a wonton from start to finish. The clip lasts 72 seconds, runs at normal speed and has no cuts. It comes from Nature Will, a Beijing company that did not exist a year ago and that makes neither the hands nor the arms in the video. What it makes is the model that moves them.

That model, Natura-1, was released on 13 October 2026. It has made Nature Will one of the most closely watched young robotics companies in China, and one of the clearest examples of a new division of labour: some firms build the robot’s body, others only its skills.

## Who is behind it

Nature Will (自然意志 in Chinese) was founded in January 2026 by Ding Ning, an assistant professor in Tsinghua University’s Department of Electronic Engineering. The Chinese outlet Leiphone reported in April that IDG Capital, Zhen Fund and FreeS Fund had invested at a valuation of about 4 billion yuan. Ant Group and battery maker CATL became shareholders in July. The size of the rounds has not been disclosed.

For its international launch the company presented itself from San Francisco, where it has an office.

## What Natura-1 does

| | Natura-1 |
|---|---|
| Size | 50 billion parameters, mixture-of-experts design |
| Pretraining | More than 1 million hours of first-person human video |
| Second step | A limited amount of robot data (quantity not disclosed) |
| Input | Spoken or written instructions, camera images |
| Output | Movements for hands with 20 degrees of freedom |
| Reaction loop | 100 milliseconds |

The central idea is about data. Robots can only record experience in places where they already work, and there are few of them. People use their hands everywhere, all day. So Nature Will learns from footage filmed from the wearer’s point of view, some of it recorded by crowd-sourced contributors with head-mounted cameras in China and Southeast Asia, and works out the position of each hand in three dimensions.

This also explains the choice of five-finger hands over simple grippers. The closer the machine is to a human hand, the more directly human movements can be transferred to it. Chief technology officer Haozhan Li adds a second reason: hands already fit the tools that people have made for themselves.

## How good is it really?

Besides wontons, the demonstrations include making tea, preparing a yogurt bowl, packing a parcel, applying a phone screen protector and writing with a brush. These six long tasks received extra training. For the other results the company says it used one unchanged model.

In Nature Will’s own test of 12 skills, run on ROKAE arms with hands from Wuji Technology, Natura-1 scored 53.4. A version with memory and error correction reached 59.1. LatePost, which interviewed the team, describes these figures as success rates, so roughly four attempts in ten still fail.

Two comparison models scored 13.5 and 16.7, but only with grippers on a different robot. LatePost points out that one is an open model from last year and the other was not built for robots, so this is not an industry ranking.

A reporter from TechFlow who visited the lab saw a more ordinary picture. Asked to stack irregular blocks, the hand missed once and dropped a block, then changed its grip and tried again. The model runs on servers in the cloud, not on the robot.

## Why it matters

If one model can drive hands from different makers, robot hardware becomes easier to swap, much as phones from many brands run the same system. That would help the makers of arms and hands, and put pressure on humanoid companies that develop everything themselves.

For factories and restaurants it is too early. The team told TechFlow that it is concentrating on general ability and not yet on large-scale business. There are no published prices, customers or independent tests.

## What to watch

- **Outside tests.** Until other labs can try Natura-1, all numbers remain the company’s own.
- **The next model.** LatePost reports that Nature Will expects its data to grow to tens of millions of hours next year and hopes to release a new model.
- **The hands themselves.** Software can only be as reliable as the hardware. We look at that market in [Robot hands are becoming a product of their own](/news/dexterous-robot-hands-market-2026/).
