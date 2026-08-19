
const SC = {
  keys: {
    votes: 'sc_votes',
    mental: 'sc_mental',
    problems: 'sc_problems',
    budget: 'sc_budget',
    adminFails: 'sc_admin_fails',
    adminLock: 'sc_admin_lock'
  },
  now(){
    const d=new Date();
    const p=n=>String(n).padStart(2,'0');
    return {date:`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`,time:`${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`};
  },
  load(key){try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}},
  save(key,val){localStorage.setItem(key,JSON.stringify(val))},
  add(key,obj){const a=SC.load(key);a.push(obj);SC.save(key,a);return a},
  percent(value,total){return total?Math.round((value/total)*100):0},
  escape(s){return String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
};

function setSavedMessage(el,msg='บันทึกข้อมูลแล้ว'){if(el){el.textContent=msg;el.classList.remove('hidden');setTimeout(()=>el.classList.add('hidden'),2500)}}

function getField(form,name){return form.elements[name]?.value?.trim()||''}

function buildRow(cells){
  const tr=document.createElement('tr'); tr.innerHTML=cells.map(c=>`<td>${SC.escape(c)}</td>`).join(''); return tr;
}
