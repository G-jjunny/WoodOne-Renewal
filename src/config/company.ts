/** 회사 정보. 화면과 구조화 데이터(JSON-LD)가 함께 사용한다. */
export const company = {
  name: '우드원',
  nameEn: 'WoodOne',
  description:
    '우드원은 1996년 설립된 원목마루 전문 기업으로, 이탈리아 Ideal Legno와 Green Forest 원목마루를 수입·유통합니다.',
  foundingYear: '1996',
  ceo: '정병훈',
  businessNumber: '215-08-88208',
  tel: '02-547-8165',
  fax: '02-547-8164',
  email: 'woodone@naver.com',
  address: {
    region: '서울특별시',
    locality: '강남구',
    street: '논현로128길 22-4 세은빌딩 5층',
  },
} as const;
