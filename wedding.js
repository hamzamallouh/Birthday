(()=>{'use strict';
const $=id=>document.getElementById(id);
const weddingDate=new Date('2026-12-19T16:30:00+03:00');
$('enterStory').addEventListener('click',()=>{$('nav').classList.remove('hidden');$('experience').classList.remove('hidden');$('experience').scrollIntoView({behavior:'smooth'});});
function tick(){const diff=weddingDate-Date.now();const values=diff>0?[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60]:[0,0,0,0];$('countdown').innerHTML=values.map((v,i)=>'<div class="timeUnit"><b>'+String(v).padStart(2,'0')+'</b><span>'+['يوم','ساعة','دقيقة','ثانية'][i]+'</span></div>').join('');}
tick();setInterval(tick,1000);
const stories={
 first:['البداية','كل حكاية إلها لحظة أولى. هون بدنا نحط كيف تعرفنا، وين كانت أول محادثة، وشو أول تفصيل خلّى الحكاية تضل بالبال.'],
 moments:['تفاصيل صارت لنا','هون مكان المواقف اللي ما بتنحكى لأي حدا: نكتة بيناتنا، مشوار عفوي، كلمة صارت إشارة خاصة، أو يوم بسيط صار ذكرى.'],
 nikah:['26 يونيو 2026 — عقد القران','يوم انتقل فيه الوعد من القلب إلى عهد. نضيف صورة عقد القران، وتفصيل صغير عن شعور ذلك اليوم.'],
 engagement:['فرحتنا مع أهلنا','ليلة شاركنا فيها أهلنا وأحبابنا فرحتنا. نضيف صور الليلة، وأجمل موقف صار فيها.'],
 waiting:['أيام الانتظار','تفاصيل التجهيزات، اختياراتنا، الأشياء التي تعبنا فيها، واللحظات التي جعلت الموعد أقرب وأجمل.'],
 forever:['إلى الأبد','هذا الفصل لا يحتاج إلى خاتمة. نتركه مفتوحاً حتى نملأه بأيامنا القادمة.']
};
function openModal(title,body,eyebrow='A MEMORY'){$('modalTitle').textContent=title;$('modalBody').textContent=body;$('modalEyebrow').textContent=eyebrow;$('modal').classList.add('open');}
document.querySelectorAll('[data-story]').forEach(b=>b.addEventListener('click',()=>{const x=stories[b.dataset.story];openModal(x[0],x[1],'CHAPTER OF US');}));
const envelopeTexts=[
['رسالة صغيرة','بيان، أتمنى أن تظل ضحكتك حاضرة في بيتنا، وأن يكون قلبك دائماً مطمئناً.'],
['ذكرى','هذا الظرف مخصص لذكرى تختارها أنتِ: اكتبيها أو أضيفي صورتها حتى تبقى جزءاً من أرشيفنا.'],
['سؤال بيننا','ما أكثر لحظة من أيامنا تتمنين أن نعيد عيشها مرة ثانية؟'],
['وعد','أعدك أن أتعلم كيف أكون لك سنداً وصديقاً وشريكاً، لا بالكلام فقط بل بالأفعال.'],
['افتحيه يوم تتعبي','إذا جاء يوم ثقيل، تذكري أن البيت ليس مكاناً فقط؛ البيت هو أن نجد في بعضنا راحة وأماناً.'],
['مفاجأة مؤجلة','هذا الظرف نخليه لمفاجأة حقيقية منك لبيان يوم العرس.'],
['صورة ناقصة','هنا نضع صورة من أجمل أيامنا، ونكتب خلفها القصة التي لا تظهر في الصورة.'],
['دعوة','الله يجعل أيامنا القادمة مودة ورحمة، ويبارك لنا في بيتنا وعمرنا.'],
['سؤال للمستقبل','بعد سنة من اليوم، ما الشيء الجديد الذي تتمنين أن نكون قد صنعناه معاً؟'],
['كلمة سر','2606 — تاريخ يحمل معنى خاصاً في حكايتنا.'],
['رسالة صوتية','هذا الظرف سيكون رابطاً إلى تسجيل صوتي قصير منك أو مني، بمجرد إضافته.'],
['الظرف الأخير','لا تفتحيه إلا يوم الزفاف. فيه الرسالة الأخيرة التي نريد أن ترافق بداية عمرنا.']
];
const box=$('envelopes');
envelopeTexts.forEach((item,i)=>{const b=document.createElement('button');b.className='envelope';b.innerHTML='✉<small>ENVELOPE '+String(i+1).padStart(2,'0')+'</small>';b.addEventListener('click',()=>{if(i===11&&Date.now()<weddingDate.getTime()){openModal('هذا الظرف ينتظر يومنا','خلي هذا الظرف لليوم المنتظر… يوم 19 ديسمبر الساعة 4:30. ❤️','SEALED UNTIL THE WEDDING');return;}openModal(item[0],item[1],'A SEALED SURPRISE');});box.appendChild(b);});
$('closeModal').addEventListener('click',()=>$('modal').classList.remove('open'));$('modalOk').addEventListener('click',()=>$('modal').classList.remove('open'));$('modal').addEventListener('click',e=>{if(e.target===$('modal'))$('modal').classList.remove('open');});
$('finalReveal').addEventListener('click',()=>{$('finalMessage').classList.remove('hidden');$('finalMessage').classList.add('fade');$('finalReveal').textContent='❤️';});
const voice=$('voicePlayer');voice.addEventListener('loadedmetadata',()=>{$('voicePlaceholder').classList.add('hidden');voice.classList.remove('hidden');});
})();