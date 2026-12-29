import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

const products = defineCollection({
  loader: file('src/content/products.json'),
  schema: ({ image }) =>
    z.object({
      brand: z.literal('Green Forest'),
      /** 분류용 폭 라인(mm). 실제 폭과 다를 수 있으므로 치수는 spec을 쓴다. */
      line: z.number().int().positive(),
      /** 수종 (Oak, Walnut 등) */
      species: z.string().min(1),
      color: z.string().min(1),
      /** 규격 원문: 두께x폭x길이(mm) */
      spec: z.string().min(1),
      /** 헤링본/쉐브론 등 시공 특성 */
      installation: z.string().optional(),
      image: image(),
    }),
});

export const collections = { products };
