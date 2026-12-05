import React from 'react';
import PageSEO from '../components/PageSEO';

export default function TermsPage({ lang }) {
  const isThai = lang === 'th';

  const sections = isThai
    ? [
        {
          h: '1. ใบเสนอราคาขายส่งและการสำรองสต็อก',
          p: 'ใบเสนอราคาจาก LD CERAMIC Thailand มีอายุ 14 วันนับจากวันที่ออกเอกสาร เว้นแต่จะระบุไว้เป็นอย่างอื่น การสำรองสต็อกและล็อตเฉดสีจะสมบูรณ์เมื่อยืนยันคำสั่งซื้อและชำระเงินมัดจำเรียบร้อยแล้ว',
        },
        {
          h: '2. ปริมาณสั่งซื้อขั้นต่ำ (MOQ) และบรรจุภัณฑ์',
          p: 'คำสั่งซื้อราคาขายส่งจากคลังสินค้าในประเทศไทยเริ่มต้นที่ 1 พาเลทเต็ม (28.8 ถึง 64.8 ตร.ม. ขึ้นอยู่กับขนาดกระเบื้อง: 600×1200, 600×600, 300×600, 300×450 มม.) และรองรับการสั่งซื้อแบบเต็มตู้คอนเทนเนอร์ (FCL)',
        },
        {
          h: '3. การตรวจสอบเฉดสีและคุณภาพก่อนติดตั้ง',
          p: 'กระเบื้องเซรามิกและพอร์ซเลนเป็นผลิตภัณฑ์จากแร่ธรรมชาติที่ผ่านการเผา ผู้ซื้อและผู้รับเหมาต้องตรวจสอบรหัสเฉดสี ขนาด (Caliber) และสภาพผิวกระเบื้องก่อนการปูติดตั้งทุกครั้ง ทางบริษัทขอสงวนสิทธิ์ไม่รับเคลมหลังจากติดตั้งหรือยาแนวแล้ว',
        },
        {
          h: '4. การจัดส่งทั่วประเทศไทยและการลงสินค้าหน้างาน',
          p: 'พื้นที่ชลบุรี (EEC) และกรุงเทพฯ–ปริมณฑล จัดส่งภายใน 24 ชั่วโมง และต่างจังหวัดภายใน 24–72 ชั่วโมง ลูกค้าต้องเตรียมพื้นที่เข้า-ออกสำหรับรถบรรทุก/รถเฮี๊ยบให้สะดวก และตรวจรับลงนามในใบส่งสินค้าเมื่อเสร็จสิ้นการขนถ่าย',
        },
        {
          h: '5. กฎหมายที่ใช้บังคับและการติดต่อ',
          p: 'ข้อกำหนดเหล่านี้อยู่ภายใต้กฎหมายแห่งราชอาณาจักรไทย สอบถามข้อมูลเพิ่มเติมได้ที่ contact@ldceramic.com หรือโทร +66 91-737-3970',
        },
      ]
    : [
        {
          h: '1. Wholesale Quotations & Stock Reservation',
          p: 'All quotations issued by LD CERAMIC Thailand are valid for 14 calendar days unless otherwise specified on your Proforma Invoice. Stock and specific kiln shade batches are reserved only upon order confirmation and deposit receipt.',
        },
        {
          h: '2. Minimum Order Quantity (MOQ) & Packaging',
          p: 'Standard wholesale orders from our Thailand warehouse start from 1 full pallet (28.8 m² to 64.8 m² depending on tile format: 600×1200mm, 600×600mm, 300×600mm, or 300×450mm). Full Container Load (FCL) factory-direct orders are also available.',
        },
        {
          h: '3. Shade, Caliber & Pre-Installation Inspection',
          p: 'Ceramic and porcelain tiles are fired natural mineral products subject to minor tonal variation. Buyers and site contractors must inspect shade codes, calibers, and surface quality prior to installation. Claims cannot be accepted once tiles have been fixed with adhesive or grouted.',
        },
        {
          h: '4. Delivery Across Thailand & Site Unloading',
          p: 'Dispatches in Chonburi (EEC), Bangkok, and surrounding provinces typically occur within 24 hours; upcountry deliveries take 24–72 hours. Customers must ensure unobstructed truck/crane access at the delivery site and sign the delivery note upon unloading.',
        },
        {
          h: '5. Governing Law & Contact',
          p: 'These terms are governed by the laws of the Kingdom of Thailand. For B2B inquiries or order support, contact contact@ldceramic.com or +66 91-737-3970.',
        },
      ];

  return (
    <>
      <PageSEO
        title={isThai ? 'ข้อกำหนดและเงื่อนไขการขายส่ง | LD CERAMIC Thailand' : 'Terms & Conditions | LD CERAMIC Thailand'}
        description="Wholesale trade terms, quotation validity, pallet/container MOQ, batch shade matching, and nationwide Thailand delivery conditions for LD CERAMIC."
        keywords="LD Ceramic terms and conditions, wholesale tile terms Thailand, porcelain delivery policy Chonburi Bangkok"
      />
      <section className="bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
            {isThai ? 'ข้อตกลงการค้าขายส่ง B2B' : 'WHOLESALE TRADE TERMS'}
          </p>
          <h1 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
            {isThai ? 'ข้อกำหนดและเงื่อนไข (Terms & Conditions)' : 'Terms & Conditions'}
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
