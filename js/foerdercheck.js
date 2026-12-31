(function(){
var s={};var $=function(q){return document.querySelector(q)};
var L={einsatz:{heiz:"Heizen & Kühlen (Luft-Luft-Wärmepumpe)",kuehl:"Nur Kühlen"},gebaeude:{b5:"Bestandsgebäude (mind. 5 Jahre)",b10:"Bestandsgebäude älter als 10 Jahre",neu:"Neubau (unter 5 Jahre)",gew:"Gewerbe"},nutzung:{tausch:"Selbstnutzer mit Heizungstausch",ergaenzung:"Selbstnutzer ohne Heizungstausch",vermieter:"Vermieter oder WEG"},einkommen:{"40":"Einkommensbonus niedrigere Stufe","30":"Einkommensbonus mittlere Stufe","10":"Einkommensbonus höhere Stufe","0":"Einkommensbonus nicht erfüllt/unsicher"}};
var CK='<i class="check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M4 12.5l5 5L20 6.5"/></svg></i>';
function li(a){return '<ul class="result-list">'+a.map(function(x){return '<li>'+CK+'<span>'+x+'</span></li>'}).join('')+'</ul>'}
function calc(){
 if(!s.einsatz)return null;
 if(s.einsatz==="kuehl")return {q:"20 %",p:"Steuerermäßigung § 35a EStG",t:"Für reine Kühlanlagen gibt es keinen Zuschuss. Privatpersonen können aber 20 % der reinen Arbeitskosten steuerlich geltend machen.",d:["Gilt für Arbeits-, nicht für Materialkosten","Rechnung und unbare Zahlung erforderlich","Tipp: Ein Gerät mit Heizfunktion kann KfW-förderfähig sein"],done:true};
 if(!s.gebaeude)return {partial:true};
 if(s.gebaeude==="neu"||s.gebaeude==="gew")return {q:"Individuell",p:s.gebaeude==="neu"?"Neubau":"Gewerbe",t:s.gebaeude==="neu"?"Die KfW-Heizungsförderung 458 gilt für Bestandsgebäude. Für Neubauten gibt es andere Wege – wir prüfen Ihr Vorhaben gern individuell.":"Für gewerbliche Objekte gelten eigene Förderbedingungen. Wir prüfen Ihr Vorhaben gern individuell und ehrlich.",d:["Kostenlose, unverbindliche Prüfung","Förderfähige Markengeräte","Fachgerechte Montage"],done:true};
 if(!s.nutzung)return {partial:true};
 var self=s.nutzung!=="vermieter";
 if(self&&!s.einkommen)return {partial:true};
 var q=30,parts=["30 % Grundförderung"];
 if(s.nutzung==="tausch"){q+=16;parts.push("+16 % Klimageschwindigkeitsbonus")}
 var inc=self?parseInt(s.einkommen,10):0;
 if(inc){q+=inc;parts.push("+"+inc+" % Einkommensbonus")}
 var cap=inc===40?80:70;var capped=q>cap;q=Math.min(q,cap);
 var d=parts.concat(["Außengerät BAFA-gelistet, mind. A++ im Heizbetrieb","Fachmontage durch Fachbetrieb","Antrag vor Vorhabensbeginn in „Meine KfW“"]);
 if(capped)d.splice(parts.length,0,"Gedeckelt auf "+cap+" % der förderfähigen Kosten");
 var alt=(self&&s.gebaeude==="b10")?"Alternative ohne Vorab-Antrag: 20 % Steuerbonus nach § 35c EStG über 3 Jahre (nicht mit KfW 458 kombinierbar).":"";
 return {q:(q>=70?"bis zu ":"")+q+" %",p:"KfW-Heizungsförderung 458",t:"Voraussichtlicher Zuschuss im Rahmen der gesetzlichen Förderhöchstgrenzen.",d:d,alt:alt,done:true};
}
function summary(r){var a=[];["einsatz","gebaeude","nutzung","einkommen"].forEach(function(k){if(s[k]&&!(k==="einkommen"&&(s.nutzung==="vermieter"||s.einsatz==="kuehl")))a.push(L[k][s[k]])});var t="Förder-Check: "+a.join(" · ");if(r&&r.done)t+=" → "+r.p+": "+r.q;return t}
function render(){
 var hide2=s.einsatz==="kuehl",hide3=hide2||s.gebaeude==="neu"||s.gebaeude==="gew",hide4=hide3||s.nutzung==="vermieter";
 document.querySelectorAll(".fc-step").forEach(function(el){var n=+el.dataset.step;el.hidden=(n===2&&hide2)||(n===3&&hide3)||(n===4&&hide4)});
 var total=hide2?1:hide3?2:hide4?3:4,done=["einsatz","gebaeude","nutzung","einkommen"].slice(0,total).filter(function(k){return s[k]}).length;
 $("#fc-bar").style.width=Math.round(done/total*100)+"%";
 var r=calc(),box=$("#fc-result");
 if(!r||r.partial){box.innerHTML='<p class="kicker">Ihr Ergebnis</p><h3>Noch '+(total-done)+' Schritt'+(total-done===1?'':'e')+'</h3><p class="note">Das Ergebnis erscheint hier live.</p>';return}
 box.innerHTML='<p class="kicker">'+r.p+'</p><p class="fc-quote">'+r.q+'</p><p>'+r.t+'</p>'+li(r.d)+(r.alt?'<p class="note"><strong>'+r.alt+'</strong></p>':'')+'<a class="btn btn-primary btn-block" href="#anfrage" id="fc-go">Weiter: Förder-Check &amp; Angebot anfragen</a><p class="note">Unverbindliche Ersteinschätzung – die verbindliche Prüfung erfolgt über KfW bzw. Steuerberatung.</p>';
 var sys=$("#system"),sb=$("#selection-box"),txt=summary(r);
 if(sys)sys.value=txt; if(sb){sb.hidden=false;sb.innerHTML="<strong>Ihr Förder-Check für Ihr persönliches Angebot</strong><p></p>";sb.querySelector("p").textContent=txt}
 var m=$("#nachricht"); if(m&&!m.value)m.placeholder="Bitte Förderung prüfen. Raumanzahl, Wunschtermin oder Hinweise";
}
document.querySelectorAll("#foerder-check .choice").forEach(function(b){b.addEventListener("click",function(){var q=b.dataset.q;s[q]=b.dataset.v;
 if(q==="einsatz"&&s.einsatz==="kuehl"){delete s.gebaeude;delete s.nutzung;delete s.einkommen}
 document.querySelectorAll('[data-q="'+q+'"]').forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});render()})});
render();})();
