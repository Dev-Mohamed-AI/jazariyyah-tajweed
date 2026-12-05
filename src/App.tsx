import React, { useEffect, useRef, useState } from 'react';
import { Caption, Closing, Figure, FileCard, Group, Header } from '@instinct/files';
import { clips } from './audio';

function useClipUrl(id: string) {
    const [url, setUrl] = useState<string>('');
    useEffect(() => {
        const raw = clips[id];
        if (!raw) return;
        const b64 = raw.split(',')[1];
        const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
        const objectUrl = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
        setUrl(objectUrl);
        return () => URL.revokeObjectURL(objectUrl);
    }, [id]);
    return url;
}

import jawfAlif from './photos/jawf-alif.jpg';
import jawfWaw from './photos/jawf-waw.jpg';
import jawfYa from './photos/jawf-ya.jpg';
import halqHamza from './photos/halq-hamza.jpg';
import halqHa from './photos/halq-ha.jpg';
import halqAin from './photos/halq-ain.jpg';
import halqHaa from './photos/halq-haa.jpg';
import halqGhain from './photos/halq-ghain.jpg';
import halqKha from './photos/halq-kha.jpg';
import lisanQaf from './photos/lisan-qaf.jpg';
import lisanKaf from './photos/lisan-kaf.jpg';
import lisanJeem from './photos/lisan-jeem.jpg';
import lisanSheen from './photos/lisan-sheen.jpg';
import lisanYa from './photos/lisan-ya.jpg';
import lisanDaad from './photos/lisan-daad.jpg';
import lisanLam from './photos/lisan-lam.jpg';
import lisanLam2 from './photos/lisan-lam2.jpg';
import lisanNun from './photos/lisan-nun.jpg';
import lisanRa from './photos/lisan-ra.jpg';
import lisanRa3 from './photos/lisan-ra3.jpg';
import tipTa from './photos/tip-ta.jpg';
import tipDal from './photos/tip-dal.jpg';
import tipSaad from './photos/tip-saad.jpg';
import tipSeen from './photos/tip-seen.jpg';
import tipZha from './photos/tip-zha.jpg';
import tipDhal from './photos/tip-dhal.jpg';
import shafaFa from './photos/shafa-fa.jpg';
import shafaWaw from './photos/shafa-waw.jpg';
import shafaBa from './photos/shafa-ba.jpg';
import shafaMim from './photos/shafa-mim.jpg';
import shafaMim2 from './photos/shafa-mim2.jpg';
import ghunnaImg from './photos/ghunna.jpg';
import sifatHams from './photos/sifat-hams.jpg';
import sifatJahr from './photos/sifat-jahr.jpg';
import sifatShidda from './photos/sifat-shidda.jpg';
import sifatRakhawa from './photos/sifat-rakhawa.jpg';
import sifatBayniyya from './photos/sifat-bayniyya.jpg';
import sifatIstila from './photos/sifat-istila.jpg';
import sifatIstifal from './photos/sifat-istifal.jpg';
import sifatItbaq from './photos/sifat-itbaq.jpg';
import sifatInfitah from './photos/sifat-infitah.jpg';
import sifatIdhlaq from './photos/sifat-idhlaq.jpg';
import sifatIsmat from './photos/sifat-ismat.jpg';
import sifatSafeer from './photos/sifat-safeer.jpg';
import sifatQalqala from './photos/sifat-qalqala.jpg';
import sifatLeen from './photos/sifat-leen.jpg';
import sifatInhiraf from './photos/sifat-inhiraf.jpg';
import sifatTakreer from './photos/sifat-takreer.jpg';
import sifatTafashshi from './photos/sifat-tafashshi.jpg';
import sifatIstitala from './photos/sifat-istitala.jpg';
import sifatGhunna2 from './photos/sifat-ghunna2.jpg';
import tajweedHukm from './photos/tajweed-hukm.jpg';
import tajweedJali from './photos/tajweed-jali.jpg';
import tajweedKhafi from './photos/tajweed-khafi.jpg';
import tajweedNaql from './photos/tajweed-naql.jpg';
import tajweedMarahil from './photos/tajweed-marahil.jpg';
import tajweed2Isnad from './photos/tajweed2-isnad.jpg';
import tajweed2Ijazah from './photos/tajweed2-ijazah.jpg';
import tajweed2Book from './photos/tajweed2-book.jpg';
import tajweed2Speeds from './photos/tajweed2-speeds.jpg';
import tajweed2Raa from './photos/tajweed2-raa.jpg';
import rTaf3 from './photos/r-taf3.jpg';
import rTaf456 from './photos/r-taf456.jpg';
import rTaf78 from './photos/r-taf78.jpg';
import rTarq34 from './photos/r-tarq34.jpg';
import rTakrir from './photos/r-takrir.jpg';
import lamHukm from './photos/lam-hukm.jpg';
import lamTongue from './photos/lam-tongue.jpg';
import khatmHaqq from './photos/khatm-haqq.jpg';
import khatmMustaq from './photos/khatm-mustaq.jpg';
import khatmQaida from './photos/khatm-qaida.jpg';
import khatmTakalluf from './photos/khatm-takalluf.jpg';
import khatmRiyada from './photos/khatm-riyada.jpg';
import maqMawdoo from './photos/maq-mawdoo.jpg';
import maqMukh from './photos/maq-mukh.jpg';
import maqTaqatu from './photos/maq-taqatu.jpg';
import maqMadd from './photos/maq-madd.jpg';
import maqAlhan from './photos/maq-alhan.jpg';
import maqKitab from './photos/maq-kitab.jpg';
import maqMazura from './photos/maq-mazura.jpg';
import maqMukh13 from './photos/maq-mukh13.jpg';
import maqMukh79 from './photos/maq-mukh79.jpg';
import maqMukh1011 from './photos/maq-mukh1011.jpg';
import asnSabaa from './photos/asn-sabaa.jpg';
import asnAzmina from './photos/asn-azmina.jpg';
import asnMizan from './photos/asn-mizan.jpg';
import asnAthar from './photos/asn-athar.jpg';
import asnAsnaf from './photos/asn-asnaf.jpg';
import asnMaqam from './photos/asn-maqam.jpg';
import asnShir from './photos/asn-shir.jpg';
import asnManaa from './photos/asn-manaa.jpg';
import tfLahja from './photos/tf-lahja.jpg';
import tfTarqiq from './photos/tf-tarqiq.jpg';
import tfTafkhim from './photos/tf-tafkhim.jpg';
import tfHaikal from './photos/tf-haikal.jpg';
import tfAlifMarqaq from './photos/tf-alifmarqaq.jpg';
import tfAlifMuf from './photos/tf-alifmuf.jpg';
import tfAthar from './photos/tf-athar.jpg';
import tnShade from './photos/ep28-shade.jpg';
import tnBaa from './photos/ep28-baa.jpg';
import tnJeem from './photos/ep28-jeem.jpg';
import tnJeemR from './photos/ep28-jeemR.jpg';
import tnBaaSakin from './photos/ep28-baasakin.jpg';
import tnArd from './photos/ep28-ard.jpg';
import tnHarka from './photos/ep28-harka.jpg';
import tnQadQamat from './photos/ep28-qadqamat.jpg';
import rJumal from './photos/ep29-jumal.jpg';
import rTarqiq from './photos/ep29-tarqiq.jpg';
import rFirq from './photos/ep29-firq.jpg';
import rSabia from './photos/ep29-sabia.jpg';
import rFarun from './photos/ep29-farun.jpg';
import rMisr from './photos/ep29-misr.jpg';

type Letter = {
    id: string;
    glyph: string;
    name: string;
    verse: string;
    part: string;
    note: string;
    img: string[];
    alt: string;
    episode: number;
};

type SubGroup = {
    id: string;
    title: string;
    letters: Letter[];
};

type MakhrajGroup = {
    id: string;
    title: string;
    note: string;
    subs: SubGroup[];
};

const groups: MakhrajGroup[] = [
    {
        id: 'jawf',
        title: 'الجوف',
        note: 'الجوف هو الفراغ الذي يملأ الحلق والفم، ويخرج منه حروف المد الثلاثة.',
        subs: [
            {
                id: 'jawf-main',
                title: 'حروف المد',
                letters: [
                    { id: 'alif', glyph: 'ا', name: 'الألف المدّية', verse: 'لِلْجَوْفِ أَلِفٌ وَأُخْتَاهَا وَهِيَ حُرُوفُ مَدٍّ لِلْهَوَاءِ تَنْتَهِي', part: 'لِلْجَوْفِ أَلِفٌ', note: 'تخرج بانفتاح الفم ويكون اللسان في وضع الراحة.', img: [jawfAlif], alt: 'لوحة الدرس: مخرج الألف المدية من الجوف', episode: 7 },
                    { id: 'waw', glyph: 'و', name: 'الواو المدّية', verse: 'لِلْجَوْفِ أَلِفٌ وَأُخْتَاهَا وَهِيَ حُرُوفُ مَدٍّ لِلْهَوَاءِ تَنْتَهِي', part: 'وَأُخْتَاهَا', note: 'تخرج بانضمام الشفتين إلى الأمام.', img: [jawfWaw], alt: 'لوحة الدرس: مخرج الواو المدية من الجوف', episode: 7 },
                    { id: 'yamadd', glyph: 'ي', name: 'الياء المدّية', verse: 'لِلْجَوْفِ أَلِفٌ وَأُخْتَاهَا وَهِيَ حُرُوفُ مَدٍّ لِلْهَوَاءِ تَنْتَهِي', part: 'وَأُخْتَاهَا', note: 'تخرج واللسان في وضع الراحة.', img: [jawfYa], alt: 'لوحة الدرس: مخرج الياء المدية من الجوف', episode: 7 },
                ],
            },
        ],
    },
    {
        id: 'halq',
        title: 'الحلق',
        note: 'من الحلق ستة حروف: الهمزة والهاء من أقصاه، والعين والحاء من وسطه، والغين والخاء من أدناه.',
        subs: [
            {
                id: 'halq-aqsa',
                title: 'أقصى الحلق',
                letters: [
                    { id: 'hamza', glyph: 'ء', name: 'الهمزة', verse: 'ثُمَّ لِأَقْصَى الْحَلْقِ هَمْزًا هَاءْ', part: 'هَمْزًا', note: 'منطقة الأوتار الصوتية، وينقفل المخرج تمامًا.', img: [halqHamza], alt: 'لوحة الدرس: أقصى الحلق مخرج الهمزة', episode: 7 },
                    { id: 'ha', glyph: 'ه', name: 'الهاء', verse: 'ثُمَّ لِأَقْصَى الْحَلْقِ هَمْزًا هَاءْ', part: 'هَاءْ', note: 'يباعد الوترين الصوتيين فيتدفق الهواء.', img: [halqHa], alt: 'لوحة الدرس: مخرج الهاء من أقصى الحلق', episode: 7 },
                ],
            },
            {
                id: 'halq-wasat',
                title: 'وسط الحلق',
                letters: [
                    { id: 'ain', glyph: 'ع', name: 'العين', verse: 'وَمِنْ وَسَطِهِ فَعَيْنٌ حَاءْ', part: 'فَعَيْنٌ', note: 'منطقة لسان المزمار.', img: [halqAin], alt: 'لوحة الدرس: مخرج العين من وسط الحلق', episode: 8 },
                    { id: 'haa', glyph: 'ح', name: 'الحاء', verse: 'وَمِنْ وَسَطِهِ فَعَيْنٌ حَاءْ', part: 'حَاءْ', note: 'من المكان ذاته، ولكن أوسع قليلًا.', img: [halqHaa], alt: 'لوحة الدرس: مخرج الحاء من وسط الحلق', episode: 8 },
                ],
            },
            {
                id: 'halq-adna',
                title: 'أدنى الحلق',
                letters: [
                    { id: 'ghain', glyph: 'غ', name: 'الغين', verse: 'أَدْنَاهُ غَيْنٌ خَاؤُهَا', part: 'غَيْنٌ', note: 'بين جذر اللسان والحنك اللحمي، والمخرج مفتوح.', img: [halqGhain], alt: 'لوحة الدرس: مخرج الغين من أدنى الحلق', episode: 8 },
                    { id: 'kha', glyph: 'خ', name: 'الخاء', verse: 'أَدْنَاهُ غَيْنٌ خَاؤُهَا', part: 'خَاؤُهَا', note: 'أعلى بقليل من الغين، مع الحنك اللحمي.', img: [halqKha], alt: 'لوحة الدرس: مخرج الخاء من أدنى الحلق', episode: 8 },
                ],
            },
        ],
    },
    {
        id: 'lisan',
        title: 'اللسان',
        note: 'أكثر المخارج حروفًا: من أقصاه ووسطه وحافته وطرفه.',
        subs: [
            {
                id: 'lisan-aqsa',
                title: 'أقصى اللسان',
                letters: [
                    { id: 'qaf', glyph: 'ق', name: 'القاف', verse: 'وَالْقَافُ أَقْصَى اللِّسَانِ فَوْقُ ثُمَّ الْكَافُ أَسْفَلُ', part: 'وَالْقَافُ أَقْصَى اللِّسَانِ فَوْقُ', note: 'مع ما يحاذيه من الحنك اللحمي.', img: [lisanQaf], alt: 'لوحة الدرس: مخرج القاف من أقصى اللسان', episode: 8 },
                    { id: 'kaf', glyph: 'ك', name: 'الكاف', verse: 'وَالْقَافُ أَقْصَى اللِّسَانِ فَوْقُ ثُمَّ الْكَافُ أَسْفَلُ', part: 'ثُمَّ الْكَافُ أَسْفَلُ', note: 'مع الحنك اللحمي والعظمي، أقرب من القاف.', img: [lisanKaf], alt: 'لوحة الدرس: مخرج الكاف', episode: 8 },
                ],
            },
            {
                id: 'lisan-wasat',
                title: 'وسط اللسان',
                letters: [
                    { id: 'jeem', glyph: 'ج', name: 'الجيم', verse: 'وَالْوَسْطُ فَجِيمُ الشِّينِ يَا', part: 'فَجِيمُ', note: 'مع وسط الحنك الأعلى، والمخرج مقفول تمامًا.', img: [lisanJeem], alt: 'لوحة الدرس: مخرج الجيم من وسط اللسان', episode: 8 },
                    { id: 'sheen', glyph: 'ش', name: 'الشين', verse: 'وَالْوَسْطُ فَجِيمُ الشِّينِ يَا', part: 'الشِّينِ', note: 'مع وسط الحنك الأعلى، ويبقى المخرج مفتوحًا.', img: [lisanSheen], alt: 'لوحة الدرس: مخرج الشين من وسط اللسان', episode: 8 },
                    { id: 'ya', glyph: 'ي', name: 'الياء غير المدّية', verse: 'وَالْوَسْطُ فَجِيمُ الشِّينِ يَا', part: 'يَا', note: 'يرتفع وسط اللسان ويتضيق المخرج.', img: [lisanYa], alt: 'لوحة الدرس: مخرج الياء غير المدية', episode: 8 },
                ],
            },
            {
                id: 'lisan-hafa',
                title: 'حافة اللسان',
                letters: [
                    { id: 'daad', glyph: 'ض', name: 'الضاد', verse: 'وَالضَّادُ مِنْ حَافَتِهِ إِذْ وَلِيَا الْأَضْرَاسَ مِنْ أَيْسَرَ أَوْ يُمْنَاهَا', part: 'وَالضَّادُ مِنْ حَافَتِهِ', note: 'من إحدى الجهتين أو منهما معًا، مع ما يحاذيها من الأضراس العليا.', img: [lisanDaad], alt: 'لوحة الدرس: مخرج الضاد من حافة اللسان', episode: 8 },
                    { id: 'lam', glyph: 'ل', name: 'اللام', verse: 'وَاللَّامُ أَدْنَاهَا لِمُنْتَهَاهَا', part: 'وَاللَّامُ أَدْنَاهَا', note: 'من أدنى حافتي اللسان إلى منتهى طرفه، مع ما يحاذيهما من الحنك الأعلى.', img: [lisanLam, lisanLam2], alt: 'لوحة الدرس: مخرج اللام وشكل اللسان في اللام المفخمة والمرققة', episode: 9 },
                ],
            },
            {
                id: 'lisan-taraf',
                title: 'طرف اللسان',
                letters: [
                    { id: 'nun', glyph: 'ن', name: 'النون', verse: 'وَالنُّونُ مِنْ طَرَفِهِ تَحْتُ اجْعَلُوا وَالرَّاءَ يُدَانِيهِ لِظَهْرٍ أَدْخِلُوا', part: 'وَالنُّونُ مِنْ طَرَفِهِ تَحْتُ', note: 'من طرف اللسان مع ما يحاذيه من اللثة، تحت مخرج اللام بقليل، ويصاحبها غنة من الخيشوم.', img: [lisanNun], alt: 'لوحة الدرس: مخرج النون من طرف اللسان', episode: 9 },
                    { id: 'ra', glyph: 'ر', name: 'الراء', verse: 'وَالنُّونُ مِنْ طَرَفِهِ تَحْتُ اجْعَلُوا وَالرَّاءَ يُدَانِيهِ لِظَهْرٍ أَدْخِلُوا', part: 'وَالرَّاءَ يُدَانِيهِ لِظَهْرٍ', note: 'من طرف اللسان مع ما يحاذيه من اللثة، قريبًا من مخرج النون، وتبقى فجوة يمر منها جزء الصوت.', img: [lisanRa, lisanRa3], alt: 'لوحة الدرس: مخرج الراء والفجوة التي يمر منها جزء الصوت', episode: 9 },
                    { id: 'ta', glyph: 'ط', name: 'الطاء', verse: 'وَالطَّاءُ وَالدَّالُ وَتَا مِنْهُ وَمِنْ عُلْيَا الثَّنَايَا', part: 'وَالطَّاءُ', note: 'من طرف اللسان مع أصول الثنايا العليا، ويرتفع أقصى اللسان.', img: [tipTa], alt: 'لوحة الدرس: مخرج الطاء', episode: 10 },
                    { id: 'dal', glyph: 'د', name: 'الدال', verse: 'وَالطَّاءُ وَالدَّالُ وَتَا مِنْهُ وَمِنْ عُلْيَا الثَّنَايَا', part: 'وَالدَّالُ', note: 'من المكان نفسه، دون ارتفاع لأقصى اللسان.', img: [tipDal], alt: 'لوحة الدرس: مخرج الدال والتاء', episode: 10 },
                    { id: 'taa', glyph: 'ت', name: 'التاء', verse: 'وَالطَّاءُ وَالدَّالُ وَتَا مِنْهُ وَمِنْ عُلْيَا الثَّنَايَا', part: 'وَتَا', note: 'من المكان نفسه، دون ارتفاع لأقصى اللسان.', img: [tipDal], alt: 'لوحة الدرس: مخرج الدال والتاء', episode: 10 },
                    { id: 'saad', glyph: 'ص', name: 'الصاد', verse: 'وَالصَّفِيرُ مُسْتَكِنٌ مِنْهُ وَمِنْ فَوْقِ الثَّنَايَا السُّفْلَى', part: 'وَالصَّفِيرُ مُسْتَكِنٌ', note: 'رأس اللسان على أسفل الصفحة الداخلية للثنايا السفلى، ويرتفع أقصى اللسان، ويخرج الصوت مارًّا بين الثنايا العليا والسفلى.', img: [tipSaad], alt: 'لوحة الدرس: مخرج الصاد', episode: 10 },
                    { id: 'seen', glyph: 'س', name: 'السين', verse: 'وَالصَّفِيرُ مُسْتَكِنٌ مِنْهُ وَمِنْ فَوْقِ الثَّنَايَا السُّفْلَى', part: 'وَالصَّفِيرُ مُسْتَكِنٌ', note: 'من المكان نفسه، دون ارتفاع لأقصى اللسان.', img: [tipSeen], alt: 'لوحة الدرس: مخرج السين والزاي', episode: 10 },
                    { id: 'zay', glyph: 'ز', name: 'الزاي', verse: 'وَالصَّفِيرُ مُسْتَكِنٌ مِنْهُ وَمِنْ فَوْقِ الثَّنَايَا السُّفْلَى', part: 'وَالصَّفِيرُ مُسْتَكِنٌ', note: 'من المكان نفسه، دون ارتفاع لأقصى اللسان.', img: [tipSeen], alt: 'لوحة الدرس: مخرج السين والزاي', episode: 10 },
                    { id: 'zha', glyph: 'ظ', name: 'الظاء', verse: 'وَالظَّاءُ وَالذَّالُ وَثَا لِلْعُلْيَا مِنْ طَرَفَيْهِمَا', part: 'وَالظَّاءُ', note: 'من طرف اللسان مع أطراف الثنايا العليا، ويرتفع أقصى اللسان.', img: [tipZha], alt: 'لوحة الدرس: مخرج الظاء', episode: 10 },
                    { id: 'dhal', glyph: 'ذ', name: 'الذال', verse: 'وَالظَّاءُ وَالذَّالُ وَثَا لِلْعُلْيَا مِنْ طَرَفَيْهِمَا', part: 'وَالذَّالُ', note: 'من المكان نفسه، دون ارتفاع لأقصى اللسان.', img: [tipDhal], alt: 'لوحة الدرس: مخرج الذال والثاء', episode: 10 },
                    { id: 'tha', glyph: 'ث', name: 'الثاء', verse: 'وَالظَّاءُ وَالذَّالُ وَثَا لِلْعُلْيَا مِنْ طَرَفَيْهِمَا', part: 'وَثَا', note: 'من المكان نفسه، دون ارتفاع لأقصى اللسان.', img: [tipDhal], alt: 'لوحة الدرس: مخرج الذال والثاء', episode: 10 },
                ],
            },
        ],
    },
    {
        id: 'shafatain',
        title: 'الشفتان',
        note: 'من الشفتين أربعة حروف: الفاء من باطن الشفة السفلى، والواو والباء والميم من الشفتين.',
        subs: [
            {
                id: 'shafa-main',
                title: 'الشفتان',
                letters: [
                    { id: 'fa', glyph: 'ف', name: 'الفاء', verse: 'وَمِنْ بَطْنِ الشَّفَهْ فَالْفَا مَعَ أَطْرَافِ الثَّنَايَا الْمُشْرِفَهْ', part: 'فَالْفَا مَعَ أَطْرَافِ الثَّنَايَا الْمُشْرِفَهْ', note: 'من باطن الشفة السفلى مع أطراف الثنايا العليا.', img: [shafaFa], alt: 'لوحة الدرس: مخرج الفاء', episode: 10 },
                    { id: 'waw2', glyph: 'و', name: 'الواو غير المدّية', verse: 'لِلشَّفَتَيْنِ الْوَاوُ بَاءُ مِيمْ', part: 'الْوَاوُ', note: 'بانضمام الشفتين إلى الأمام، مع ارتفاع أقصى اللسان من غير تقعر لوسطه.', img: [shafaWaw], alt: 'لوحة الدرس: مخرج الواو غير المدية', episode: 10 },
                    { id: 'ba', glyph: 'ب', name: 'الباء', verse: 'لِلشَّفَتَيْنِ الْوَاوُ بَاءُ مِيمْ', part: 'بَاءُ', note: 'بانطباق الشفتين على بعضهما.', img: [shafaBa], alt: 'لوحة الدرس: مخرج الباء', episode: 10 },
                    { id: 'mim', glyph: 'م', name: 'الميم', verse: 'لِلشَّفَتَيْنِ الْوَاوُ بَاءُ مِيمْ', part: 'مِيمْ', note: 'بانطباق الشفتين، ويصاحبها غنة من الخيشوم.', img: [shafaMim, shafaMim2], alt: 'لوحة الدرس: مخرج الميم والغنة المصاحبة لها', episode: 10 },
                ],
            },
        ],
    },
    {
        id: 'khaishoum',
        title: 'الخيشوم',
        note: 'الغنة صوت يخرج من الخيشوم، وهي النصف المكمل للنون والميم: حرف من حيث كونها جزءًا منهما، وصفة من حيث طول زمنها وقصره.',
        subs: [
            {
                id: 'khaishoum-main',
                title: 'الغنة',
                letters: [
                    { id: 'ghunna', glyph: 'غن', name: 'الغنّة', verse: 'وَغُنَّةٌ مَخْرَجُهَا الْخَيْشُومْ', part: 'وَغُنَّةٌ مَخْرَجُهَا الْخَيْشُومْ', note: 'صوت يخرج من الخيشوم، وهي النصف المكمل للنون والميم.', img: [ghunnaImg], alt: 'لوحة الدرس: مخرج الغنة من الخيشوم', episode: 10 },
                ],
            },
        ],
    },
    {
        id: 'sifat',
        title: 'صفات الحروف',
        note: 'من شرح الشيخ أيمن سويد لباب صفات الحروف (الحلقات 11 إلى 18)، بترتيب المقدمة الجزرية: الصفات المتضادة ثم الصفات التي لا ضد لها. كل صفة بتعريف الشيخ ولوحته وصوته.',
        subs: [
            {
                id: 'sifat-modaada',
                title: 'الصفات المتضادة',
                letters: [
                    { id: 'hams', glyph: 'همس', name: 'الهمس', verse: 'مَهْمُوسُهَا فَحَثَّهُ شَخْصٌ سَكَتْ', part: 'مَهْمُوسُهَا فَحَثَّهُ شَخْصٌ سَكَتْ', note: 'الهمس هو الخفاء في السمع نتيجة انفتاح الوترين الصوتيين وعدم اهتزازهما، وجريان كثير لهواء النفس.', img: [sifatHams], alt: 'لوحة الدرس: تعريف الهمس', episode: 11 },
                    { id: 'jahr', glyph: 'جهر', name: 'الجهر', verse: 'مَهْمُوسُهَا فَحَثَّهُ شَخْصٌ سَكَتْ', part: 'صِفَاتُهَا جَهْرٌ وَرِخْوٌ مُسْتَفِلْ', note: 'الجهر هو الوضوح في السمع نتيجة تضام الوترين الصوتيين واهتزازهما وانحباس كثير لهواء النفس.', img: [sifatJahr], alt: 'لوحة الدرس: تعريف الجهر', episode: 11 },
                    { id: 'shidda', glyph: 'شد', name: 'الشدة', verse: 'شَدِيدُهَا لَفْظُ أَجِدْ قَطٍ بَكَتْ', part: 'شَدِيدُهَا لَفْظُ أَجِدْ قَطٍ بَكَتْ', note: 'الشدة هي انحباس جريان الصوت عند النطق بالحرف الشديد نتيجة غلق المخرج.', img: [sifatShidda], alt: 'لوحة الدرس: تعريف الشدة', episode: 12 },
                    { id: 'rakhawa', glyph: 'رخو', name: 'الرخاوة', verse: 'وَبَيْنَ رِخْوٍ وَالشَّدِيدِ لِنْ عُمَرْ', part: 'وَبَيْنَ رِخْوٍ وَالشَّدِيدِ لِنْ عُمَرْ', note: 'الرخاوة هي الجريان التام لصوت الحرف الرخو عند مروره في المخرج.', img: [sifatRakhawa], alt: 'لوحة الدرس: تعريف الرخاوة', episode: 12 },
                    { id: 'bayniyya', glyph: 'بين', name: 'البينية', verse: 'وَبَيْنَ رِخْوٍ وَالشَّدِيدِ لِنْ عُمَرْ', part: 'وَبَيْنَ رِخْوٍ وَالشَّدِيدِ لِنْ عُمَرْ', note: 'البينية هي الجريان الجزئي للصوت في مخرج الحرف البيني بسبب عدم كمال غلقه.', img: [sifatBayniyya], alt: 'لوحة الدرس: تعريف البينية', episode: 12 },
                    { id: 'istila', glyph: 'علو', name: 'الاستعلاء', verse: 'وَسَبْعُ عُلْوٍ خُصَّ ضَغْطٍ قِظْ حَصَرْ', part: 'وَسَبْعُ عُلْوٍ خُصَّ ضَغْطٍ قِظْ حَصَرْ', note: 'مستعلية: يتصعد الصوت عند النطق بها إلى الحنك الأعلى، وحروفها (خص ضغط قظ).', img: [sifatIstila], alt: 'لوحة الدرس: الاستعلاء والاستفال', episode: 14 },
                    { id: 'istifal', glyph: 'سفل', name: 'الاستفال', verse: 'وَسَبْعُ عُلْوٍ خُصَّ ضَغْطٍ قِظْ حَصَرْ', part: 'وَسَبْعُ عُلْوٍ خُصَّ ضَغْطٍ قِظْ حَصَرْ', note: 'مستفلة: لا يتصعد الصوت عند النطق بها إلى الحنك الأعلى.', img: [sifatIstifal], alt: 'لوحة الدرس: الاستعلاء والاستفال', episode: 14 },
                    { id: 'itbaq', glyph: 'طبق', name: 'الإطباق', verse: 'وَصَادُ ضَادُ طَاءُ ظَاءُ مُطْبَقَهْ', part: 'وَصَادُ ضَادُ طَاءُ ظَاءُ مُطْبَقَهْ', note: 'الحرف المطبق ينحصر الصوت به بين اللسان والحنك الأعلى.', img: [sifatItbaq], alt: 'لوحة الدرس: الحرف المطبق', episode: 14 },
                    { id: 'infitah', glyph: 'فتح', name: 'الانفتاح', verse: 'وَصَادُ ضَادُ طَاءُ ظَاءُ مُطْبَقَهْ', part: 'وَصَادُ ضَادُ طَاءُ ظَاءُ مُطْبَقَهْ', note: 'الحرف المنفتح لا ينحصر الصوت به بين اللسان والحنك الأعلى.', img: [sifatInfitah], alt: 'لوحة الدرس: الحرف المنفتح', episode: 14 },
                    { id: 'idhlaq', glyph: 'ذلق', name: 'الإذلاق', verse: 'وَفِرَّ مِنْ لُبٍّ الْحُرُوفُ الْمُذَلَّقَهْ', part: 'وَفِرَّ مِنْ لُبٍّ الْحُرُوفُ الْمُذَلَّقَهْ', note: 'ذلق الشيء طرفه، وسميت حروفه بذلك لخروج بعضها من ذلق اللسان (ر ن ل) وبعضها من ذلق الشفة (ف م ب).', img: [sifatIdhlaq], alt: 'لوحة الدرس: الإذلاق والإصمات', episode: 14 },
                    { id: 'ismat', glyph: 'صمت', name: 'الإصمات', verse: 'وَفِرَّ مِنْ لُبٍّ الْحُرُوفُ الْمُذَلَّقَهْ', part: 'مُنْفَتِحٌ مُصْمَتَةْ', note: 'الإصمات ضد الإذلاق، ولغة: المنع، سميت حروفه بذلك لأنها ممنوعة من الانفراد في كلمة رباعية أو خماسية الأصول.', img: [sifatIsmat], alt: 'لوحة الدرس: الإذلاق والإصمات', episode: 14 },
                ],
            },
            {
                id: 'sifat-ghair',
                title: 'الصفات التي لا ضد لها',
                letters: [
                    { id: 'safeer', glyph: 'صفر', name: 'الصفير', verse: 'صَفِيرُهَا صَادٌ وَزَايٌ سِينُ', part: 'صَفِيرُهَا صَادٌ وَزَايٌ سِينُ', note: 'الصفير هو حدة في صوت الحرف تنشأ عن مروره في مجرى ضيق، وحروفه ثلاثة: الصاد والسين والزاي.', img: [sifatSafeer], alt: 'لوحة الدرس: تعريف الصفير', episode: 15 },
                    { id: 'qalqala', glyph: 'قلق', name: 'القلقلة', verse: 'قَلْقَلَةٌ قُطْبُ جَدٍّ', part: 'قَلْقَلَةٌ قُطْبُ جَدٍّ', note: 'القلقلة هي إخراج الحرف المقلقل، حالة سكونه، بالتباعد بين طرفي عضو النطق دون أن يصاحبه شائبة حركة من الحركات الثلاث، وحروفها خمسة يجمعها: قطب جد.', img: [sifatQalqala], alt: 'لوحة الدرس: تعريف القلقلة', episode: 15 },
                    { id: 'leen', glyph: 'لين', name: 'اللين', verse: 'وَاوٌ وَيَاءٌ سُكِّنَا وَانْفَتَحَا قَبْلَهُمَا', part: 'وَاوٌ وَيَاءٌ سُكِّنَا وَانْفَتَحَا قَبْلَهُمَا', note: 'اللين صفة أطلقت على الواو والياء الساكنتين المفتوح ما قبلهما بسبب سهولة جريهما في المخرج.', img: [sifatLeen], alt: 'لوحة الدرس: تعريف اللين', episode: 17 },
                    { id: 'inhiraf', glyph: 'حرف', name: 'الانحراف', verse: 'وَالانْحِرَافُ صُحِّحَا فِي اللَّامِ وَالرَّا', part: 'وَالانْحِرَافُ صُحِّحَا فِي اللَّامِ وَالرَّا', note: 'انحراف صوت اللام إلى جانبي طرف اللسان لاعتراض الطرف طريق اللام.', img: [sifatInhiraf], alt: 'لوحة الدرس: انحراف اللام والراء', episode: 17 },
                    { id: 'takreer', glyph: 'كرر', name: 'التكرير', verse: 'وَبِتَكْرِيرٍ جُعِلْ', part: 'وَبِتَكْرِيرٍ جُعِلْ', note: 'التكرير هو ارتعاد طرف اللسان بالراء ارتعادًا خفيًّا نتيجة ضيق مخرجها، وليحذر القارئ من المبالغة فيه المؤدية إلى ظهور أكثر من راء.', img: [sifatTakreer], alt: 'لوحة الدرس: تعريف التكرير', episode: 17 },
                    { id: 'tafashshi', glyph: 'تفش', name: 'التفشّي', verse: 'وَلِلتَّفَشِّي الشِّينُ ضَادًا اسْتُطِلْ', part: 'وَلِلتَّفَشِّي الشِّينُ', note: 'التفشي هو انتشار صوت الشين من مخرجه حتى يصطدم بالصفحة الداخلية للأسنان العليا والسفلى.', img: [sifatTafashshi], alt: 'لوحة الدرس: تعريف التفشي', episode: 18 },
                    { id: 'istitala', glyph: 'طول', name: 'الاستطالة', verse: 'وَلِلتَّفَشِّي الشِّينُ ضَادًا اسْتُطِلْ', part: 'ضَادًا اسْتُطِلْ', note: 'الاستطالة هي اندفاع اللسان عند نطق الضاد من مؤخرة الفم إلى مقدمته حتى يلامس رأس اللسان أصول الثنيتين العليين، تحت تأثير الهواء الضاغط خلف اللسان.', img: [sifatIstitala], alt: 'لوحة الدرس: تعريف الاستطالة', episode: 18 },
                    { id: 'ghunna2', glyph: 'غنة', name: 'الغنة صفة', verse: 'وَلِلتَّفَشِّي الشِّينُ ضَادًا اسْتُطِلْ', part: 'وَغُنَّةٌ مَخْرَجُهَا الْخَيْشُومْ', note: 'الغنة صفة للنون والميم، تحركتا أو سكنتا، ظاهرتين أو مدغمتين أو مخفاتين، إلا أن طولها يختلف بحسب وضعهما.', img: [sifatGhunna2], alt: 'لوحة الدرس: الغنة من حيث كونها صفة', episode: 18 },
                ],
            },
        ],
    },
    {
        id: 'tajweed',
        title: 'باب التجويد',
        note: 'من شرح الشيخ أيمن سويد لباب التجويد (الحلقتان 19 و20): حكم الالتزام بالتجويد، واللحن الجلي واللحن الخفي، ثم كيف وصل القرآن إلينا. كل بند ببيت المتن ولوحة الشيخ وصوته.',
        subs: [
            {
                id: 'tajweed-hukm',
                title: 'حكم الالتزام بالتجويد',
                letters: [
                    { id: 'tajweedHukm', glyph: 'حكم', name: 'حكم الالتزام', verse: 'وَالْأَخْذُ بِالتَّجْوِيدِ حَتْمٌ لَازِمُ مَنْ لَمْ يُصَحِّحْ الْقُرْآنَ آثِمُ', part: 'وَالْأَخْذُ بِالتَّجْوِيدِ حَتْمٌ لَازِمُ', note: 'مخارج الحروف: الالتزام بها واجب، والإخلال بها حرام مطلقًا. وصفات الحروف قسمان: صفات يُخرج تغييرها الحرف عن حيزه فالالتزام بها واجب والإخلال بها حرام، وصفات تحسينية تركها هو اللحن الخفي: واجب في مقام التلقي والمشافهة، ومعيب في حق المتقن، ولا شيء فيه على عامة المسلمين.', img: [tajweedHukm], alt: 'لوحة الدرس: أقسام علم التجويد وحكم الالتزام بكل قسم', episode: 20 },
                ],
            },
            {
                id: 'tajweed-lahn',
                title: 'اللحن الجلي واللحن الخفي',
                letters: [
                    { id: 'tajweedJali', glyph: 'جلي', name: 'اللحن الجلي', verse: 'مَنْ لَمْ يُصَحِّحْ الْقُرْآنَ آثِمُ', part: 'مَنْ لَمْ يُصَحِّحْ', note: 'اللحن الجلي هو خطأ يعرض للفظ فيُخلّ بالمعنى أو بالإعراب، نحو (أنعمتَ عليهم)، و(فكفرتم) بدل (فكفرتم).', img: [tajweedJali], alt: 'لوحة الدرس: الكلام في اللحن الجلي', episode: 20 },
                    { id: 'tajweedKhafi', glyph: 'خفي', name: 'اللحن الخفي', verse: 'مَنْ لَمْ يُصَحِّحْ الْقُرْآنَ آثِمُ', part: 'مَنْ لَمْ يُصَحِّحْ', note: 'اللحن الخفي هو خطأ يعرض للفظ فيُخلّ بكمال صفاته دون أن يخرجه عن حيزه، نحو (سوء العذاب) بترك زيادة المد في الواو، و(أنفسكم) بإظهار النون.', img: [tajweedKhafi], alt: 'لوحة الدرس: الكلام في اللحن الخفي', episode: 20 },
                ],
            },
            {
                id: 'tajweed-naql',
                title: 'نقل القرآن إلينا',
                letters: [
                    { id: 'tajweedMarahil', glyph: 'تدوين', name: 'مراحل تدوين القرآن', verse: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', part: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', note: 'أول ما دوّن القرآن كُتب فور نزول كل مقطع بين يدي النبي ﷺ والوحي حاضر، ثم جُمع في زمن أبي بكر في الصحف، ثم نُسخ في زمن عثمان وأُرسل إلى الأمصار.', img: [tajweedMarahil], alt: 'لوحة الدرس: مراحل تدوين القرآن الكريم', episode: 20 },
                    { id: 'tajweedNaql', glyph: 'نقل', name: 'وهكذا منه إلينا وصل', verse: 'لِأَنَّهُ بِهِ الْإِلَهُ أَنْزَلَا وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', part: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', note: 'وصل إلينا القرآن بطريقين: نقل صوتي ومكتوب، متواترًا جيلًا عن جيل. وأول مراحل تدوينه: كتابة كل مقطع فور نزوله بين يدي النبي ﷺ والوحي حاضر، ثم جمعه في زمن أبي بكر، ثم في زمن عثمان.', img: [tajweedNaql], alt: 'لوحة الدرس: البيت الثامن والعشرون ومراحل تدوين القرآن', episode: 20 },
                ],
            },
        ],
    },
    {
        id: 'asanid',
        title: 'الأسانيد وسرعات التلاوة',
        note: 'تكملة باب التجويد من الحلقة 23: إسناد متصل لرواية حفص، والإجازة القرآنية وخطرها، وكتاب الشيخ في أسانيد القراء العشر، ثم سرعات التلاوة الثلاث وتطبيق على الراء. كل بند بلوحة الشيخ أو صورته وصوته.',
        subs: [
            {
                id: 'asanid-isnad',
                title: 'الإسناد المتصل',
                letters: [
                    { id: 't2Isnad', glyph: 'إسناد', name: 'إسناد متصل لرواية حفص', verse: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', part: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', note: 'لرواية حفص عن عاصم إسناد متصل إلى النبي ﷺ فيه ثمانية وعشرون واسطة، منها ابن الجزري وأبو عمرو الداني صاحب كتاب المقنع في رسم المصاحف، وينتهي إلى شيوخ عصرنا.', img: [tajweed2Isnad], alt: 'لوحة الدرس: الإسناد المتصل لرواية حفص', episode: 23 },
                ],
            },
            {
                id: 'asanid-ijazah',
                title: 'الإجازة القرآنية',
                letters: [
                    { id: 't2Ijazah', glyph: 'إجازة', name: 'الإجازة وخطرها', verse: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', part: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', note: 'ساحة القرآن ساحة محمية، والإجازة شهادة أن الطالب أتقن وأصبح قادرًا على أن يُقرئ غيره؛ والضعيف لا يُخرِج إلا ضعيفًا، فالإجازة على غير إتقان إجازة زور.', img: [tajweed2Ijazah], alt: 'الشيخ أيمن سويد في شرحه للإجازة القرآنية', episode: 23 },
                ],
            },
            {
                id: 'asanid-book',
                title: 'كتاب السلاسل الذهبية',
                letters: [
                    { id: 't2Book', glyph: 'كتاب', name: 'موسوعته في الأسانيد', verse: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', part: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', note: 'كتاب للشيخ في الأسانيد القرآنية بالقراءات العشر كاملة: سلاسل من شيوخه إلى الحضرة النبوية، واستغرق تأليفه سبعة وعشرين عامًا.', img: [tajweed2Book], alt: 'لوحة الدرس: كتاب السلاسل الذهبية بالأسانيد النشرية', episode: 23 },
                ],
            },
            {
                id: 'asanid-speeds',
                title: 'سرعات التلاوة',
                letters: [
                    { id: 't2Speeds', glyph: 'سرعة', name: 'التحقيق والتدوير والحدر', verse: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', part: 'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا', note: 'تلاوة القرآن ثلاث سرعات: التحقيق هو البطء في التلاوة من غير تمطيط، والتدوير هو التوسط في سرعة التلاوة، والحدر هو السرعة في التلاوة من غير دمج للحروف.', img: [tajweed2Speeds], alt: 'لوحة الدرس: تلاوة القرآن ثلاث سرعات', episode: 23 },
                ],
            },
            {
                id: 'asanid-raa',
                title: 'تطبيق على الراء',
                letters: [
                    { id: 't2Raa', glyph: 'راء', name: 'الراء في المغرب وشطر', verse: 'شَطْرَ الْمَسْجِدِ الْحَرَامِ', part: 'شَطْرَ الْمَسْجِدِ الْحَرَامِ', note: 'لا تُمال الراء في ﴿وَالْمَغْرِبِ﴾ بكسر كامل ولا يُكسَر ما قبلها، وفي ﴿شَطْرَ﴾ يُباعد بين الفكين عند النطق بالراء ولا تُشبَع كسرًا، ويخرج كل حرف ومعه حقوقه.', img: [tajweed2Raa], alt: 'الشيخ أيمن سويد يطبّق على الراء في آيات البقرة', episode: 23 },
                ],
            },
        ],
    },
    {
        id: 'khatm',
        title: 'ختام باب التجويد',
        note: 'من الحلقة 24: حق الحرف ومستحقه، ثم قاعدة «اللفظ في نظيره كمثله»، والتكلف في القراءة، وكلام ابن الجزري في رياضة الألسن. كل بند بلوحة الشيخ أو صورته وصوته.',
        subs: [
            {
                id: 'khatm-haqq',
                title: 'حق الحرف ومستحقه',
                letters: [
                    { id: 't3Haqq', glyph: 'حق', name: 'حق الحرف', verse: 'وَهُوَ إِعْطَاءُ الْحُرُوفِ حَقَّهَا مِنْ كُلِّ صِفَةٍ وَمُسْتَحَقَّهَا', part: 'وَهُوَ إِعْطَاءُ الْحُرُوفِ حَقَّهَا', note: 'أصل الحرف مخرجه الذي يخرج منه، وصفة الحرف هيئته وحاله عند خروجه من مخرجه، فلا يكفي أن نعرف المخرج بل لا بد من معرفة الصفة أيضًا.', img: [khatmHaqq], alt: 'الشيخ أيمن سويد يشرح حق الحرف وصفته', episode: 24 },
                    { id: 't3Mustaq', glyph: 'مستحق', name: 'مستحق الصفة', verse: 'وَهُوَ إِعْطَاءُ الْحُرُوفِ حَقَّهَا مِنْ كُلِّ صِفَةٍ وَمُسْتَحَقَّهَا', part: 'مِنْ كُلِّ صِفَةٍ وَمُسْتَحَقَّهَا', note: 'مستحق الحرف ما يترتب على حقه: مستحق الاستعلاء أن يكون الحرف مفخَّمًا، ومستحق الرخاوة الطول النسبي لزمن الحرف الرخو الساكن، ومستحق الإطباق قوة التفخيم، وليس بالضرورة أن يكون لكل صفة مستحق.', img: [khatmMustaq], alt: 'الشيخ أيمن سويد يشرح مستحق الصفة', episode: 24 },
                ],
            },
            {
                id: 'khatm-qawaid',
                title: 'قواعد في الأداء',
                letters: [
                    { id: 't3Qaida', glyph: 'قاعدة', name: 'اللفظ في نظيره كمثله', verse: 'وَرُدُّ كُلِّ وَاحِدٍ لِأَصْلِهِ وَلَفْظُهُ فِي نَظِيرِهِ كَمِثْلِهِ', part: 'وَلَفْظُهُ فِي نَظِيرِهِ كَمِثْلِهِ', note: 'هذه القاعدة من أهم قواعد علم التجويد لتعلّقها بكل أبحاثه: إذا لفظ القارئ بحرف ثم مرّ معه نظيره فعليه أن يلفظ الثاني كما لفظ بالأول، وهو ما يُسمّى اليوم في الدراسات الأكاديمية: توحيد المنهج.', img: [khatmQaida], alt: 'لوحة الدرس: اللفظ في نظيره كمثله', episode: 24 },
                    { id: 't3Takalluf', glyph: 'تكلف', name: 'التكلف في القراءة', verse: 'مُتَمَثِّلًا مِنْ غَيْرِ تَكَلُّفٍ بَلَاغَةً بِاللُّطْفِ فِي النُّطْقِ بِلَا تَعَسُّفِ', part: 'مُتَمَثِّلًا مِنْ غَيْرِ تَكَلُّفٍ', note: 'التكلف في القراءة هو محاكاة نطق العرب في زمن النبوة؛ والمطلوب التمثُّل من غير تكلف، باللطف في النطق بلا تعسف.', img: [khatmTakalluf], alt: 'لوحة الدرس: التكلف في القراءة', episode: 24 },
                    { id: 't3Riyada', glyph: 'رياضة', name: 'رياضة الألسن', verse: 'وَلَيْسَ بَيْنَهُ وَبَيْنَ تَرْكِهِ إِلَّا رِيَاضَةُ امْرِئٍ بِفَمِهِ', part: 'إِلَّا رِيَاضَةُ امْرِئٍ بِفَمِهِ', note: 'قال ابن الجزري في النشر: لا أعلم سببًا لبلوغ نهاية الإتقان والتجويد مثل رياضة الألسن والتكرار على النطق المستحلى من فم المحسن؛ فليس التجويد بتصعيب اللسان، ولا بتعقيد النطق، ولا بترعيد الصوت، ولا بتمطيط الشد، ولا بتطنين الغنات.', img: [khatmRiyada], alt: 'لوحة الدرس: رياضة امرئ بفمه', episode: 24 },
                ],
            },
        ],
    },
    {
        id: 'maqamat',
        title: 'التلاوة والمقامات الموسيقية',
        note: 'بحث أُضيف في الحلقة 25: هل تُطبَّق قواعد الموسيقى على تلاوة القرآن؟ مع السلم الموسيقي والمازورة، وحديث «زيّنوا القرآن بأصواتكم»، وكلام ابن الجزري أن التجويد ليس بترعيد الصوت، وقائمة مخالفات من يقرأ بالمقامات.',
        subs: [
            {
                id: 'maqamat-asl',
                title: 'الموضوع والمخالفات',
                letters: [
                    { id: 't4Mawdoo', glyph: 'موضوع', name: 'قراءة القرآن بالمقامات', verse: 'وَقَدْ أُمِرْنَا بِقِرَاءَةِ الْقُرْآنِ الْكَرِيمِ بِأَلْحَانِ الْعَرَبِ وَأَصْوَاتِهَا', part: 'بِأَلْحَانِ الْعَرَبِ وَأَصْوَاتِهَا', note: 'قراءة القرآن بالمقامات الموسيقية موضوع قديم جديد بحثه السلف؛ وهو علم صوتي قامت قواعده على أيدي العجم، ثم نُقل إلى تلاوة القرآن.', img: [maqMawdoo], alt: 'الشيخ أيمن سويد يشرح موضوع المقامات الموسيقية', episode: 25 },
                    { id: 't4Mukh', glyph: 'مخالفة', name: 'مخالفات قارئ القرآن بالمقامات', verse: 'وَقَدْ أُمِرْنَا بِقِرَاءَةِ الْقُرْآنِ الْكَرِيمِ بِأَلْحَانِ الْعَرَبِ وَأَصْوَاتِهَا', part: 'بِأَلْحَانِ الْعَرَبِ', note: 'عرض الشيخ على اللوحة مخالفات من يقرأ القرآن بالمقامات الموسيقية واحدة واحدة، ثم فصلها في البنود التالية.', img: [maqMukh], alt: 'لوحة الدرس: مخالفات قارئ القرآن بالمقامات الموسيقية', episode: 25 },
                ],
            },
            {
                id: 'maqamat-tahlil',
                title: 'التحليل والضوابط',
                letters: [
                    { id: 't4Taqatu', glyph: 'تقاطع', name: 'التقاطع مع علم التجويد', verse: 'وَقَدْ أُمِرْنَا بِقِرَاءَةِ الْقُرْآنِ الْكَرِيمِ بِأَلْحَانِ الْعَرَبِ وَأَصْوَاتِهَا', part: 'بِأَلْحَانِ الْعَرَبِ', note: 'هذان المبحثان يتقاطعان مع علم التجويد: فلا مانع من أن ينتقل قارئ القرآن من طبقة صوتية إلى أخرى إذا كان ذلك من حق حرف ما.', img: [maqTaqatu], alt: 'لوحة الدرس: تقاطع المبحثين مع علم التجويد', episode: 25 },
                    { id: 't4Madd', glyph: 'مدود', name: 'تطويل المدود والغنّ', verse: 'وَقَدْ أُمِرْنَا بِقِرَاءَةِ الْقُرْآنِ الْكَرِيمِ بِأَلْحَانِ الْعَرَبِ وَأَصْوَاتِهَا', part: 'بِأَلْحَانِ الْعَرَبِ', note: 'وأما تطويل المدود والغنّ فعلى القارئ أن يلتزم بالقوانين التي ذكرها الأئمة القراء في ذلك، فإن أخلّ بها مقدّمًا الحكم الموسيقي عليها أثم.', img: [maqMadd], alt: 'لوحة الدرس: تطويل المدود والغن', episode: 25 },
                    { id: 't4Alhan', glyph: 'ألحان', name: 'ألحان العرب وأصواتها', verse: 'وَقَدْ أُمِرْنَا بِقِرَاءَةِ الْقُرْآنِ الْكَرِيمِ بِأَلْحَانِ الْعَرَبِ وَأَصْوَاتِهَا', part: 'بِأَلْحَانِ الْعَرَبِ وَأَصْوَاتِهَا', note: 'وقد أُمِرنا بقراءة القرآن الكريم بألحان العرب وأصواتها، وهي القراءة بالطبع والسليقة كما جُبلوا عليه.', img: [maqAlhan], alt: 'لوحة الدرس: ألحان العرب وأصواتها', episode: 25 },
                    { id: 't4Kitab', glyph: 'كتاب', name: 'كتابه في تحريم الألحان', verse: 'وَقَدْ أُمِرْنَا بِقِرَاءَةِ الْقُرْآنِ الْكَرِيمِ بِأَلْحَانِ الْعَرَبِ وَأَصْوَاتِهَا', part: 'بِأَلْحَانِ الْعَرَبِ', note: 'وللتوسع في هذا يُرجع إلى كتاب الشيخ: البيان في تحريم قراءة القرآن الكريم بالألحان.', img: [maqKitab], alt: 'لوحة الدرس: غلاف كتاب البيان في تحريم قراءة القرآن بالألحان', episode: 25 },
                    { id: 't4Mazura', glyph: 'مازورة', name: 'مقياس الأزمنة الموسيقية', verse: 'وَقَدْ أُمِرْنَا بِقِرَاءَةِ الْقُرْآنِ الْكَرِيمِ بِأَلْحَانِ الْعَرَبِ وَأَصْوَاتِهَا', part: 'بِأَلْحَانِ الْعَرَبِ', note: 'المازورة الرباعية ومقادير النوتات فيها (النواز والكرش ودول كرش)، ويقابلها في التلاوة أزمنة الحركات والمدود المنضبطة.', img: [maqMazura], alt: 'لوحة الدرس: مقياس الأزمنة الموسيقية - المازورة الرباعية', episode: 25 },
                ],
            },
            {
                id: 'maqamat-mukhalafat',
                title: 'تفصيل المخالفات',
                letters: [
                    { id: 't4Mukh13', glyph: '١-٣', name: 'ترعيد المدود وتطويلها وتقصيرها', verse: 'لَيْسَ التَّجْوِيدُ بِتَرْعِيدِ الصَّوْتِ وَلَا تَقْطِيعِ الْمَدِّ وَلَا تَطْنِينِ الْغِنَاتِ', part: 'وَلَا تَقْطِيعِ الْمَدِّ', note: 'من المخالفات: ترعيد المدود وترقيقها، وتطويل المد عن حده، وتقصير المد عن حده.', img: [maqMukh13], alt: 'لوحة الدرس: المخالفات ١ إلى ٣', episode: 25 },
                    { id: 't4Mukh79', glyph: '٧-٩', name: 'تطويل الحركات وتقصيرها', verse: 'لَيْسَ التَّجْوِيدُ بِتَرْعِيدِ الصَّوْتِ وَلَا تَقْطِيعِ الْمَدِّ وَلَا تَطْنِينِ الْغِنَاتِ', part: 'وَلَا تَطْنِينِ الْغِنَاتِ', note: 'ومنها: تطويل الحركات وأشباهها بحيث يتولد منها حرف مدّ، وتقصير الحركات عن حقها، وتطويل زمن الحرفين الملتقيين.', img: [maqMukh79], alt: 'لوحة الدرس: المخالفات ٧ إلى ٩', episode: 25 },
                    { id: 't4Mukh1011', glyph: '١٠-١١', name: 'تلوين الحروف والنطق الزائد', verse: 'لَيْسَ التَّجْوِيدُ بِتَرْعِيدِ الصَّوْتِ وَلَا تَقْطِيعِ الْمَدِّ وَلَا تَطْنِينِ الْغِنَاتِ', part: 'لَيْسَ التَّجْوِيدُ بِتَرْعِيدِ الصَّوْتِ', note: 'ومنها: تلوين بعض الحروف وتسييج أصواتها، والنطق الزائد على بعض الحروف مما يؤدي إلى تغيير أصواتها.', img: [maqMukh1011], alt: 'لوحة الدرس: المخالفات ١٠ و١١', episode: 25 },
                ],
            },
        ],
    },
    {
        id: 'asnaf',
        title: 'أصناف القراء ومنع السلف',
        note: 'تكملة بحث المقامات في الحلقة 26: مراجعة المقامات والأزمنة وميزان المدود، ثم أصناف قراء القرآن الأربعة وأحكامهم، والرد على من يقول إن القرآن شعرًا، وأدلة السلف في منع القراءة بالألحان.',
        subs: [
            {
                id: 'asnaf-asl',
                title: 'المقامات والأزمنة والمدود',
                letters: [
                    { id: 't5Sabaa', glyph: 'مقام', name: 'المقامات السبعة', verse: 'زَيِّنُوا الْقُرْآنَ بِأَصْوَاتِكُمْ', part: 'بِأَصْوَاتِكُمْ', note: 'المقامات الرئيسة سبعة (الرست والنهاوند والسيكا والحجاز والرصد وغيرها)، والطبقات الصوتية سبع، ويتفرع منها مئات النغمات.', img: [asnSabaa], alt: 'الشيخ أيمن سويد يشرح المقامات السبعة', episode: 26 },
                    { id: 't5Azmina', glyph: 'زمن', name: 'الأزمنة وترك الترعيد', verse: 'زَيِّنُوا الْقُرْآنَ بِأَصْوَاتِكُمْ', part: 'بِأَصْوَاتِكُمْ', note: 'على القارئ أن يلتزم الطبقة الصوتية، ويترك الترعيد (هزهزة المدود) وتطنين النونات وهزهزة الغنن.', img: [asnAzmina], alt: 'الشيخ أيمن سويد يشرح الأزمنة وترك الترعيد', episode: 26 },
                    { id: 't5Mizan', glyph: 'ميزان', name: 'ميزان المدود والحركات', verse: 'زَيِّنُوا الْقُرْآنَ بِأَصْوَاتِكُمْ', part: 'بِأَصْوَاتِكُمْ', note: 'للمدود ميزان: زمن الحركة الواحدة معلوم عند أهل التجويد، ويُقاس عليه المد، كما تُقاس النوتات بالمازورة عند أهل الموسيقى.', img: [asnMizan], alt: 'الشيخ أيمن سويد يشرح ميزان المدود', episode: 26 },
                    { id: 't5Athar', glyph: 'أثر', name: 'أثر النغم ومنطقة الشبهات', verse: 'زَيِّنُوا الْقُرْآنَ بِأَصْوَاتِكُمْ', part: 'بِأَصْوَاتِكُمْ', note: 'النغم يسلطن على صاحبه ويستخفّه وقد يقوده إلى الحرام؛ وبين الحلال والحرام شبهات، ومن وقع في الشبهات وقع في الحرام.', img: [asnAthar], alt: 'الشيخ أيمن سويد يشرح أثر النغم', episode: 26 },
                ],
            },
            {
                id: 'asnaf-hukm',
                title: 'الأصناف الأربعة وأحكامها',
                letters: [
                    { id: 't5Asnaf', glyph: 'أصناف', name: 'أنواع قراء القرآن بالنسبة للمقامات', verse: 'زَيِّنُوا الْقُرْآنَ بِأَصْوَاتِكُمْ', part: 'بِأَصْوَاتِكُمْ', note: 'أنواع قراء القرآن: ١ يُحسِّن صوته بالطبيعة ملتزمًا أحكام التجويد (مسنون)، ٢ يراعي المقامات ويقدّم التجويد عند التعارض (مكروه)، ٣ يراعي المقامات من غير تطريب ولا يقدّمها على التجويد (جائز)، ٤ يراعي المقامات ويقدّمها على التجويد عند التعارض (حرام)، وكذلك المستمع الراضي بذلك.', img: [asnAsnaf], alt: 'لوحة الدرس: أنواع قراء القرآن بالنسبة للمقامات الموسيقية', episode: 26 },
                    { id: 't5Maqam', glyph: 'مقام', name: 'لا تخلو قراءة من مقام', verse: 'زَيِّنُوا الْقُرْآنَ بِأَصْوَاتِكُمْ', part: 'بِأَصْوَاتِكُمْ', note: 'يقول أصحاب هذا الرأي إنه لا تخلو قراءة من مقام؛ والجواب أن ذلك لا يعفي القارئ من إخضاع صوته لأحكام التجويد قطعًا وجزمًا.', img: [asnMaqam], alt: 'الشيخ أيمن سويد يرد على دعوى أن القراءة لا تخلو من مقام', episode: 26 },
                    { id: 't5Shir', glyph: 'شعر', name: 'القرآن ليس بشعر', verse: 'وَمَا عَلَّمْنَاهُ الشِّعْرَ وَمَا يَنْبَغِي لَهُ', part: 'وَمَا عَلَّمْنَاهُ الشِّعْرَ', note: 'الرد على من يقول إن القرآن موزون أو شعر: القرآن العظيم ليس بشعر، وإن وُجد فيه ما يشبه الوزن فليس من الشعر.', img: [asnShir], alt: 'الشيخ أيمن سويد يبين أن القرآن ليس شعرًا', episode: 26 },
                    { id: 't5Manaa', glyph: 'منع', name: 'منع السلف للقراءة بالألحان', verse: 'اقْرَءُوا الْقُرْآنَ مَا اتَّفَقَتْ عَلَيْهِ قُلُوبُكُمْ', part: 'مَا اتَّفَقَتْ عَلَيْهِ قُلُوبُكُمْ', note: 'من أدلة منع السلف القراءة بالألحان: حديث عابس الغفاري «بادروا بالأعمال ستًّا… ونشوءًا يتخذون القرآن مزامير»، وحديث حذيفة «اقرءوا القرآن ما اتّفقت عليه قلوبكم».', img: [asnManaa], alt: 'لوحة الدرس: منع السلف للقراءة بالألحان', episode: 26 },
                ],
            },
        ],
    },
    {
        id: 'tafkhim',
        title: 'التفخيم والترقيق',
        note: 'باب التنبيهات من الحلقة 27: الألف اللهجية وأثر اللهجة، وتعريف الترقيق والتفخيم، ولوحة هيكلية الحروف، ثم الألف بعد المرقق وبعد المفخم وأثر ذلك على اللسان والحلق.',
        subs: [
            {
                id: 'tafkhim-asl',
                title: 'اللهجة والتعريفان',
                letters: [
                    { id: 't6Lahja', glyph: 'لهجة', name: 'الألف اللهجية', verse: 'فَرَقِّقَنْ مُسْتَفِلًا مِنْ أَحْرُفِ وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', part: 'وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', note: 'ما يألفه الإنسان من لهجته العامية قد يتسرب إلى تلاوة القرآن، كتفخيم الألف أو النطق بالجيم رخوة؛ وقد نبّه ابن الجزري على ذلك من تجربته في تعليم الناس.', img: [tfLahja], alt: 'الشيخ أيمن سويد يشرح أثر اللهجة في النطق', episode: 27 },
                    { id: 't6Tarqiq', glyph: 'ترقيق', name: 'تعريف الترقيق', verse: 'فَرَقِّقَنْ مُسْتَفِلًا مِنْ أَحْرُفِ وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', part: 'فَرَقِّقَنْ مُسْتَفِلًا مِنْ أَحْرُفِ', note: 'الترقيق هو نحولٌ يعتري الحرف فلا يمتلئ الفم بصداه، وذلك لعدم تصعّد صوت الحرف إلى قبة الحنك.', img: [tfTarqiq], alt: 'لوحة الدرس: تعريف الترقيق مع صورة مقطع الفم', episode: 27 },
                    { id: 't6Tafkhim', glyph: 'تفخيم', name: 'تعريف التفخيم', verse: 'فَرَقِّقَنْ مُسْتَفِلًا مِنْ أَحْرُفِ وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', part: 'وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', note: 'التفخيم لغةً: التعظيم، واصطلاحًا: هو سمنٌ يعتري الحرف فيمتلئ الفم بصداه، وذلك لتصعّد صوت الحرف إلى قبة الحنك.', img: [tfTafkhim], alt: 'لوحة الدرس: تعريف التفخيم', episode: 27 },
                ],
            },
            {
                id: 'tafkhim-huruf',
                title: 'هيكلية الحروف والألف',
                letters: [
                    { id: 't6Haikal', glyph: 'هيكل', name: 'هيكلية الحروف العربية', verse: 'فَرَقِّقَنْ مُسْتَفِلًا مِنْ أَحْرُفِ وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', part: 'فَرَقِّقَنْ مُسْتَفِلًا مِنْ أَحْرُفِ', note: 'الحروف العربية قسمان: مستعلية (خص ضغط قظ) ومستفلة (بقية الحروف)؛ فالمستعلي مفخّم دائمًا، والمستفل مرقّق دائمًا، ومن الحروف ما يفخّم أحيانًا كالألف والراء.', img: [tfHaikal], alt: 'لوحة الدرس: هيكلية الحروف العربية من حيث التفخيم والترقيق', episode: 27 },
                    { id: 't6AlifMarqaq', glyph: 'ألف', name: 'الألف بعد حرف مرقق', verse: 'فَرَقِّقَنْ مُسْتَفِلًا مِنْ أَحْرُفِ وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', part: 'وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', note: 'احذر تفخيم لفظ الألف إن سبقت بحرف مرقق، نحو ﴿بِسْمِ اللَّهِ﴾ ﴿قُلِ اللَّهُ﴾ ﴿مِنَ النَّاسِ﴾ ﴿إِلَيْكَ﴾.', img: [tfAlifMarqaq], alt: 'لوحة الدرس: الألف بعد الحرف المرقق', episode: 27 },
                    { id: 't6AlifMuf', glyph: 'ألف', name: 'الألف بعد حرف مفخم', verse: 'فَرَقِّقَنْ مُسْتَفِلًا مِنْ أَحْرُفِ وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', part: 'وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', note: 'أما الألف المسبوقة بحرف مفخّم فيجب تفخيمها، نحو ﴿خَالِدِينَ﴾ ﴿وَالْقَائِمِينَ﴾ ﴿وَلَا الضَّالِّينَ﴾ ﴿مِنَ اللَّهِ﴾ ﴿يَرَاؤُونَ﴾.', img: [tfAlifMuf], alt: 'لوحة الدرس: الألف بعد الحرف المفخم', episode: 27 },
                    { id: 't6Athar', glyph: 'أثر', name: 'أثر التفخيم على اللسان والحلق', verse: 'فَرَقِّقَنْ مُسْتَفِلًا مِنْ أَحْرُفِ وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', part: 'وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ', note: 'يُصاحب الألف المفخّمة تفخيمُ وسط اللسان وانضيامٌ في الحلق، بخلاف المرقّقة.', img: [tfAthar], alt: 'لوحة الدرس: أثر التفخيم على اللسان والحلق', episode: 27 },
                ],
            },
        ],
    },
    {
        id: 'tanbihat',
        title: 'التنبيهات: الشدة والجهر في الباء والجيم',
        note: 'باب التنبيهات من الحلقة 28: بيت «وأحرص على الشدة والجهر الذي…»، وتعريف الشدة والجهر، ثم الباء المشددة والجيم المقلقة ولوحة الجيم الرخوة غير الفصيحة.',
        subs: [
            {
                id: 'tanbihat-asl',
                title: 'البيت والتعريفان',
                letters: [
                    { id: 't7Shade', glyph: 'شدة', name: 'تعريف الشدة والجهر', verse: 'وَأَحْرَصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي فِيهَا وَفِي الْجِيمِ كَحُبِّ الصَّبْرِ', part: 'وَأَحْرَصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي', note: 'تَقَدَّمَ أَنَّ الشِّدَّةَ هِيَ انْحِبَاسُ جَرَيَانِ الصَّوْتِ عِنْدَ النُّطْقِ بِالْحَرْفِ الشَّدِيدِ نَتِيجَةَ غَلْقِ الْمَخْرَجِ، وَأَنَّ الْجَهْرَ هُوَ الْوُضُوحُ فِي السَّمْعِ نَتِيجَةَ تَضَامِّ الْوَتَرَيْنِ الصَّوْتِيَّيْنِ وَاهْتِزَازِهِمَا وَانْحِبَاسِ كَثِيرٍ لِهَوَاءِ النَّفَسِ. ويجب على القارئ عند نطق الباء الفصيحة أن يحبس كلا من الصوت والنفس فينطق الباء شديدة مجهورة؛ فالتفريط في شدة الباء يضعف صوتها لدى السامع، والتفريط في جهرها يحولها إلى حرف غير عربي.', img: [tnShade], alt: 'لوحة الدرس: بيت «وأحرص على الشدة والجهر الذي» وتعريف الشدة والجهر', episode: 28 },
                ],
            },
            {
                id: 'tanbihat-baa-jeem',
                title: 'الباء المشددة والجيم',
                letters: [
                    { id: 't7Baa', glyph: 'باء', name: 'الباء المشددة', verse: 'وَأَحْرَصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي فِيهَا وَفِي الْجِيمِ كَحُبِّ الصَّبْرِ', part: 'وَأَحْرَصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي', note: 'ينحبس الصوت خلف الشفتين ويهتز الوتران الصوتيان عند نطق الباء المشددة، من نحو قوله تعالى ﴿رَبَّهُ﴾. وفي الصورة: الشفتان تنطبقان، وبعد انطباقهما مباشرة تظهر أسهم بيضاء وقد انحصر الصوت خلف الشفتين، فلما تبتعد الشفتان عن بعضهما يخرج الصوت إلى خارج الفم.', img: [tnBaa], alt: 'لوحة الدرس: انحباس الصوت خلف الشفتين عند نطق الباء المشددة', episode: 28 },
                    { id: 't7BaaSakin', glyph: 'سكون', name: 'الباء الساكنة المقلقة', verse: 'وَأَحْرَصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي فِيهَا وَفِي الْجِيمِ كَحُبِّ الصَّبْرِ', part: 'وَأَحْرَصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي', note: 'ينحبس الصوت خلف الشفتين ثم ينطلق، ويهتز الوتران الصوتيان عند نطق الباء المقلقة، من نحو قوله تعالى ﴿بِالصَّبْرِ﴾ ﴿رَبُّهُ﴾. والذي يبتعد هو طرفا عضو النطق، وأما الفكان فلا يبتعدان، ولو ابتعدا لانفتح الحرف؛ فهذه باء ساكنة مقلقلة. ثم ينطقها الشيخ مع الصورة المتحركة متزامنا معها: أبْ أبْ، ويبين أن الصوت يخرج بتباعد الشفتين، وأن الفكان لا يبتعدان عن بعضهما عند تباعد الشفتين.', img: [tnBaaSakin], alt: 'لوحة الدرس: انحباس الصوت خلف الشفتين عند نطق الباء الساكنة المقلقة', episode: 28 },
                    { id: 't7Jeem', glyph: 'جيم', name: 'الجيم المقلقة', verse: 'وَأَحْرَصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي فِيهَا وَفِي الْجِيمِ كَحُبِّ الصَّبْرِ', part: 'وَأَحْرَصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي', note: 'ينحبس الصوت خلف وسط اللسان ثم ينطلق، ويهتز الوتران الصوتيان عند نطق الجيم المقلقلة، من نحو قوله تعالى ﴿أَجْتِثَتْ﴾ ﴿الْفَجْرِ﴾؛ فالجيم شديدة مجهورة، أي محبوسة الصوت محبوسة النفس. ولا بد من قفل المخرج، وإلا خرجت الجيم رخوة وهذا خلاف الفصيح.', img: [tnJeem], alt: 'لوحة الدرس: انحباس الصوت خلف وسط اللسان عند نطق الجيم المقلقة', episode: 28 },
                    { id: 't7JeemR', glyph: 'خطأ', name: 'الجيم الرخوة غير الفصيحة', verse: 'وَأَحْرَصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي فِيهَا وَفِي الْجِيمِ كَحُبِّ الصَّبْرِ', part: 'وَأَحْرَصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي', note: 'عدم حبس الصوت خلف وسط اللسان عند نطق الجيم يؤدي إلى نطق جيم رخوة غير فصيحة، وسبب ذلك عدم كمال غلق مخرجها: ارتفع اللسان من أجل نطق الجيم ولكنه لم ينقفل تماما على ما يحاذيه من وسط غار الحنك الأعلى، وبقي المجرى مفتوحا فجرى الصوت، وهذا نطق عامي يخالف النطق الفصيح.', img: [tnJeemR], alt: 'لوحة الدرس: الجيم الرخوة غير الفصيحة وسببها عدم كمال غلق المخرج', episode: 28 },
                ],
            },
            {
                id: 'tanbihat-qalqala',
                title: 'القلقلة: صفة عرضية وأخطاء النطق',
                letters: [
                    { id: 't7Ard', glyph: 'عرضية', name: 'القلقلة صفة عرضية لا ذاتية', verse: 'قَلْقَلَةٌ قُطْبُ جَدٍّ', part: 'قَلْقَلَةٌ قُطْبُ جَدٍّ', note: 'القلقلة صفة لحروف قطب جد إن سكنت فقط، وليست صفة ذاتية كما ذكر ذلك بعض المعاصرين؛ لأن الصفة الذاتية لا تفارق الحرف في كل أحواله، كالتفشي في الشين فهي متفشية دائما. أما القاف في نحو «قا» و«قو» و«قي» فليست مقلقلة؛ إذ ليست القلقلة في قطب جد صفة ذاتية وإنما هي صفة عرضية تعرض لهذه الحروف الخمسة إن سكنت، كما نص على ذلك أئمتنا قبل الجزري.', img: [tnArd], alt: 'الشيخ أيمن سويد يبين أن القلقلة صفة عرضية', episode: 28 },
                    { id: 't7Harka', glyph: 'حركة', name: 'القلقلة بشائبة حركة و«قد قامت الصلاة»', verse: 'قَلْقَلَةٌ قُطْبُ جَدٍّ', part: 'قَلْقَلَةٌ قُطْبُ جَدٍّ', note: 'الأصل أن تخرج هذه الخمسة بالتباعد بين طرفي عضو النطق دون شائبة حركة، لا فتحة ولا ضمة ولا كسرة. ومن يتكلف شيئا ليس في لهجته العامة قد يصيب وقد يخيب؛ فنجد بعض المناطق يأتون بالقلقلة مقرونة بشيء من الحركة، إما ضمة أو كسرة أو فتحة، فيقول أحدهم «لقد كان». ومن ذلك ما يزعج الشيخ من بعض المؤذنين هداهم الله فيقولون «قد قامت الصلاة» بالكسرة: من أين أتيت بهذه الكسرة يا أخي؟ اتق الله، «قد» هذه دال ساكنة، ما يجوز لك أن تكسرها لا في الأذان ولا في القرآن؛ علينا أن نقول «قد قامت الصلاة»، وأحسن من ذلك أن يقولها بترك القلقلة.', img: [tnHarka], alt: 'الشيخ أيمن سويد يشرح وقوع القلقلة في اللهجات مقرونة بحركة', episode: 28 },
                    { id: 't7QadQamat', glyph: 'لحن', name: 'فتح الباء في «إبراهيم» وقصة المتسابق', verse: 'قَلْقَلَةٌ قُطْبُ جَدٍّ', part: 'قَلْقَلَةٌ قُطْبُ جَدٍّ', note: 'ومن ذلك أن يقول أحدهم «إبراهيم» فيفتح الباء، وهذا من عدم إتقان نطق القلقلة. وذكر الشيخ قصة متسابق في مسابقة دولية كان هو رئيس لجنة التحكيم فيها، أراد أن يقلقل الدال الساكنة في قوله تعالى ﴿فَادْعُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾، ولكن علمه أساتذته سامحهم الله أن القلقلة أقرب إلى الفتح مطلقا أو تتبع ما قبلها، فقال: «فَدَعُوا اللَّهَ»، فتحول اللفظ إلى معنى شنيع؛ فالطالب مسكين متبع ولا يعلم المعنى الذي تحول إليه اللفظ. فوقف الشيخ عنده وعلق، مع أنهم في المسابقات لا يصححون بل يقيمون القراءة ويرصدون الدرجات، لكن الأمر لا يسكت عليه لتعلقه بالله سبحانه وتعالى.', img: [tnQadQamat], alt: 'الشيخ أيمن سويد ينبه على كسر الدال في «قد قامت الصلاة»', episode: 28 },
                ],
            },
        ],
    },
    {
        id: 'raa',
        title: 'أحكام الراء',
        note: 'أحكام الراء من الحلقة 29: تُفخَّم الراء في ثماني حالات وتُرقَّق في أربع ويجوز الوجهان في حالتين، وبيت «ورقق الراء إذا ما كسرت»، ثم جواز الوجهين في ﴿فِرْقٍ﴾.',
        subs: [
            {
                id: 'raa-jumal',
                title: 'الأرقام الثلاثة وترقيق المكسورة',
                letters: [
                    { id: 't8Jumal', glyph: 'جملة', name: 'ثمانٍ وأربع واثنتان', verse: '', part: '', note: 'قال الشيخ: احفظوا هذه الأرقام الثلاثة: ثمانية، أربعة، اثنان. فتُفخَّم الراء في ثماني حالات، وتُرقَّق في أربع حالات، ويجوز الوجهان في حالتين اثنتين. ثم بدأ حالات التفخيم: موجب التفخيم الفتحة والضمة؛ فالحالة الأولى أن تكون الراء مفتوحة نحو الراء من ﴿رَمَضَانَ﴾.', img: [rJumal], alt: 'لوحة الدرس: أحكام الراء — تُفخَّم في ثماني حالات وتُرقَّق في أربع ويجوز الوجهان في حالتين', episode: 29 },
                    { id: 't8Tarqiq', glyph: 'ترقيق', name: 'ترقيق الراء المكسورة', verse: 'وَرَقِّقِ الرَّاءَ إِذَا مَا كُسِرَتْ', part: 'وَرَقِّقِ الرَّاءَ إِذَا مَا كُسِرَتْ', note: 'أولى حالات ترقيق الراء: إذا كانت الراء مكسورة نحو ﴿كَرِيمٌ﴾ ﴿رِيحٍ﴾، وإلى هذا أشار ابن الجزري بقوله: «وَرَقِّقِ الرَّاءَ إِذَا مَا كُسِرَتْ». و«ما» هنا زائدة نحويا، ليس لها عمل إعرابي، ولكن العرب تستعملها لتوكيد المعنى، فمعنى «إذا ما كسرت»: إذا كسرت.', img: [rTarqiq], alt: 'لوحة الدرس: حالات ترقيق الراء — الراء المكسورة', episode: 29 },
                ],
            },
            {
                id: 'raa-wajhan',
                title: 'جواز الوجهين في ﴿فِرْقٍ﴾',
                letters: [
                    { id: 't8Firq', glyph: 'فرق', name: 'الوقف على ﴿فِرْقٍ﴾', verse: '', part: '', note: 'في ﴿فِرْقٍ﴾ يجوز الوجهان عند الوصل أو الوقف بالروم، لأن الكسرة على القاف أضعفت حرف الاستعلاء فأثّرت في جارتها الراء. أما عند الوقف عليها بالسكون ففي الراء التفخيم لا غير، لأن موجب الوجهين زال وهو الكسر؛ فإذا سكنت القاف لم يبق في ﴿فِرْقٍ﴾ إلا التفخيم وحده. وإلى هذا أشار ابن الجزري بقوله: «وَالْخُلْفُ فِي فِرْقٍ لِكَسْرٍ يُوجَدُ».', img: [rFirq], alt: 'لوحة الدرس: جواز التفخيم والترقيق في الراء — ﴿فِرْقٍ كَالطَّوْدِ﴾', episode: 29 },
                ],
            },
            {
                id: 'raa-sakina',
                title: 'الراء الساكنة بعد الكسر ومصر',
                letters: [
                    { id: 't8Sabia', glyph: 'تفخيم', name: 'الراء الساكنة بعد مكسور وبعدها استعلاء', verse: 'إِنْ لَمْ تَكُنْ مِنْ قَبْلِ حَرْفِ اسْتِعْلَا', part: 'إِنْ لَمْ تَكُنْ مِنْ قَبْلِ حَرْفِ اسْتِعْلَا', note: 'تُفخَّم الراء إذا كانت ساكنة وقبلها مكسور وبعدها حرف استعلاء غير مكسور، وذلك في أربع كلمات في القرآن: ﴿إِرْصَادًا﴾ ﴿قِرْطَاسٍ﴾ ﴿فِرْقَةٍ﴾ ﴿لَبِالْمِرْصَادِ﴾.', img: [rSabia], alt: 'لوحة الدرس: الحالة السابعة من حالات تفخيم الراء', episode: 29 },
                    { id: 't8Farun', glyph: 'ترقيق', name: 'الراء الساكنة بعد كسرة أصلية', verse: 'كَذَاكَ بَعْدَ الْكَسْرِ حَيْثُ سَكَنَتْ', part: 'كَذَاكَ بَعْدَ الْكَسْرِ حَيْثُ سَكَنَتْ', note: 'تُرقَّق الراء إذا كانت ساكنة وقبلها كسرة أصلية وليس بعدها حرف استعلاء، نحو ﴿فِرْعَوْنَ﴾، فنقول «فِرْعَوْن» بالترقيق. وإلى هذا أشار ابن الجزري بقوله: «كَذَاكَ بَعْدَ الْكَسْرِ حَيْثُ سَكَنَتْ»، أي سكنت الراء.', img: [rFarun], alt: 'لوحة الدرس: حالات ترقيق الراء — الساكنة بعد كسرة أصلية', episode: 29 },
                    { id: 't8Misr', glyph: 'مصر', name: 'الوقف على ﴿مِصْرَ﴾ و﴿الْقِطْرِ﴾', verse: '', part: '', note: 'عند الوقف بالسكون على ﴿مِصْرَ﴾ و﴿الْقِطْرِ﴾ تكون الراء ساكنة وقبلها حرف استعلاء ساكن وقبله كسرة. فبعض العرب كان يفخم الراء من أجل الصاد المستعلية، وبعضهم يرققها من أجل الكسرة التي على الميم؛ وقال علماؤنا: الساكن حاجز غير حصين، فيغلّبون الكسرة أهل الترقيق.', img: [rMisr], alt: 'لوحة الدرس: جواز الوجهين في الراء — ﴿مِصْرَ﴾ و﴿الْقِطْرِ﴾', episode: 29 },
                ],
            },
            {
                id: 'raa-tafkhim',
                title: 'حالات تفخيم الراء',
                letters: [
                    { id: 't8Ula', glyph: 'أولى', name: 'الراء المفتوحة', verse: '', part: '', note: 'الحالة الأولى من حالات تفخيم الراء: أن تكون الراء مفتوحة، نحو الراء من ﴿رَمَضَانَ﴾، فتُفخَّم. وقال الشيخ: جربوا هكذا: رَمَضَان، را.', img: [rTaf3], alt: 'لوحة الدرس: حالات تفخيم الراء ١ إلى ٣ — رمضان، مريم، والعصر', episode: 29 },
                    { id: 't8Thania', glyph: 'ثانية', name: 'الساكنة وقبلها مفتوح', verse: '', part: '', note: 'الحالة الثانية: أن تكون الراء ساكنة وقبلها مفتوح، نحو ﴿مَرْيَمَ﴾؛ فالمفتوح هو ما قبل الراء وهي ساكنة، فتُفخَّم. ونبّه الشيخ إلى أنها لا تُرقَّق ولا تُكسر راؤها، فذلك لا يصح في الفصيح من الكلام.', img: [rTaf3], alt: 'لوحة الدرس: حالات تفخيم الراء ١ إلى ٣ — رمضان، مريم، والعصر', episode: 29 },
                    { id: 't8Thalitha', glyph: 'ثالثة', name: 'الراء الساكنة قبلها ساكن قبله مفتوح', verse: '', part: '', note: 'قال الشيخ: الحالة الثالثة أن تكون الراء ساكنة وقبلها ساكن غير ياء وقبله مفتوح، نحو ﴿وَالْعَصْرِ﴾. ثم نبّه إلى أن القاسم المشترك في الحالات الثلاث الأولى هو الفتحة: قد تكون على الراء نفسها كما في الحالة الأولى، وقد تكون الراء ساكنة وقبلها مفتوح كما في الحالة الثانية، وقد تكون الفتحة على ما قبل الساكن كما في ﴿وَالْعَصْرِ﴾.', img: [rTaf3], alt: 'لوحة الدرس: حالات تفخيم الراء ١ إلى ٣ — رمضان، مريم، والعصر', episode: 29 },
                    { id: 't8Rabia', glyph: 'رابعة', name: 'الراء المضمومة', verse: '', part: '', note: 'قال الشيخ: الحالة الرابعة أن تكون الراء مضمومة، نحو الراء من ﴿كَفَرُوا﴾؛ فالضمة هنا موجب التفخيم، كما كانت الفتحة موجبة في الحالات الثلاث قبلها.', img: [rTaf456], alt: 'لوحة الدرس: حالات تفخيم الراء ٤ إلى ٦ — كفروا، القرآن، خسر', episode: 29 },
                    { id: 't8KhamisaSadisa', glyph: 'خامسة', name: 'الساكنة بعد مضموم', verse: '', part: '', note: 'الحالة الخامسة أن تكون الراء ساكنة وقبلها مضموم، نحو ﴿الْقُرْآنَ﴾. والحالة السادسة أن تكون الراء ساكنة وقبلها ساكن وقبله مضموم، نحو ﴿خُسْرٍ﴾ عند الوقف عليها بالسكون في ﴿وَالْعَصْرِ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ﴾؛ فالراء ساكنة وقبلها سين ساكنة وقبلها ضمة. والقاسم المشترك في هذه الحالات الثلاث: الرابعة والخامسة والسادسة، هو الضمة، كما كان القاسم المشترك في الثلاث قبلها الفتحة.', img: [rTaf456], alt: 'لوحة الدرس: حالات تفخيم الراء ٤ إلى ٦ — كفروا، القرآن، خسر', episode: 29 },
                    { id: 't8Thamina', glyph: 'ثامنة', name: 'الكسرة العارضة', verse: 'أَوْ كَانَتِ الْكِسْرَةُ لَيْسَتْ أَصْلًا', part: 'أَوْ كَانَتِ الْكِسْرَةُ لَيْسَتْ أَصْلًا', note: 'الحالة الثامنة أن تكون الراء ساكنة وقبلها كسرة عارضة ملفوظة أو مقدّرة، نحو ﴿ارْجِعُوا﴾ و﴿الَّذِي ارْتَضَىٰ﴾. والكسرة العارضة هي كسرة همزة الوصل، لأن همزة الوصل إنما يؤتى بها للتمكن من البدء بالساكن، فإن العرب لا تبدأ بحرف ساكن. وذكر الشيخ اختباراً: لو وضعت قبل الكلمة حرفاً لسقطت الهمزة، فدل على أنها همزة وصل فحركتها عارضة، فتُفخَّم الراء؛ بخلاف ما لو كانت الكسرة أصلية نحو ﴿فِرْعَوْنَ﴾ فتُرقَّق.', img: [rTaf78], alt: 'لوحة الدرس: حالات تفخيم الراء ٧ و٨ — إرصاداً، قرطاس، فرقة، ارجعوا', episode: 29 },
                ],
            },
            {
                id: 'raa-tarqiq',
                title: 'بقية حالات الترقيق والتكرير',
                letters: [
                    { id: 't8Tarqiq3', glyph: 'ترقيق', name: 'الساكنة قبلها ساكن قبله كسر', verse: '', part: '', note: 'الحالة الثالثة من حالات الترقيق: أن تكون الراء ساكنة وقبلها ساكن غير حرف استعلاء وقبله مكسور، نحو ﴿حِجْرٍ﴾ و﴿قَدِيرٌ﴾؛ ففي ﴿حِجْرٍ﴾ الراء ساكنة وقبلها جيم ساكنة وقبلها حاء مكسورة، وفي ﴿قَدِيرٌ﴾ الراء ساكنة وقبلها ياء مدّية وقبلها دال مكسورة. ونبّه الشيخ إلى أن سبب الترقيق في الحالات الثلاث الأولى هو الكسرة.', img: [rTarq34], alt: 'لوحة الدرس: حالات ترقيق الراء ٣ و٤ — حجر، قدير، خير، لا ضير', episode: 29 },
                    { id: 't8Tarqiq4', glyph: 'ترقيق', name: 'الساكنة بعد ياء لين', verse: '', part: '', note: 'الحالة الرابعة من حالات الترقيق: أن تكون الراء ساكنة وسبقت بياء لين، أي ياء ساكنة قبلها مفتوح، نحو ﴿خَيْرٌ﴾ و﴿لَا ضَيْرَ﴾، ومثلها ﴿غَيْرِ﴾ في الفاتحة، فتُرقَّق الراء. ولو كان الحرف الفاصل بين الفتحة والراء غير الياء لفُخِّمت، نحو ﴿وَالْعَصْرِ﴾.', img: [rTarq34], alt: 'لوحة الدرس: حالات ترقيق الراء ٣ و٤ — حجر، قدير، خير، لا ضير', episode: 29 },
                    { id: 't8Takrir', glyph: 'تكرير', name: 'التكرير', verse: 'وَأَخْفِ تَكْرِيرًا إِذَا تُشَدَّدُ', part: 'وَأَخْفِ تَكْرِيرًا إِذَا تُشَدَّدُ', note: 'التكرير هو ارتعاد طرف اللسان بالراء ارتعاداً خفياً، وسببه ضيق مخرجها؛ فإذا ضيق المخرج وضع اللسان بوضعية تجعل فيه شيئاً من الارتجاف الخفي. وقد حذّر ابن الجزري القارئ هنا من المبالغة في التكرير المؤدي إلى ظهور أكثر من راء. وبهذا انتهى باب أحكام الراء.', img: [rTakrir], alt: 'لوحة الدرس: التكرير — ارتعاد طرف اللسان بالراء ارتعاداً خفياً', episode: 29 },
                ],
            },
            {
                id: 'raa-tanbih',
                title: 'تنبيه على كلمات يُقال فيها الترقيق',
                letters: [
                    { id: 't8TanbihNudhur', glyph: 'تنبيه', name: 'الوقف على ﴿وَنُذُرِ﴾', verse: '', part: '', note: 'نبّه الشيخ على كلمات يشيع بين بعض القراء الوقف عليها بالترقيق مع أن القواعد تقتضي تفخيمها، ومنها ﴿وَنُذُرِ﴾ في قوله تعالى ﴿فَكَيْفَ كَانَ عَذَابِي وَنُذُرِ﴾. فالراء عند الوقف عليها ساكنة وقبلها مضموم، فحقها التفخيم كما في ﴿خُسْرٍ﴾. وذكر أن من يرقّقها يحتج بأن أصل الكلمة ياء متكلم محذوفة «وَنُذُرِي»، فيشير إلى الياء المحذوفة ويرقّق الراء. وقال الشيخ: هذا الأمر لا أستسيغه أبداً، لأنه نظر إلى أصل الكلمة وإلى أمر ليس أمامنا وليس منطوقاً؛ ولو نظرنا إلى أصول الكلمات كلها لرقّقنا ﴿وَالْعَصْرِ﴾ لأن أصلها مكسورة، وكذلك ﴿خُسْرٍ﴾.', img: [], alt: '', episode: 29 },
                    { id: 't8TanbihNashr', glyph: 'تنبيه', name: '﴿يَسْرِ﴾ و﴿الْجَوَارِ﴾ ومراجعة النشر', verse: '', part: '', note: 'وسّع الشيخ التنبيه إلى كلمات أخرى يرقّق بعضهم راءها إشارة إلى ياء محذوفة: ﴿وَاللَّيْلِ إِذَا يَسْرِ﴾ وأصلها «يسري»، و﴿وَمِنْ آيَاتِهِ الْجَوَارِ﴾ وأصلها «الجواري». والراء في ﴿يَسْرِ﴾ ساكنة وقبلها ساكن وقبله مفتوح، فحكمها التفخيم. وقال: إني لا أحبذ هذا ولا أراه، وأرى أن تُطبَّق القواعد على كلمات القرآن من أوله إلى آخره. ثم ذكر أنه رجع إلى كتاب «النشر» في باب الراءات وقرأه كله فلم يجد فيه تصريحاً بأن هذه الكلمات تُرقَّق إشارة إلى ياء محذوفة، وإنما هو قول نُقل عن بعض الشيوخ المعاصرين.', img: [], alt: '', episode: 29 },
                ],
            },
        ],
    },
    {
        id: 'lamat',
        title: 'باب اللامات وأحكام متفرقة',
        note: 'من الحلقة ٣٠: تفخيم لام لفظ الجلالة بعد فتح أو ضم وترقيقها بعد كسر، والتنبيه على من يفرّق بين لامَي لفظ الجلالة، وشكل اللسان في اللام المفخمة والمرققة.',
        subs: [
            {
                id: 'lamat-jalal',
                title: 'لام لفظ الجلالة',
                letters: [
                    { id: 'lamJalalTafkhim', glyph: 'تفخيم', name: 'تفخيم لام لفظ الجلالة', verse: 'وَفَخِّمِ اللَّامَ مِنِ اسْمِ اللَّهِ عَنْ فَتْحٍ أَوْ ضَمٍّ كَعَبْدِ اللَّهِ', part: 'وَفَخِّمِ اللَّامَ مِنِ اسْمِ اللَّهِ عَنْ فَتْحٍ أَوْ ضَمٍّ كَعَبْدِ اللَّهِ', note: 'تُفخَّم لام لفظ الجلالة «الله» إذا سبق بفتحة أو بضمة. قال الشيخ: إن العرب في زمن النبوة كانوا يفخمون لام لفظ الجلالة تعظيماً له، ولا يقولون «الله» بترقيق اللام مع أن اللام حرف مستفل، وأجمعت القبائل العربية على ذلك ولا خلاف فيه. ومن الأمثلة: ﴿هُوَ اللَّهُ﴾، و﴿سَيُؤْتِينَا اللَّهُ﴾ وقد سقطت ألف «سيؤتينا» وصلاً للتخلص من التقاء الساكنين فكانت كالمعدومة، و﴿وَاذْكُرُوا اللَّهَ﴾ وقد سقطت واو الجماعة وصلاً لا خطاً، وقولنا: قال الله، ويقول الله.', img: [lamHukm], alt: 'لوحة الدرس: حكم اللام — تفخيم لام لفظ الجلالة بعد فتح أو ضم، وترقيقها بعد كسر', episode: 30 },
                    { id: 'lamJalalTanbih', glyph: 'تنبيه', name: 'لا تُفرَّق بين لامَي لفظ الجلالة', verse: '', part: '', note: 'نبّه الشيخ على قول من يزعم أن اللام الأولى في لفظ الجلالة مرققة والثانية مفخمة، فيريد أن يقول «هو اللهُ» بتفريق بين اللامين. وقال: هذا كلام الله نُقل بالتواتر جيلاً عن جيل، وقواعده مدوّنة في كتب الأئمة منذ أكثر من ألف ومئتي سنة، من عصر الخليل بن أحمد وسيبويه. وعلّمنا هذا مبني على النقل المحض، لا مجال فيه للاجتهاد ولا للابتداع، وإنما الاجتهاد في أسلوب العرض؛ ومن قال «لا أدري» فقد أفتى.', img: [], alt: '', episode: 30 },
                    { id: 'lamJalalTarqiq', glyph: 'ترقيق', name: 'ترقيق لام لفظ الجلالة', verse: '', part: '', note: 'إذا سبق اسم الجلالة «الله» بكسرة بقيت اللام على أصلها من الترقيق. ومن الأمثلة: ﴿بِسْمِ اللَّهِ﴾ فقد سبق لفظ الجلالة بكسر الميم فرُقّقت اللام، و﴿أَفِي اللَّهِ شَكٌّ﴾ سبق بكسر الفاء من «أفي»، وأما الياء فسقطت وصلاً للتخلص من التقاء الساكنين فوجودها كعدمها، و﴿قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ﴾ وقد سبق بكسر لام «قل» التي كُسرت للتخلص من التقاء الساكنين.', img: [lamHukm], alt: 'لوحة الدرس: حكم اللام — تفخيم لام لفظ الجلالة بعد فتح أو ضم، وترقيقها بعد كسر', episode: 30 },
                    { id: 'lamQabail', glyph: 'لهجات', name: 'لامات تفخّمها بعض القبائل', verse: '', part: '', note: 'بعد حكم لام لفظ الجلالة نبّه الشيخ على لامات يفخّمها بعض القبائل لا كلها: إذا سبقت اللام المفتوحة بصاد نحو ﴿الصَّلَاةَ﴾، فأغلب القبائل تقول «الصلاة» بترقيق اللام، وبعضها يفخّمها تأثراً بالصاد قبلها؛ وكذلك عند الطاء نحو «الطلاق». وهذا الأمر اللهجي نقله ورش عن شيخه نافع بإسناده إلى النبي صلى الله عليه وسلم، فهو على رواية ورش من طريق الأزرق، وليس كل القراء يفعله. وقواعد تفخيم اللام عند هذه الحروف تُدرس في علم القراءات لا في علم التجويد. فالحرف الوحيد الذي تُفخَّم لامه بإجماع عند العرب هو لام لفظ الجلالة إذا سبق بفتحة أو بضمة، وما عداها فكل اللامات مرققة.', img: [], alt: '', episode: 30 },
                ],
            },
            {
                id: 'lamat-tongue',
                title: 'شكل اللسان',
                letters: [
                    { id: 'lamTongue', glyph: 'لسان', name: 'شكل اللسان في اللام المفخمة والمرققة', verse: '', part: '', note: 'يصاحب اللام المفخمة تقعّر لوسط اللسان وتضيّق في الحلق، بخلاف اللام المرققة. ورأس اللسان وطرفه في المكان نفسه في الحالتين، والاختلاف في شكل اللسان من الوسط ومن الخلف: ففي المفخمة يرتفع أقصى اللسان ويتقعر وسطه، ويرجع لسان المزمار إلى الجدار الخلفي للحلق فيحدث تضيّق، بخلاف المرققة. وقال الشيخ: جربوا «الله» تجدون اللسان يصير كما في الصورة.', img: [lamTongue], alt: 'لوحة الدرس: شكل اللسان عند نطق اللام المفخمة والمرققة', episode: 30 },
                ],
            },
        ],
    },
];


function fmtTime(s: number) {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return `${m}:${r < 10 ? '0' : ''}${r}`;
}

function ClipAudio({ id, label }: { id: string; label: string }) {
    const url = useClipUrl(id);
    const audioRef = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);
    const [pos, setPos] = useState(0);
    const [dur, setDur] = useState(0);
    if (!url) return null;
    const toggle = () => {
        const a = audioRef.current;
        if (!a) return;
        if (a.paused) { a.play().catch(() => {}); } else { a.pause(); }
    };
    const seek = (e: React.MouseEvent<HTMLDivElement>) => {
        const a = audioRef.current;
        if (!a || !dur) return;
        const r = e.currentTarget.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        a.currentTime = p * dur;
        setPos(a.currentTime);
    };
    const pct = dur ? Math.min(100, (pos / dur) * 100) : 0;
    return (
        <div className="mk-player" dir="ltr">
            <audio
                ref={audioRef}
                preload="metadata"
                src={url}
                aria-label={label}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => { setPlaying(false); setPos(0); }}
                onTimeUpdate={(e) => setPos(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
            />
            <button
                type="button"
                className={`mk-play${playing ? ' is-playing' : ''}`}
                aria-label={playing ? `إيقاف ${label}` : `تشغيل ${label}`}
                aria-pressed={playing}
                onClick={toggle}
            >
                {playing ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
                ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>
                )}
            </button>
            <div className="mk-track" onClick={seek} role="presentation">
                <div className="mk-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="mk-time">{fmtTime(pos)} / {fmtTime(dur)}</span>
        </div>
    );
}

function LetterBlock({ letter }: { letter: Letter }) {
    const g = letter.glyph;
    const gs = g.length <= 3 ? 34 : g.length === 4 ? 24 : g.length === 5 ? 20 : 17;
    return (
        <div className="mk-letter">
            <div className="mk-head">
                <span className="mk-glyph" style={{ fontSize: gs }} aria-hidden="true">{g}</span>
                <div className="mk-titles">
                    <div className="mk-name">{letter.name}</div>
                    {letter.verse ? <div className="mk-verse">{letter.verse}</div> : null}
                    <div className="mk-makhraj">{letter.note}</div>
                </div>
                <span className="mk-ep">الحلقة {letter.episode}</span>
            </div>
            {letter.img.map((src, i) => <Figure key={i} src={src} alt={letter.alt} caption="" />)}
            <div dir="ltr" className="mk-audio">
                <ClipAudio id={letter.id} label={`نطق ${letter.name}`} />
            </div>
        </div>
    );
}

export function App() {
    const count = (g: MakhrajGroup) => g.subs.reduce((m, s) => m + s.letters.length, 0);
    const total = groups.filter((g) => g.id !== 'sifat').reduce((n, g) => n + count(g), 0);
    const sifatCount = groups.filter((g) => g.id === 'sifat').reduce((n, g) => n + count(g), 0);
    return (
        <FileCard lang="ar" dir="rtl">
            <Header
                title="مخارج الحروف وصفاتها من متن الجزرية"
                fact={`${total} حرفًا و${sifatCount} صفة`}
                intro="من شرح الشيخ أيمن سويد للمقدمة الجزرية: كل حرف تحت مخرجه مع بيت المتن الذي ذكره، وصورة مخرجه من لوحات الدرس، وتسجيل من سلسلة «تدريب اللسان على النطق بالحرف» بصوت الشيخ أيمن سويد، ثم بابا صفات الحروف والتجويد والأسانيد وسرعات التلاوة وختام الباب بتعريفات الشيخ ولوحاته وصوته. اضغط زر التشغيل لتسمع."
            />
            {groups.map((group) => (
                <Group key={group.id} label={group.title} heading={group.title}>
                    <Caption>{group.note}</Caption>
                    {group.subs.map((sub) => (
                        <div key={sub.id} className="mk-sub">
                            {group.subs.length > 1 && <div className="mk-subtitle">{sub.title}</div>}
                            {sub.letters.map((letter) => <LetterBlock key={letter.name} letter={letter} />)}
                        </div>
                    ))}
                </Group>
            ))}
            <Closing>الأبيات من متن الجزرية كما عرضها الشيخ في لوحاته، والصور والمقاطع الصوتية من دروسه المنشورة، أُعدّت للمراجعة الشخصية.</Closing>
        </FileCard>
    );
}
