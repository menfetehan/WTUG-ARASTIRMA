const events = [
  {title:"Teknofest - Türkiye", date:"2025-09-20", team:"5 kişilik ekip", detail:"Türkiye’nin en büyük teknoloji ve havacılık festivali.", category:"Genel", link:"https://www.teknofest.org"},
  {title:"HackZurich - İsviçre", date:"2025-09-13", team:"4 kişilik ekip", detail:"Avrupa’nın en büyük hackathon organizasyonu.", category:"Hackathon", link:"https://hackzurich.com"},
  {title:"Web Summit - Portekiz", date:"2025-11-10", team:"Bireysel", detail:"Dünyanın en büyük teknoloji konferansı.", category:"Genel", link:"https://websummit.com"},
  {title:"NASA Space Apps Challenge", date:"2025-10-05", team:"6 kişilik ekip", detail:"NASA’nın küresel kodlama yarışması.", category:"Hackathon", link:"https://www.spaceappschallenge.org"},
  {title:"GameX Fuarı - Türkiye", date:"2025-09-01", team:"Bireysel", detail:"Oyun teknolojileri ve e-spor fuarı.", category:"Oyun", link:"https://gamex.com.tr"},
  {title:"IEEE Extreme", date:"2025-09-28", team:"3 kişilik ekip", detail:"IEEE tarafından düzenlenen global programlama yarışması.", category:"Hackathon", link:"https://xtreme.ieee.org"},
  {title:"Google I/O Extended", date:"2025-05-01", team:"Bireysel", detail:"Google geliştirici konferansı.", category:"Genel", link:"https://io.google"},
  {title:"Startup Istanbul", date:"2025-11-10", team:"Bireysel", detail:"Girişimcileri bir araya getiren etkinlik.", category:"Girişim", link:"https://startupistanbul.com"},
  {title:"DevFest Ankara", date:"2025-11-20", team:"Bireysel", detail:"Google Developer Groups yazılım festivali.", category:"Genel", link:"https://devfest.gdg.community.dev"},
  {title:"FOSSAsia Summit - Singapur", date:"2025-03-15", team:"Bireysel", detail:"Açık kaynak geliştiricileri için etkinlik.", category:"Genel", link:"https://fossasia.org"},
  {title:"CES - ABD", date:"2025-01-07", team:"Bireysel", detail:"Tüketici elektroniği fuarı.", category:"Genel", link:"https://www.ces.tech"},
  {title:"Slush - Finlandiya", date:"2025-11-15", team:"Bireysel", detail:"Avrupa'nın büyük girişimcilik etkinliği.", category:"Girişim", link:"https://slush.org"},
  {title:"TechCrunch Disrupt - ABD", date:"2025-09-20", team:"Bireysel", detail:"Girişimciler ve yatırımcılar için teknoloji etkinliği.", category:"Girişim", link:"https://techcrunch.com"},
  {title:"PyCon - ABD", date:"2025-05-12", team:"Bireysel", detail:"Python topluluğunun global konferansı.", category:"Genel", link:"https://us.pycon.org"},
  {title:"React Summit - Amsterdam", date:"2025-06-10", team:"Bireysel", detail:"React geliştiricileri için etkinlik.", category:"Genel", link:"https://reactsummit.com"},
  {title:"JSConf EU - Berlin", date:"2025-09-05", team:"Bireysel", detail:"JavaScript dünyasının önde gelen etkinliği.", category:"Genel", link:"https://jsconf.com"},
  {title:"Mobile World Congress - Barselona", date:"2025-02-25", team:"Bireysel", detail:"Mobil teknolojilerde en büyük fuar.", category:"Genel", link:"https://www.mwcbarcelona.com"},
  {title:"Build by Microsoft", date:"2025-05-15", team:"Bireysel", detail:"Microsoft yazılım geliştirici konferansı.", category:"Genel", link:"https://build.microsoft.com"},
  {title:"AWS re:Invent", date:"2025-12-01", team:"Bireysel", detail:"AWS bulut bilişim etkinliği.", category:"Genel", link:"https://reinvent.awsevents.com"},
  {title:"IBM Think", date:"2025-06-20", team:"Bireysel", detail:"Yapay zeka ve inovasyon temalı konferans.", category:"Yapay Zeka", link:"https://www.ibm.com/events/think"},
  {title:"GDC - San Francisco", date:"2025-03-18", team:"Bireysel", detail:"Oyun geliştiricilerinin buluşma noktası.", category:"Oyun", link:"https://gdconf.com"},
  {title:"Siber Güvenlik Zirvesi - Türkiye", date:"2025-10-12", team:"Bireysel", detail:"Türkiye’de siber güvenlik etkinliği.", category:"Genel", link:"https://siberzirve.com"},
  {title:"Data Science Summit - Polonya", date:"2025-09-18", team:"Bireysel", detail:"Veri bilimi topluluğu etkinliği.", category:"Genel", link:"https://datasciencesummit.pl"},
  {title:"TechNefes - Türkiye", date:"2025-05-10", team:"3 kişilik ekip", detail:"Üniversite öğrencilerine inovasyon maratonu.", category:"Genel", link:"https://teckefes.com"},
  {title:"Women Techmakers - Global", date:"2025-03-22", team:"Bireysel", detail:"Kadın yazılımcılar için global program.", category:"Genel", link:"https://www.womentechmakers.com"},
  {title:"HackMIT - ABD", date:"2025-09-14", team:"4 kişilik ekip", detail:"MIT hackathon etkinliği.", category:"Hackathon", link:"https://hackmit.org"},
  {title:"AngelHack Global", date:"2025-07-20", team:"4 kişilik ekip", detail:"Dünya çapında hackathon serisi.", category:"Hackathon", link:"https://angelhack.com"},
  {title:"OpenAI Dev Day", date:"2025-11-05", team:"Bireysel", detail:"Yapay zekâ geliştiricileri için etkinlik.", category:"Yapay Zeka", link:"https://openai.com"},
  {title:"Google Cloud Next", date:"2025-09-25", team:"Bireysel", detail:"Bulut teknolojileri konferansı.", category:"Genel", link:"https://cloud.withgoogle.com/next"},
  {title:"Game Jam Türkiye", date:"2025-01-15", team:"6 kişilik ekip", detail:"48 saatlik oyun geliştirme maratonu.", category:"Oyun", link:"https://globalgamejam.org"},
  {title:"Devoxx - Belçika", date:"2025-11-12", team:"Bireysel", detail:"Java ve bulut teknolojileri konferansı.", category:"Genel", link:"https://devoxx.be"},
  {title:"Kaggle Days - Paris", date:"2025-10-08", team:"Bireysel", detail:"Veri bilimi yarışmaları etkinliği.", category:"Genel", link:"https://kaggledays.com"},
  {title:"Hack the North - Kanada", date:"2025-09-21", team:"4 kişilik ekip", detail:"Kanada’nın büyük hackathon’u.", category:"Hackathon", link:"https://hackthenorth.com"},
  {title:"InnoTrans - Almanya", date:"2025-09-30", team:"Bireysel", detail:"Ulaşım ve teknoloji fuarı.", category:"Genel", link:"https://innotrans.de"},
  {title:"BioTech Week - İsveç", date:"2025-06-18", team:"Bireysel", detail:"Biyoteknoloji inovasyon etkinliği.", category:"Genel", link:"https://biotechweek.eu"},
  {title:"AI Summit - Londra", date:"2025-06-25", team:"Bireysel", detail:"Yapay zekâ uluslararası zirvesi.", category:"Yapay Zeka", link:"https://london.theaisummit.com"},
  {title:"EthHack - İsviçre", date:"2025-11-22", team:"3 kişilik ekip", detail:"Ethereum ve blockchain hackathon.", category:"Hackathon", link:"https://ethhack.io"},
  {title:"FinTech Istanbul", date:"2025-04-10", team:"Bireysel", detail:"Finansal teknolojiler konferansı.", category:"Genel", link:"https://fintechistanbul.org"},
  {title:"Robotics Week - Japonya", date:"2025-05-20", team:"4 kişilik ekip", detail:"Robotik teknolojileri etkinliği.", category:"Genel", link:"https://roboticsweek.jp"},
  {title:"CyberSec Europe", date:"2025-09-12", team:"Bireysel", detail:"Siber güvenlik uzmanları etkinliği.", category:"Genel", link:"https://cyberseceurope.com"},
  {title:"TechDay Istanbul", date:"2025-12-05", team:"Bireysel", detail:"Türkiye’nin yenilikçi girişimlerini tanıtan etkinlik.", category:"Genel", link:"https://techday.com.tr"},
  {title:"Maker Faire - Türkiye", date:"2025-06-10", team:"Bireysel", detail:"Yaratıcı teknolojiler ve maker kültürü etkinliği.", category:"Genel", link:"https://makerfaire.com"},
  {title:"Quantum Summit - Almanya", date:"2025-10-20", team:"Bireysel", detail:"Kuantum bilişim konferansı.", category:"Genel", link:"https://quantumsummit.org"},
  {title:"VRDays Europe", date:"2025-11-18", team:"Bireysel", detail:"Sanal gerçeklik etkinliği.", category:"Genel", link:"https://vrdays.co"},
  {title:"AIHack - Türkiye", date:"2025-09-25", team:"4 kişilik ekip", detail:"Yapay zekâ hackathon’u.", category:"Yapay Zeka", link:"https://aihack.com.tr"},
  {title:"GDG DevFest İstanbul", date:"2025-12-12", team:"Bireysel", detail:"Google geliştirici festivali.", category:"Genel", link:"https://devfest.gdg.community.dev"},
  {title:"MLConf - ABD", date:"2025-07-15", team:"Bireysel", detail:"Makine öğrenimi profesyonelleri etkinliği.", category:"Yapay Zeka", link:"https://mlconf.com"},
  {title:"HackAI Global", date:"2025-10-12", team:"4 kişilik ekip", detail:"Yapay zekâ odaklı global hackathon.", category:"Hackathon", link:"https://hackai.org"},
  {title:"Design Week Turkey", date:"2025-11-22", team:"Bireysel", detail:"Tasarım ve inovasyon etkinliği.", category:"Genel", link:"https://designweekturkey.com"},
  {title:"IoT World - ABD", date:"2025-06-12", team:"Bireysel", detail:"Nesnelerin interneti konferansı.", category:"Genel", link:"https://iotworldevent.com"},
  {title:"Smart City Expo - Barselona", date:"2025-11-25", team:"Bireysel", detail:"Akıllı şehir çözümleri etkinliği.", category:"Genel", link:"https://smartcityexpo.com"}
];

const cardsContainer = document.getElementById('cardsContainer');
const searchInput = document.getElementById('searchInput');
const categoryBtns = document.querySelectorAll('.category-btn');
const calendarTable = document.getElementById('calendarTable');

const popup = document.getElementById('eventPopup');
const popupTitle = document.getElementById('popupTitle');
const popupDate = document.getElementById('popupDate');
const popupTeam = document.getElementById('popupTeam');
const popupDetail = document.getElementById('popupDetail');
const popupLink = document.getElementById('popupLink');
const closePopup = document.querySelector('.close');

displayEvents(events);
updateCalendar(events);

function displayEvents(list){
  cardsContainer.innerHTML = '';
  list.forEach(ev => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h3>${ev.title}</h3><p>${ev.detail}</p>`;
    card.addEventListener('click',()=>showPopup(ev));
    cardsContainer.appendChild(card);
  });
}

function showPopup(ev){
  popupTitle.textContent = ev.title;
  popupDate.textContent = ev.date;
  popupTeam.textContent = ev.team;
  popupDetail.textContent = ev.detail;
  popupLink.href = ev.link;
  popup.classList.remove('hidden');
}

closePopup.addEventListener('click',()=>popup.classList.add('hidden'));
popup.addEventListener('click', e=>{ if(e.target===popup) popup.classList.add('hidden'); });

searchInput.addEventListener('input', e=>{
  const term = e.target.value.toLowerCase();
  const filtered = events.filter(ev=>ev.title.toLowerCase().includes(term));
  displayEvents(filtered);
});

categoryBtns.forEach(btn=>{
  btn.addEventListener('click',()=>{
    categoryBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.category;
    if(cat==='Hepsi') displayEvents(events);
    else displayEvents(events.filter(ev=>ev.category===cat));
  });
});

function updateCalendar(list){
  calendarTable.innerHTML = '<tr><th>Etkinlik</th><th>Tarih</th><th>Takım</th></tr>';
  list.sort((a,b)=>new Date(a.date)-new Date(b.date))
      .forEach(ev=>{
        const row = document.createElement('tr');
        row.innerHTML = `<td>${ev.title}</td><td>${ev.date}</td><td>${ev.team}</td>`;
        calendarTable.appendChild(row);
      });
}
