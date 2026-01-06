
import { Store } from './types';

/**
 * دليلك لإضافة متاجر جديدة:
 * 1. انسخ أحد الكائنات الموجودة بالأسفل.
 * 2. قم بتغيير البيانات (الاسم، الحي، المدينة، ورابط جوجل مابس).
 * 3. تأكد من إضافة فاصلة (,) بين كل متجر وآخر.
 */

export const STORES_LIST: Store[] = [
  {
    id: '1',
    name: 'متجر الوفاء المركزي',
    neighborhood: 'حي الياسمين',
    city: 'الرياض',
    addressDetails: 'طريق الملك عبدالعزيز، بجانب الصيدلية',
    googleMapsUrl: 'https://maps.google.com/?q=24.8155,46.6433'
  },
  {
    id: '2',
    name: 'سوبر ماركت السعادة',
    neighborhood: 'حي الملقا',
    city: 'الرياض',
    addressDetails: 'شارع أنس بن مالك',
    googleMapsUrl: 'https://maps.google.com/?q=24.8000,46.6100'
  },
  {
    id: '3',
    name: 'مركز النور التجاري',
    neighborhood: 'حي الشاطئ',
    city: 'جدة',
    addressDetails: 'بالقرب من الكورنيش',
    googleMapsUrl: 'https://maps.google.com/?q=21.5833,39.1167'
  },
  {
    id: '4',
    name: 'تموينات الخير',
    neighborhood: 'حي الروضة',
    city: 'جدة',
    addressDetails: 'شارع الأمير سلطان',
    googleMapsUrl: 'https://maps.google.com/?q=21.5433,39.1729'
  },
  {
    id: '5',
    name: 'أسواق المدينة',
    neighborhood: 'حي العليا',
    city: 'الرياض',
    addressDetails: 'خلف برج المملكة',
    googleMapsUrl: 'https://maps.google.com/?q=24.7117,46.6744'
  },
  {
    id: '6',
    name: 'بقالة الهناء',
    neighborhood: 'حي الحمراء',
    city: 'الدمام',
    addressDetails: 'طريق الخليج',
    googleMapsUrl: 'https://maps.google.com/?q=26.4333,50.1000'
  },
  {
    id: '7',
    name: 'مجمع الفلاح',
    neighborhood: 'حي الياسمين',
    city: 'الرياض',
    addressDetails: 'تقاطع طريق الثمامة',
    googleMapsUrl: 'https://maps.google.com/?q=24.8255,46.6533'
  }
];
