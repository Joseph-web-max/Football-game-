(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const STORAGE = "efootball-reference-build-v03";
  const baseSettings = {
    "Smart Assist":"On",
    "Control Type":"Virtual Pad",
    "Directional Stick":"Fixed",
    "Cursor Change":"Assisted",
    "Movement Input Range":"Medium",
    "Vibration":"Off"
  };
  const state = {
    screen:"home",
    promoIndex:1,
    formation:"5-2-1-2",
    attackingFormation:"5-2-1-2",
    defendingFormation:"5-2-1-2",
    fluid:false,
    playstyle:"Long Ball Counter",
    collective:3205,
    settings:{...baseSettings},
    controlSide:"attacking",
    moveMode:false,
    selectedSlot:null,
    swapFirst:null,
    modalChoice:null
  };
  try {
    const saved=JSON.parse(localStorage.getItem(STORAGE)||"{}");
    Object.assign(state, saved);
    state.settings={...baseSettings,...(saved.settings||{})};
  } catch {}
  const formationPositions = {
    "5-2-1-2":{
      "cf-left":[32.6,9.3],"cf-right":[54.8,9.3],"amf":[43.8,27.2],
      "dmf-left":[32.6,43.8],"dmf-right":[54.8,43.8],"lb":[6.5,60.1],
      "cb-left":[24.2,63.5],"cb-mid":[43.8,63.5],"cb-right":[63.1,63.5],
      "rb":[80.8,60.1],"gk":[43.8,83.8]
    },
    "4-2-1-3":{
      "cf-left":[43.8,9.3],"cf-right":[54.8,9.3],"amf":[43.8,27.2],
      "dmf-left":[32.6,43.8],"dmf-right":[54.8,43.8],"lb":[6.5,60.1],
      "cb-left":[24.2,63.5],"cb-mid":[43.8,63.5],"cb-right":[63.1,63.5],
      "rb":[80.8,60.1],"gk":[43.8,83.8]
    },
    "4-3-3":{
      "cf-left":[20,17],"cf-right":[67,17],"amf":[43.8,35],
      "dmf-left":[32.6,48],"dmf-right":[54.8,48],"lb":[6.5,60.1],
      "cb-left":[24.2,63.5],"cb-mid":[43.8,63.5],"cb-right":[63.1,63.5],
      "rb":[80.8,60.1],"gk":[43.8,83.8]
    },
    "4-2-2-2":{
      "cf-left":[33,13],"cf-right":[55,13],"amf":[27,34],
      "dmf-left":[32.6,51],"dmf-right":[54.8,51],"lb":[6.5,60.1],
      "cb-left":[24.2,63.5],"cb-mid":[43.8,63.5],"cb-right":[63.1,63.5],
      "rb":[80.8,60.1],"gk":[43.8,83.8]
    },
    "4-4-2":{
      "cf-left":[32,12],"cf-right":[55,12],"amf":[43.8,44],
      "dmf-left":[25,48],"dmf-right":[60,48],"lb":[6.5,60.1],
      "cb-left":[24.2,63.5],"cb-mid":[43.8,63.5],"cb-right":[63.1,63.5],
      "rb":[80.8,60.1],"gk":[43.8,83.8]
    },
    "3-4-3":{
      "cf-left":[24,15],"cf-right":[63,15],"amf":[43.8,29],
      "dmf-left":[26,49],"dmf-right":[62,49],"lb":[15,61],
      "cb-left":[24.2,63.5],"cb-mid":[43.8,63.5],"cb-right":[63.1,63.5],
      "rb":[75,61],"gk":[43.8,83.8]
    }
  };
  const slotRoles={
    "cf-left":"CF","cf-right":"CF","amf":"AMF","dmf-left":"DMF","dmf-right":"DMF",
    "lb":"LB","cb-left":"CB","cb-mid":"CB","cb-right":"CB","rb":"RB","gk":"GK"
  };
  const slotData={
    "cf-left":{name:"Centre Forward 1",rating:102,club:"FC Barcelona",country:"England",skills:"Finishing · First-time Shot"},
    "cf-right":{name:"Centre Forward 2",rating:102,club:"FC Barcelona",country:"Brazil",skills:"Dribbling · Acceleration"},
    "amf":{name:"Attacking Midfielder",rating:102,club:"Trabzonspor",country:"Brazil",skills:"Through Passing · One-touch Pass"},
    "dmf-left":{name:"Defensive Midfielder 1",rating:101,club:"Bayern München",country:"Germany",skills:"Interception · Man Marking"},
    "dmf-right":{name:"Defensive Midfielder 2",rating:102,club:"Spain",country:"Spain",skills:"Long-range Pass · Blocker"},
    "lb":{name:"Left Back",rating:105,club:"Spain",country:"Spain",skills:"Pinpoint Crossing · Interception"},
    "cb-left":{name:"Centre Back 1",rating:103,club:"Switzerland",country:"Switzerland",skills:"Aerial Superiority · Blocker"},
    "cb-mid":{name:"Centre Back 2",rating:101,club:"Club",country:"Netherlands",skills:"Build Up · Defensive Awareness"},
    "cb-right":{name:"Centre Back 3",rating:101,club:"Club",country:"Germany",skills:"Destroyer · Tackling"},
    "rb":{name:"Right Back",rating:103,club:"Italy",country:"Italy",skills:"Defensive Full-back · Man Marking"},
    "gk":{name:"Goalkeeper",rating:100,club:"Germany",country:"Germany",skills:"GK Low Punt · Penalty Saver"}
  };
  function save(){
    try{
      const serial={screen:state.screen,formation:state.formation,attackingFormation:state.attackingFormation,
        defendingFormation:state.defendingFormation,fluid:state.fluid,playstyle:state.playstyle,
        collective:state.collective,settings:state.settings,controlSide:state.controlSide};
      localStorage.setItem(STORAGE,JSON.stringify(serial));
    }catch{}
  }
  function toast(msg){
    const el=$("#toast"); el.textContent=msg; el.classList.add("show");
    clearTimeout(toast._t); toast._t=setTimeout(()=>el.classList.remove("show"),2300);
  }
  function navTo(name){
    if(!$("#screen-"+name)){toast("This section is not part of this reference build yet.");return;}
    state.screen=name;
    $$(".screen").forEach(s=>s.classList.toggle("active",s.id==="screen-"+name));
    $$(".tab").forEach(t=>t.classList.toggle("active",t.dataset.screen===name));
    document.body.classList.toggle("sub-mode",!["home","shop","academy","extras"].includes(name));
    document.body.classList.toggle("match-mode",["live-match","match-result"].includes(name));
    document.body.classList.toggle("gameplan-mode",name==="gameplan");
    if(name==="live-match"){
      const v=$("#matchVideo");
      if(v){v.currentTime=0;const p=v.play();if(p&&p.catch)p.catch(()=>{});}
    } else {
      const v=$("#matchVideo"); if(v) v.pause();
    }
    if(name==="set-formation") renderFormation();
    if(name==="play-settings") renderSettings();
    if(name==="gameplan") renderFormationLabel();
    save();
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function renderFormationLabel(){
    $("#currentFormationLabel").textContent=state.formation;
    $("#currentPlaystyleLabel").textContent=state.playstyle;
    $("#collectiveStrength").textContent=String(state.collective);
  }
  function renderFormation(){
    $("#formationValue").textContent=state.formation;
    $("#attackingValue").textContent=state.attackingFormation;
    $("#defendingValue").textContent=state.defendingFormation;
    $("#fluidSwitch").classList.toggle("on",!!state.fluid);
    $("#currentFormationLabel").textContent=state.formation;
    Object.entries(formationPositions[state.formation]||formationPositions["5-2-1-2"]).forEach(([slot,xy])=>{
      const el=$(`[data-slot="${slot}"]`);
      if(el){el.style.left=xy[0]+"%";el.style.top=xy[1]+"%";}
    });
    renderFormationLabel(); save();
  }
  function renderSettings(){
    const map={
      "Smart Assist":"smart","Control Type":"control","Directional Stick":"stick",
      "Cursor Change":"cursor","Movement Input Range":"range","Vibration":"vibration"
    };
    Object.entries(map).forEach(([key,id])=>{
      const el=$("#v-"+id); if(el)el.textContent=state.settings[key]+"　›";
    });
  }
  function openModal(title,body,footer){
    $("#modalTitle").textContent=title;
    $("#modalBody").innerHTML=body;
    $("#modalFooter").innerHTML=footer||'<button class="primary-blue" data-action="close-modal">Done</button>';
    $("#modalBackdrop").classList.remove("hidden");
  }
  function closeModal(){$("#modalBackdrop").classList.add("hidden");}
  function choiceModal(title,choices,current,onChoose){
    const html='<div class="choice-list">'+choices.map(c=>`<button class="choice-option ${c===current?'selected':''}" data-choice="${escapeHtml(c)}"><span>${escapeHtml(c)}</span><span>${c===current?'✓':'›'}</span></button>`).join("")+'</div>';
    openModal(title,html,'<button class="primary-blue" data-action="close-modal">Done</button>');
    $("#modalBody").dataset.choiceType=title;
    $("#modalBody")._onChoose=onChoose;
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function playerModal(slot){
    const data=slotData[slot]||slotData["cf-left"], role=slotRoles[slot]||"Player";
    const image=$(`[data-slot="${slot}"] img`)?.src||"";
    openModal(data.name,`
      <div class="profile-modal">
        <img src="${image}" alt="${escapeHtml(data.name)}">
        <div class="profile-meta"><strong>${role} · ${data.rating}</strong><p>${escapeHtml(data.club)} · ${escapeHtml(data.country)}</p><p>${escapeHtml(data.skills)}</p></div>
        <div class="profile-attributes"><span>Overall<br><b>${data.rating}</b></span><span>Position<br><b>${role}</b></span><span>Team<br><b>Madrid Chamartin B</b></span></div>
      </div>`);
  }
  function modalText(title,body,actionLabel="Done"){
    openModal(title,`<div style="font-size:19px;line-height:1.45;color:#383943">${body}</div>`,
      `<button class="primary-blue" data-action="close-modal">${actionLabel}</button>`);
  }
  function selectMode(mode){
    if(mode==="First Pitch"){
      modalText(mode,"The supplied reference recording shows the First Pitch match flow. Continue to the gameplay reference preview?", "Continue");
      $("#modalFooter").innerHTML='<button class="primary-blue" data-action="start-match">Continue</button>';
      return;
    }
    modalText(mode,`<p>Selected mode: <b>${escapeHtml(mode)}</b></p><p>The recording shows mode selection and event entry. This private build uses the supplied match recording for the in-match visual reference.</p>`,"Close");
    $("#modalFooter").innerHTML='<button class="primary-blue" data-action="start-match">Enter Match Preview</button>';
  }
  function updateControlSide(side){
    state.controlSide=side;
    $$(".control-tab").forEach(b=>b.classList.toggle("active",b.dataset.controlSide===side));
    $(".attack-actions").classList.toggle("hidden",side!=="attacking");
    $(".defend-actions").classList.toggle("hidden",side!=="defending");
    save();
  }
  function action(actionName,el){
    switch(actionName){
      case "close-modal": closeModal(); break;
      case "promo-prev": state.promoIndex=state.promoIndex===0?2:state.promoIndex-1; updatePromo();break;
      case "promo-next": state.promoIndex=state.promoIndex===2?0:state.promoIndex+1; updatePromo();break;
      case "promo-detail": modalText(el.dataset.promo||"Featured event","This featured banner is taken from the first supplied application recording. The artwork is displayed without stretching.");break;
      case "daily": modalText("Daily Game","Daily Game is shown as a home shortcut in the supplied recording.");break;
      case "friends": modalText("Friends","Friends and user-related notifications appear in the top action bar in the supplied recording.");break;
      case "inbox": modalText("Inbox","Event Reward: Spanish League Champions<br><small>Exp. 10,000 Token ×1</small><hr>Event Reward: Spanish League Champions<br><small>10,000 GP</small><hr>Event Reward: Spanish League Champions<br><small>Exp. 10,000 Token ×1</small>");break;
      case "badges": modalText("Badges","The badges screen is represented by this entry. The supplied recording shows a multi-column grid of collected badges.");break;
      case "user-info": modalText("User Personal Information","Account details panel from the Extras section.");break;
      case "gallery": modalText("Gallery","View gallery content from the Extras section.");break;
      case "block-list": modalText("Block List","No blocked users are recorded in this local preview.");break;
      case "shop-details": modalText("Product Details","Featured player pack details, remaining draws and displayed currency.");break;
      case "academy-open": modalText("Academy","Training step opened. The reference video shows tutorial cards under Academy.");break;
      case "mode-guide": modalText("Mode Guide","Choose Tournament, Events, eFootball League or First Pitch to enter a mode.");break;
      case "select-mode": selectMode(el.dataset.mode||"Match");break;
      case "start-match": closeModal();navTo("live-match");break;
      case "video-toggle": {
        const v=$("#matchVideo");
        if(v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{});}else v.pause();
        break;
      }
      case "toggle-sound": {
        const v=$("#matchVideo");v.muted=!v.muted;el.textContent=v.muted?"Sound Off":"Sound On";
        if(!v.muted&&v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{});}
        break;
      }
      case "match-history": modalText("Match History","Match results and previous fixture information.");break;
      case "event-settings": modalText("Event Settings","Event setup and match preferences.");break;
      case "advice": modalText("Advice","The Advice section contains game guidance.");break;
      case "manager-details": openModal("José Mourinho",`<div class="profile-modal"><img src="assets/manager-mourinho.jpg" alt="Manager portrait"><div class="profile-meta"><strong>Manager Details</strong><p>Team playstyle: ${escapeHtml(state.playstyle)}</p><p>Collective Strength: ${state.collective}</p></div></div>`);break;
      case "club-details": openModal("Madrid Chamartin B",`<div class="profile-modal"><img src="assets/club-mdc.jpg" alt="Club crest"><div class="profile-meta"><strong>Team Details</strong><p>Madrid Chamartin B</p><p>Collective Strength: ${state.collective}</p></div></div>`);break;
      case "shirt-home": modalText("Strip Settings","Home strip preview selected.");break;
      case "shirt-away": modalText("Strip Settings","Away strip preview selected.");break;
      case "fluid-toggle": state.fluid=!state.fluid;renderFormation();toast("Fluid Formation "+(state.fluid?"On":"Off"));break;
      case "choose-formation": choiceModal("Formation",Object.keys(formationPositions),state.formation,v=>{state.formation=v;renderFormation();});break;
      case "choose-attacking": choiceModal("Attacking Formation",Object.keys(formationPositions),state.attackingFormation,v=>{state.attackingFormation=v;renderFormation();});break;
      case "choose-defending": choiceModal("Defensive Formation",Object.keys(formationPositions),state.defendingFormation,v=>{state.defendingFormation=v;renderFormation();});break;
      case "auto-pick": state.collective=3205;renderFormation();toast("Reference starting XI restored.");break;
      case "move-mode": state.moveMode=!state.moveMode;state.swapFirst=null;toast(state.moveMode?"Move mode: select two player cards to swap positions.":"Move mode off.");break;
      case "swap-sides":
        $$("#pitchCards .player-card").forEach(card=>{
          const left=parseFloat(card.style.left)||0;card.style.left=(100-left)+"%";
        });
        toast("Player positions mirrored.");break;
      case "camera-mode": modalText("Camera View","The reference Game Plan shows a pitch camera-view control. Select the icon to preview the camera option.");break;
      case "load-plan": modalText("Load Game Plan","Current saved formation: "+state.formation+". Stored locally on this device.");break;
      case "reset-controls": updateControlSide("attacking");toast("Control layout reset to default preview.");break;
      case "move-controls": toast("Control layout edit mode selected.");break;
      case "daily": modalText("Daily Game","Daily Game section selected.");break;
    }
  }
  const settingOptions={
    "Smart Assist":["On","Off"],
    "Control Type":["Virtual Pad","Touch & Flick"],
    "Directional Stick":["Fixed","Floating"],
    "Cursor Change":["Assisted","Semi-Assisted","Manual"],
    "Movement Input Range":["Narrow","Medium","Wide"],
    "Vibration":["On","Off"]
  };
  document.addEventListener("click",e=>{
    const nav=e.target.closest("[data-screen]");
    if(nav){e.preventDefault();navTo(nav.dataset.screen);return;}
    const control=e.target.closest("[data-control-side]");
    if(control){updateControlSide(control.dataset.controlSide);return;}
    const setting=e.target.closest("[data-setting]");
    if(setting){
      const key=setting.dataset.setting;
      choiceModal(key,settingOptions[key]||[],state.settings[key],value=>{
        state.settings[key]=value;renderSettings();save();toast(key+" set to "+value);
      });return;
    }
    const choice=e.target.closest("[data-choice]");
    if(choice){
      const fn=$("#modalBody")._onChoose;
      if(fn)fn(choice.dataset.choice);
      $$(".choice-option").forEach(c=>c.classList.toggle("selected",c===choice));
      closeModal();return;
    }
    const card=e.target.closest("[data-slot]");
    if(card){
      const slot=card.dataset.slot;
      if(state.moveMode){
        if(!state.swapFirst){state.swapFirst=card;card.classList.add("selected");toast("Select another player card to swap.");}
        else if(state.swapFirst===card){card.classList.remove("selected");state.swapFirst=null;}
        else{
          const one=state.swapFirst,two=card;
          const a=[one.style.left,one.style.top],b=[two.style.left,two.style.top];
          one.style.left=b[0];one.style.top=b[1];two.style.left=a[0];two.style.top=a[1];
          one.classList.remove("selected");state.swapFirst=null;state.moveMode=false;toast("Player positions swapped.");
        }
      }else playerModal(slot);
      return;
    }
    const act=e.target.closest("[data-action]");
    if(act){action(act.dataset.action,act);return;}
  });
  $("#modalBackdrop").addEventListener("click",e=>{if(e.target===$("#modalBackdrop"))closeModal();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
  // Allow touch and mouse drag repositioning of player cards on the pitch.
  let dragCard=null,dragRect=null;
  $("#pitchCards").addEventListener("pointerdown",e=>{
    const card=e.target.closest(".player-card");if(!card||state.moveMode)return;
    dragCard=card;dragRect=$("#squadPitch").getBoundingClientRect();
    card.setPointerCapture?.(e.pointerId);
  });
  $("#pitchCards").addEventListener("pointermove",e=>{
    if(!dragCard||!dragRect)return;
    const x=Math.max(2,Math.min(98,((e.clientX-dragRect.left)/dragRect.width)*100));
    const y=Math.max(2,Math.min(94,((e.clientY-dragRect.top)/dragRect.height)*100));
    dragCard.style.left=x+"%";dragCard.style.top=y+"%";
  });
  ["pointerup","pointercancel","lostpointercapture"].forEach(type=>$("#pitchCards").addEventListener(type,()=>{dragCard=null;dragRect=null;}));
  // Restore saved reference settings and formation.
  renderFormation();renderSettings();updateControlSide(state.controlSide||"attacking");
  // Keep each promo card at the reference banner ratio without stretching the source crop.
  function updatePromo(){
    const windowEl=$(".promo-window"),track=$("#promoTrack");
    const width=windowEl.clientWidth,cardWidth=width*0.73,gap=18;
    const x=(width-cardWidth)/2-state.promoIndex*(cardWidth+gap);
    track.style.transform=`translateX(${x}px)`;
  }
  updatePromo();
  window.addEventListener("resize",updatePromo);
})();