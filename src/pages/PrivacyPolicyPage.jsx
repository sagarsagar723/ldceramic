import React from 'react';
import PageSEO from '../components/PageSEO';

export default function PrivacyPolicyPage({ lang }) {
  const isThai = lang === 'th';

  const sections = isThai
    ? [
        {
          h: '1. ภาพรวมและการปฏิบัติตามกฎหมาย PDPA ของประเทศไทย',
          p: 'LD CERAMIC Thailand ให้ความสำคัญกับความเป็นส่วนตัวของท่าน และปฏิบัติตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) อย่างเคร่งครัด นโยบายนี้อธิบายวิธีการเก็บรวบรวม ใช้ และคุ้มครองข้อมูลที่ท่านส่งผ่านเว็บไซต์ของเรา',
        },
        {
          h: '2. ข้อมูลที่เราเก็บรวบรวม',
          p: 'เราเก็บข้อมูลการติดต่อทางธุรกิจที่ท่านกรอกในแบบฟอร์มขอใบเสนอราคาหรือขอรับแคตตาล็อก (เช่น ชื่อ-นามสกุล ชื่อบริษัท/โครงการ เบอร์โทรศัพท์ LINE ID WhatsApp จังหวัดจัดส่ง และพื้นที่โดยประมาณ) รวมถึงค่าภาษาที่เลือกไว้ในเบราว์เซอร์ (localStorage: ld_ceramic_lang)',
        },
        {
          h: '3. วัตถุประสงค์ในการใช้ข้อมูล',
          p: 'เราใช้ข้อมูลของท่านเพื่อจัดทำใบเสนอราคาขายส่ง สำรองล็อตสินค้า ประสานงานจัดส่งสินค้าทั่วประเทศไทย ออกใบกำกับภาษี และให้บริการลูกค้า B2B เท่านั้น เราไม่จำหน่ายหรือส่งต่อข้อมูลของท่านแก่บุคคลภายนอก',
        },
        {
          h: '4. สิทธิของเจ้าของข้อมูลและการติดต่อ',
          p: 'ท่านสามารถขอเข้าถึง แก้ไข หรือลบข้อมูลส่วนบุคคลของท่านได้ตลอดเวลา โดยติดต่อ contact@ldceramic.com หรือโทร +66 91-737-3970 (147/19 หมู่ 2 ต.ผาเกลือ อ.บางละมุง จ.ชลบุรี ประเทศไทย)',
        },
      ]
    : [
        {
          h: '1. Overview & Thailand PDPA Compliance',
          p: 'LD CERAMIC Thailand respects your privacy and complies with Thailand’s Personal Data Protection Act B.E. 2562 (PDPA). This policy explains how we collect, use, and protect business and contact information submitted through our website.',
        },
        {
          h: '2. Information We Collect',
          p: 'We collect business contact details submitted in wholesale quote or catalogue requests (name, company/project name, phone number, LINE ID, WhatsApp, delivery province, and estimated area), as well as your browser language preference stored locally (ld_ceramic_lang).',
        },
        {
          h: '3. How We Use Your Information',
          p: 'We use your information strictly to prepare wholesale quotations, reserve tile batches, coordinate warehouse dispatches across Thailand, issue official VAT tax invoices, and provide B2B customer support. We never sell or rent your data to third parties.',
        },
        {
          h: '4. Data Retention & Your Rights',
          p: 'Under the PDPA, you may request access, correction, or deletion of your personal data at any time by contacting contact@ldceramic.com or calling +66 91-737-3970 (147/19 Moo 2, Pha Kluea Subdistrict, Bang Lamung District, Chonburi Province, Thailand).',
        },
      ];

  return (
    <>
      <PageSEO
        title={isThai ? 'นโยบายความเป็นส่วนตัว (PDPA) | LD CERAMIC Thailand' : 'Privacy Policy (Thailand PDPA) | LD CERAMIC Thailand'}
        description="Privacy Policy and Thailand Personal Data Protection Act (PDPA) compliance notice for LD CERAMIC wholesale inquiries and website visitors."
        keywords="LD Ceramic privacy policy, Thailand PDPA, ceramic wholesale data protection"
      />
      <section className="bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
            {isThai ? 'นโยบายและข้อกำหนดทางกฎหมาย' : 'LEGAL & COMPLIANCE'}
          </p>
          <h1 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
            {isThai ? 'นโยบายความเป็นส่วนตัว (PDPA)' : 'Privacy Policy'}
          </h1>
          <p className="mt-2 text-xs text-[#786D61]">
            {isThai ? 'อัปเดตล่าสุด: ธันวาคม 2026' : 'Last updated: December 2026'}
          </p>

          <div className="mt-8 space-y-8 rounded-2xl border border-[#E5DFD5] bg-white p-6 text-sm leading-relaxed text-[#4A433B] sm:p-10">
            {sections.map((sec) => (
              <div key={sec.h}>
                <h2 className="font-editorial text-2xl font-semibold text-[#1A1816]">{sec.h}</h2>
                <p className="mt-2">{sec.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
