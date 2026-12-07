import { UjiQuestion } from '../models/study.models';
import { UJI_PAPERS } from './uji-papers.data';
import { UJI_QUESTIONS_2025 } from './uji-2025.data';
import { UJI_QUESTIONS_2024 } from './uji-2024.data';
import { UJI_QUESTIONS_2021_2022 } from './uji-2021-2022.data';
import { UJI_QUESTIONS_2017_2021 } from './uji-2017-2021.data';

export { UJI_PAPERS };

// Ordered newest exam paper first to match UJI_PAPERS dropdown order
const TRYOUT_2024 = UJI_QUESTIONS_2024.filter((q) => q.paperId === 'tryout-uas-2024');
const UAS_2024_2025 = UJI_QUESTIONS_2024.filter((q) => q.paperId === 'uas-2024-2025');
const UAS_2020_2021 = UJI_QUESTIONS_2017_2021.filter((q) => q.paperId === 'uas-2020-2021');
const UAS_2018_MEI = UJI_QUESTIONS_2017_2021.filter((q) => q.paperId === 'uas-2018-mei');
const UAS_2017_DES = UJI_QUESTIONS_2017_2021.filter((q) => q.paperId === 'uas-2017-des');

export const UJI_QUESTIONS: UjiQuestion[] = [
  ...UJI_QUESTIONS_2025,
  ...UAS_2024_2025,
  ...TRYOUT_2024,
  ...UJI_QUESTIONS_2021_2022,
  ...UAS_2020_2021,
  ...UAS_2018_MEI,
  ...UAS_2017_DES,
];
