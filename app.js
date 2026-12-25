(()=>{const $=id=>document.getElementById(id);let data=[],world="han",idx=0,answered=false,current=null;
const qs={
 math:[
 ["树上有2个苹果，又来了1个。一共有几个？",["2","3","4"],"3","2加1等于3！"],
 ["小兔有5根胡萝卜，吃掉2根，还剩几根？",["2","3","4"],"3","5减去2，还剩3根！"],
 ["哪一个数字比较大？",["3","5","1"],"5","5比3和1都大！"],
 ["🌸 🌸 🌸 一共有几朵花？",["2","3","4"],"3","一朵、两朵、三朵！"],
 ["1、2、3，接下来是什么？",["4","2","1"],"4","数字宝宝排队：1、2、3、4！"],
 ["4个气球飞走1个，还剩几个？",["2","3","5"],"3","4减去1等于3！"]
 ],
 english:[
 ["Apple",["苹果 🍎","香蕉 🍌","猫咪 🐱"],"苹果 🍎","Apple means 苹果。","Apple"],
 ["Which one is a cat?",["🐶 Dog","🐱 Cat","🐰 Rabbit"],"🐱 Cat","Cat means 猫咪。","Which one is a cat?"],
 ["Hello!",["你好","再见","谢谢"],"你好","Hello means 你好。","Hello!"],
 ["What color is the sky?",["Red","Blue","Green"],"Blue","Blue means 蓝色。","What color is the sky?"],
 ["Banana",["🍎 Apple","🍌 Banana","🍇 Grapes"],"🍌 Banana","Banana means 香蕉。","Banana"],
 ["Thank you!",["谢谢","你好","晚安"],"谢谢","Thank you means 谢谢。","Thank you!"]
 ],
 puzzle:[
 ["哪一个和其他的不一样？",["🍎","🍎","⭐"],"⭐","两颗苹果，一颗星星。"],
 ["哪一个有三个角？",["⚪ 圆形","🔺 三角形","🟦 正方形"],"🔺 三角形","三角形有三个角。"],
 ["白天的天空里通常能看到什么？",["🌙","☀️","⭐"],"☀️","太阳照亮白天。"],
 ["哪一个动物会在水里游？",["🐟","🐈","🐦"],"🐟","小鱼在水里游。"],
 ["哪两个东西可以配成一双？",["👟👟","🍎🌙","🌸⭐"],"👟👟","两只鞋子是一双。"]
 ]};
let stars=+(localStorage.getItem("mp-stars")||0),games=+(localStorage.getItem("mp-games")||0),learned=JSON.parse(localStorage.getItem("mp-learned")||"[]"),done=JSON.parse(localStorage.getItem("mp-done")||"[]");
function save(){localStorage.setItem("mp-stars",stars);localStorage.setItem("mp-games",games);localStorage.setItem("mp-learned",JSON.stringify(learned));localStorage.setItem("mp-done",JSON.stringify(done));stats()}
function stats(){$("stars").textContent=stars;$("statStars").textContent=stars;$("statWords").textContent=learned.length;$("statGames").textContent=games;$("progress").style.width=(done.length/4*100)+"%";$("progressText").textContent=done.length+" / 4 颗魔法宝石"}
function speak(t,lang){if(!("speechSynthesis"in window)){feedback("当前浏览器暂不支持语音播放。");return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang=lang||"en-US";u.rate=.82;speechSynthesis.speak(u)}
function feedback(t){$("feedback").hidden=false;$("feedback").textContent=t}
function setup(w){world=w;idx=0;render();$("lesson").scrollIntoView({behavior:"smooth",block:"start"})}
function render(){answered=false;$("feedback").hidden=true;$("intro").textContent="认真观察，帮助公主完成任务吧！";$("title").textContent=({han:"📖 汉字王国",math:"🍎 数学花园",english:"🦋 英语森林",puzzle:"🗝️ 神秘宝藏殿"})[world];
let html="";
if(world==="han"){current=data[idx%data.length];$("stage").textContent=`第 ${idx+1} / ${data.length} 个字`;let opts=[current.character,...data.filter(x=>x.character!==current.character).sort(()=>Math.random()-.5).slice(0,2).map(x=>x.character)].sort(()=>Math.random()-.5);html=`<div class="bigchar">${current.character}</div><div class="pinyin">${current.pinyin}</div><p>组词：${current.example}</p><p>请找到和上面一样的汉字</p><div class="options">${opts.map(x=>`<button class="choice" data-answer="${x}">${x}</button>`).join("")}</div>`}
else{let q=qs[world][idx%qs[world].length];current=q;$("stage").textContent=`第 ${idx+1} / ${qs[world].length} 题`;html=`<div class="fairy">${world==="math"?"🍎":world==="english"?"🦋":"🔍"}</div><h3>${q[0]}</h3>${world==="english"?'<button class="secondary" id="englishListen">🔊 Listen</button>':""}<div class="options">${q[1].map(x=>`<button class="choice" data-answer="${x}">${x}</button>`).join("")}</div>`}
$("content").innerHTML=html;$("content").querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>check(b.dataset.answer,b));if(world==="english"){$("englishListen").onclick=()=>speak(current[5]||current[0],"en-US")}
$("next").textContent="🔊 听一听";$("next").onclick=()=>speak(world==="han"?current.character:world==="english"?(current[5]||current[0]):current[0],world==="han"?"zh-CN":"en-US")}
function check(v,button){if(answered)return;let a=world==="han"?current.character:current[2];if(v!==a){feedback("再想一想哦！小公主可以慢慢来。💗");return}answered=true;button.style.borderColor="#55ae7a";button.style.background="#edfff3";$("content").querySelectorAll("button.choice").forEach(b=>b.disabled=true);stars++;games++;if(world==="han"&&!learned.includes(current.character))learned.push(current.character);save();feedback("太棒了！"+(world==="han"?"你认识了「"+current.character+"」！":current[3])+" ⭐ 获得一颗星星！");$("next").textContent="继续探险 →";$("next").onclick=next}
function next(){idx++;let total=world==="han"?data.length:qs[world].length;if(idx>=total){if(!done.includes(world))done.push(world);save();$("content").innerHTML='<div class="fairy">👑💎✨</div><h3>公主真棒！</h3><p>你完成了这个世界的挑战！</p>';$("stage").textContent="挑战完成";feedback("🎉 获得魔法宝石！可以继续探索其他世界。");$("next").textContent="返回城堡";$("next").onclick=()=>window.scrollTo({top:0,behavior:"smooth"});return}render()}
document.querySelectorAll("[data-world]").forEach(b=>b.onclick=()=>setup(b.dataset.world));$("listen").onclick=()=>{if(current)speak(world==="han"?current.character:world==="english"?(current[5]||current[0]):current[0],world==="han"?"zh-CN":"en-US");else speak("Welcome to the magic castle!","en-US")};$("next").onclick=()=>setup("han");stats();
fetch("assets/hanzi_200.json").then(r=>r.json()).then(d=>{data=d;}).catch(()=>{data=[]});
if("serviceWorker"in navigator&&location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();