/* Derived from MyPopPro tool/ameribenefit-data.js @ 5c158cd (branch connected).
   PREMIUMS AND HUMANA PRICES REMOVED - this is a public client page and carries no rates.
   Benefits, documents and phone numbers are unchanged, so this page and MyPopPro cannot disagree. */
/* AmeriBenefit (Everon / CHC) plans, prices, benefits and documents. Jesse, 12 Dec 2026: "they need to all be added for the
   experienced, with all brochures, the full treatment". One file feeds the Quote, the slide-outs, the side-by-side, the emails
   and the Carrier Hub cards, so they can't disagree.
   Prices: the carrier's agent rate sheet and the 38 plan-and-tier summaries of 9 Dec 2026 (608 figures, compared, no differences).
   Benefits: the 2027 coverage summaries (SBC). Where a summary and the SBC differ, the SBC is used (MM 8300: "no charge after deductible").
   Documents: our own copies in Optimum Carrier Library/AmeriBenefit/2027, opened signed out 12 Dec 2026. A re-issued document
   is written over the same copy, so the links below keep working.
   The medical check decides the tier. Inside one plan the tiers differ only in price. The membership fee is in NO carrier
   document we hold: the agent types it from the Everon portal, and a blank one is always said out loud, never guessed. */
(function(){
  var D=function(i){ return 'https://drive.google.com/file/d/'+i+'/view'; }, m=function(v){ return '$'+Number(v).toLocaleString('en-US'); };
  /* plan -> tier -> age band -> [member, + spouse, + children, family] */
  var RATES={"Copay-1750": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "Copay-2500": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "3": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "Copay-4250": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "3": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "Copay-7500": {"4": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "MM-2700": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "MM-5500": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "3": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "MM-8300": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "3": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "MM-9200": {"4": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "HSA-4500": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "3": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "HSA-8000": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "3": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "HSA-8700": {"4": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "VL-1250": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "VL-2750": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "3": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "VL-3900": {"1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "3": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "VL-7500": {"4": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, "CAT-10000": {"4": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "1": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "2": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "3": [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}};
  var DOC={
    'agent-faq':'19vNQbiZ6ZEj_Nb7d_P6fv-g5w8gN3MIq',
    'agent-humana-rates':'1H9B_zIo7Znic8NOIQ1cjAJGGV1lXHL02',
    'agent-quick-reference':'1f_GYs7p0zVtY_NHQZH0xjMqcuoZ-tt6T',
    'agent-rate-sheet':'1JVgUOZP5rEq5wyC2C6WPXfq2CSlp7P8-',
    'cares-plan':'1boAqJtCu6CqZgyQcX8lkO1c7B6VdBFkE',
    'compare-CAT':'10qamqoaQ2j8D8FR4xAunGaIavxk2zpha',
    'compare-Copay':'1HchBRdF0DvmIPRNUC6ezHCh6AXltYFeK',
    'compare-HSA':'1Cy6jbrLkDE9epEq2i1xiRLConCBs8Uar',
    'compare-MM':'1q7ehsxfzyuv5rkzDkhfNt81g8UKp2B-5',
    'compare-VL':'1wN52d5_NraZQI1e-GLOU9rwh9ZgvV5mA',
    'humana-dental-PPO-1500':'1QsBysfE5naKbM6nY94-9NpU5t9fav2SP',
    'humana-dental-PPO-Unlimited':'14hxHcVC3CT7Yjeq4niHK6anOz4I2H_Fv',
    'humana-dental-TRP-1500':'1EcNPRwYkWmk--gKZ6TBsjWMFErwECQ19',
    'humana-dental-TRP-Unlimited':'1XA_pC93oUbNcyHwPCk-TcKdNx7Avvqkg',
    'humana-id-cards':'1mAB2dYAYWNityK5pUjyAIxuxTvgUofys',
    'humana-life':'1S31EEzRncOpAJZGQyTH4cV2uSSYwNBRd',
    'humana-vision':'1qDwd--XX3cIQDygufZXFNgOUyk6tA--x',
    'lively-hsa':'1WYnoLMX3pHvSH8Lj2NtNWQX-g8nw64lp',
    'membership-Basic-Marketing-guide':'1R54NAE1pJQLpTrmETL9s6IgGvgoKOMmU',
    'membership-Basic-Member-guide':'1DZmqpKxdOtnI4R4SJqNhRrU4F6PNfY5d',
    'membership-Plus-Marketing-guide':'1Q3FjFRXZ_kWrb2lrsxKqmT6_cr2ulOQR',
    'membership-Plus-Member-guide':'1MjgqdoezYgJSJx0KCBGhLMh7k9R6ZGeV',
    'membership-Preferred-Marketing-guide':'106Wa0Md8W6jTh1PJ1E-WO3nL-bIUluw7',
    'membership-Preferred-Member-guide':'1WFNtZ0khzboWjzNgu3HfEyMHoE8ZYV02',
    'plandoc-CAT-10000':'1syjPPO4BggXL09_hb6FFG3WIlsh6EdAs',
    'plandoc-CAT-10000-t4':'1aMKz0DnsKiAh-jaEsv9tzQbf9AzQlBQF',
    'plandoc-Copay-1750_2500_4250':'10J4zKEaB5n_TApfFnolESSTnw9eX-8Tg',
    'plandoc-Copay-7500':'1GqK5p15wAzCgx_AX71zSBLMYQvnxAgli',
    'plandoc-HSA-4500_8000':'1o5Ro1V7RmndiNRPy-5J4CIl894-Oz1tM',
    'plandoc-HSA-8700':'17GBOhYRPHe04f8kK8QBGNFjKPC4jgPmJ',
    'plandoc-MM-2700_5500':'1lJXET1fLOtF42bjxNhzKZvZYqJAmf2ZP',
    'plandoc-MM-8300':'1Clxww3wx12HfdB_LwhK3anU2PrqTsPMo',
    'plandoc-MM-9200':'156BHouNzPUbB8YpRouhEWtjSgl_ruuZy',
    'plandoc-VL-1250_2750_3900':'1YOE2eL0DEm7vOA2H3-DgCXL5es4WUDKA',
    'plandoc-VL-7500':'1fOAWSUCdxVXNbWFOD35GEJ2KtJT4OV0U',
    'retirement-flyer':'1ad9uwq-1mAMhDOO0fkNhfbHBnTS9cCqi',
    'retirement-futureplan':'1lcPdiXfQiESHOeJ6IZl2hF5l1iOthTGm',
    'retirement-vestwell-guide':'136AhE2G9SiLgs1-cKsb6QQjlnV-pDG3E',
    'sbc-CAT-10000':'1_BkR9NyX9o6DPktuujUr5M_hNs4MHwIL',
    'sbc-CAT-10000-t4':'1VDd8Z2Wt72goo2mpCSmrZFhtFZDPBQZt',
    'sbc-Copay-1750':'1WbcBztvAV_Yr5E7S6KJstKM40m_m9Zn4',
    'sbc-Copay-2500':'18-_MwC7qWglu-zNYJ4puBD2RysEG7Wx4',
    'sbc-Copay-4250':'17TS0KcwY3sH-_LsayPlVTjASACbgyp2b',
    'sbc-Copay-7500':'1LifAPl5Vi3MlbMhNGQflZc8zMFLvcqpq',
    'sbc-HSA-4500':'1YfovAFKKpcrisUz43Yxe8P5SEYWswLQ6',
    'sbc-HSA-8000':'1OsKjqPqe0FycEeLfTi7m31AzS0aHRsx3',
    'sbc-HSA-8700':'1PyPcPhOZl5Sw9Pb8pXfcypzkH7zyOBlF',
    'sbc-MM-2700':'1jJg7HBfwqjzBMczA1z0_TPoilXvDuC5O',
    'sbc-MM-5500':'1I19eKvL04wSrhMWVk3jCl-UF2zS03WKs',
    'sbc-MM-8300':'1uV4RcjEffHbfzqNfLa73MYKxu7mvzySY',
    'sbc-MM-9200':'1EQaF74cl75Bnm_qQJF0zv8X6IB-CTVrp',
    'sbc-VL-1250':'1TnPMjUK6Q2ZjQjywYZJRgNWEmEfWsk5S',
    'sbc-VL-2750':'1CcFStTSSWzn6C-4bV_Ep7ow1BqsBMiyT',
    'sbc-VL-3900':'1BEsLDiwO8e_BfCp0a7zhu0yTZ8GPazhS',
    'sbc-VL-7500':'1p7MaiDXAOnRZdYIINTEg03oF6z2Q0SOR',
    'sum-CAT-10000-t1':'1HuhycbHFI3cZ5SA14m3xmotH9-VLJIX8',
    'sum-CAT-10000-t2':'19DASpk3Tt7oHvJGIEMCGafmOrc3CkWhu',
    'sum-CAT-10000-t3':'1_CVsTalyhpoD1F_Wk9sPIyNnXLp824XV',
    'sum-CAT-10000-t4':'1w1BkxTHiStXwGR2UUMwuX7eYhakWqr2S',
    'sum-Copay-1750-t1':'1VH-8eYxC2wAR0k83KiGV5BpE79lKpbQF',
    'sum-Copay-1750-t2':'11HCbpX3cd4-seOAliddD0N8hjctQU7vt',
    'sum-Copay-2500-t1':'1j760te1KguCvpLUs0PGoz1wIIAR4Ma6m',
    'sum-Copay-2500-t2':'121c23Xyo-cr1ToFTktNnUSvq7hX9s8K3',
    'sum-Copay-2500-t3':'1n5uNYTzWAhBm7TP9SkDMeVNAcRFBSjgx',
    'sum-Copay-4250-t1':'1jYZ4ssGR5s_okiFbxU2WcdY5akAZMAs1',
    'sum-Copay-4250-t2':'1TFLYDK6P8dgE9vtR19J1mPBPVPE7ntE8',
    'sum-Copay-4250-t3':'1sLVtufqvYSkshExSb1sPW7Qf2GEfuEUf',
    'sum-Copay-7500-t4':'1Y7y5JCZPlmm76Ye-rnxYKVaNGoLFTM5Z',
    'sum-HSA-4500-t1':'1l-BNuPsA7Hl6WoDsHKqWwwTT9yeBGZ7K',
    'sum-HSA-4500-t2':'1ydCUp980JwJLZiEn8t4_mo_RLqJYAItX',
    'sum-HSA-4500-t3':'1o14v32fVyZx_P2ks9Jpf2xi3X0tnSd91',
    'sum-HSA-8000-t1':'1tPZoe-QwDDpjC7P5YnQtdP3dz5hnV1FG',
    'sum-HSA-8000-t2':'1gnZo-9lz-JlJ0p4veX8Oway7Nl7WZN8v',
    'sum-HSA-8000-t3':'1oeSbI99DqwXZX2MZB8wMmpOwN2BvCKaQ',
    'sum-HSA-8700-t4':'1toqp-DsicOhWHI7KYiSsopn6XViYOX8g',
    'sum-MM-2700-t1':'1arRPKhRsUBgHIrxPfaRmfIp7e2xB_jFZ',
    'sum-MM-2700-t2':'1o9Ba2wqxIudVSgWaJclMTt7rftlkRaNw',
    'sum-MM-5500-t1':'1T4ClpMXhCOjN3y_rTaxNRvJEc6hz94Hl',
    'sum-MM-5500-t2':'1f1rJuyPcbKl5a5BeRZbiY1T1trKd5tW1',
    'sum-MM-5500-t3':'1o5sw8Ca4OsOSsY_jMnqPCtRq57UKZHFK',
    'sum-MM-8300-t1':'1ZmDBfdCYkgHF0cw4owbzzyI81sk0CjHt',
    'sum-MM-8300-t2':'1q_DaVMAdKueUod_VNOxFIGI3RVqeuxbr',
    'sum-MM-8300-t3':'11kdD6YjAo8-S7lWA9mi5rm_jx38z24_S',
    'sum-MM-9200-t4':'1tTvVAX6-N9RnMnZC_h4hNbnVoD04_ZIP',
    'sum-VL-1250-t1':'12SjRZjna-QNf8DzecMKq95af9lgx5rvx',
    'sum-VL-1250-t2':'161qmSX-CVpHtijUcNi_E023JNU5tK2qy',
    'sum-VL-2750-t1':'1JBCUT_mhqFUJs-TYk8LrQdYagdfEcsEH',
    'sum-VL-2750-t2':'1lI_uFhks_gAHzWewGWr9unqCV2e-TtS8',
    'sum-VL-2750-t3':'1KRwC_Jx2QyMFcaa9yWQnqeJqsW84nkCd',
    'sum-VL-3900-t1':'1y2e1YLIedL-AAjM9tmGjifdiM7xc6DAB',
    'sum-VL-3900-t2':'1DBUETeS_zj5oVPT4_GaGHAl2BjdfHDGC',
    'sum-VL-3900-t3':'1scuVclDJwuPwqTzbzkwWyp-18s8cS0Ok',
    'sum-VL-7500-t4':'1fjtc4SETuO6XvMNTo8k-7CdRuhEnLO1H',
    'drugs-full':'1Vaz5x6HkSRL-SwTGVSPKAhcyF87BJr0n','drugs-generic':'1zruCZ9hyPuyehopdAlwAvhEZxYxe_oY9','medcheck':'1d5Sq8DN4DV_2HJd9J3WCAuHqJzmgFbcS'};
  var T={i:0,s:1,c:2,f:3}, BANDS=[[18,29],[30,44],[45,54],[55,64]];
  var FAM={Copay:{n:'Copay',long:'Copay PPO',net:'cigna'},MM:{n:'Major Medical',long:'Major Medical',net:'cigna'},HSA:{n:'HSA',long:'HSA',net:'cigna'},VL:{n:'Visit Limit',long:'Visit Limit',net:'phcs'},CAT:{n:'Catastrophic',long:'Catastrophic',net:'cigna'}};
  var TRP=['AK','GA','LA','SD','TX','WV'];   /* Humana: Traditional Preferred here, PPO everywhere else */
  var A=window.AMERIBEN={read:'9 December 2026',age:[18,64],no:['AK','DE','HI','MD','MN','NH','VT','WA'],fam:FAM,rates:RATES,doc:function(k){ return DOC[k]?D(DOC[k]):''; },docKeys:Object.keys(DOC),
    levels:['Basic','Plus','Preferred'],
    /* Humana through AmeriBenefit: [member, + spouse, + children, family] */
    humana:{den:{},vis:[0,0,0,0],life:0},
    portal:'https://portal.everon.tech',agentSupport:'https://support.everon.tech/support/ameribenefit-agent-support',memberSupport:'https://support.everon.tech/support/ameribenefit-member-support',hub:'https://employeewellnesshub.app/login',
    tel:{member:'800-992-8044',agent:'636-773-3017',marpai:'844-573-3322',tpax:'844-700-8729',doc:'940-548-3362',docbh:'866-890-3741'}};
  A.keys=Object.keys(RATES);
  A.split=function(k){ var x=String(k||'').split('-'); return {f:x[0],d:+x[1]||0}; };
  A.name=function(k){ var x=A.split(k); return (x.f==='MM'?'Major Medical ':x.f==='VL'?'Visit Limit ':x.f==='CAT'?'Catastrophic ':x.f+' ')+x.d.toLocaleString('en-US').replace(/,/g,x.d>=10000?',':''); };
  A.tiers=function(k){ return Object.keys(RATES[k]||{}).map(Number); };
  A.sold=function(st){ return !st||A.no.indexOf(st)<0; };
  A.atTier=function(t){ return A.keys.filter(function(k){ return A.tiers(k).indexOf(+t)>=0; }); };
  /* a plan that isn't sold at a tier: the closest deductible in the same family that is */
  A.fit=function(k,t){ if(A.tiers(k).indexOf(+t)>=0) return k; var x=A.split(k); return A.atTier(t).filter(function(j){ return A.split(j).f===x.f; }).sort(function(a,b){ return Math.abs(A.split(a).d-x.d)-Math.abs(A.split(b).d-x.d); })[0]||k; };
  A.price=function(){ return null; };
  A._priceRemoved=function(k,t,age,hh){ var r=(RATES[k]||{})[t]; age=+age; if(!r||T[hh]==null) return null; for(var i=0;i<BANDS.length;i++) if(age>=BANDS[i][0]&&age<=BANDS[i][1]) return r[i][T[hh]]; return null; };
  A.denNet=function(st){ return TRP.indexOf(String(st||'').toUpperCase())>=0?'TRP':'PPO'; };
  A.denPrice=function(){ return 0; };
  A._denPriceRemoved=function(st,k,hh){ var r=A.humana.den[A.denNet(st)+'|'+k]; return r&&T[hh]!=null?r[T[hh]]:0; };
  A.visPrice=function(){ return 0; };
  A._visPriceRemoved=function(hh){ return A.humana.vis[T[hh]]||0; };
  A.denName=function(k){ return k==='ort'?'Humana dental, unlimited, with braces':'Humana dental, $1,500 a year'; };

  /* ---- what each plan pays, in numbers ---- */
  A.terms=function(k,t){ var x=A.split(k), f=x.f, d=x.d, hi=(d===7500&&(f==='Copay'||f==='VL'))||d===9200||f==='VL'||(f==='CAT'&&+t===4);
    var oop=f==='HSA'?8700:f==='CAT'&&+t!==4?10000:hi?12000:10200;
    var o={ded:d,oop:oop,f:f};
    if(f==='Copay') o.major={oop:oop,ded:d,copay:true,coins:20,visit:50,urgent:90,er:1000,adm:2500,osurg:3500,imaging:250};
    else if(f==='VL') o.major={oop:oop,ded:d,copay:true,visit:50,urgent:90,er:1000,adm:2000,osurg:850,imaging:350};
    else if(f==='MM') o.major={oop:oop,ded:d,coins:d===8300?0:20,visit:50,urgent:90};
    else if(f==='HSA') o.major={oop:oop,ded:d,coins:d===8700?0:20,visit:0,urgent:0};
    else o.major={oop:oop,ded:d,coins:+t===4?20:0,visit:0,urgent:0};
    return o; };
  /* The hospital bill the add-ons are sized against: the deductible, plus the copay for being admitted where the plan has one */
  A.stay=function(k){ var j=A.terms(k,A.tiers(k)[0]); return j.ded+(j.major.adm||0); };

  /* ---- the slide-out and the side-by-side ---- */
  A.ben=function(c,st){ var k=c.p,t=c.t,x=A.split(k),f=x.f,d=x.d,q=A.terms(k,t),R=function(l,v,n){ return n?{label:l,value:v,note:n}:{label:l,value:v}; }, fam2=function(v){ return m(v)+' · '+m(v*2)+' family'; };
    var AD=' after the deductible', nc='No charge'+AD, co=q.major.coins===0&&!q.major.copay?nc:'20%'+AD, net=FAM[f].net==='phcs'?'PHCS PPO, in network only':'Cigna PPO', pre='Has to be approved first. Skip it and the plan can pay half, or nothing.';
    var WAIT='Surgery and procedures you choose to have aren’t covered in the first 90 days. Preventive care and emergencies are.';
    var live=R('Telemedicine (Our Live Doc)','$0','Primary and urgent care 940-548-3362. Counseling 866-890-3741.'), PAP='Not covered. A patient assistance program is available';
    var key=[R('Network',net,f==='VL'?'Nothing out of network is covered, apart from emergencies.':'Out of network: the deductible and the out-of-pocket limit are double, and the plan pays half.'),
      R('Deductible',fam2(d),f==='HSA'||f==='CAT'?'Almost everything waits for it. Preventive care and telemedicine don’t.':'Doctor visits, labs, X-rays and prescriptions don’t wait for it.'),
      R('Out-of-pocket max',fam2(q.oop),'In network, for a calendar year.'),R('Preventive care','$0','Before the deductible.')], care=[], rx=[], hosp=[], more=[], lim='', wait=R('First 90 days','No elective surgery or procedures',WAIT);
    if(f==='Copay'||f==='VL'){ var V=f==='VL';
      key.push(R('Primary care visit','$50 copay',V?'Primary care, specialist and urgent care share 12 visits a year.':''),R('Hospital stay (inpatient hospital)',(V?'$2,000':'$2,500')+' copay per admission'+AD,(V?'Up to 10 days a stay, 3 stays a year. ':'')+'Surgery during the stay is another $2,500, and the anesthesia and physician services $250 each. '+pre));
      care=[R('Specialist visit','$75 copay',V?'Counts toward the 12 visits. No referral needed.':'No referral needed.'),R('Urgent care','$90 copay',V?'Counts toward the 12 visits.':''),live,
        R('Labs','$75 copay',V?'3 a year.':'At an independent lab.'),R('X-ray','$100 copay',V?'3 a year.':''),R('Imaging: CT, MRI, PET',V?'$350 copay'+AD:'$250 copay',(V?'3 a year, counted with other tests. ':'The deductible doesn’t apply. ')+pre),
        R('Physical, speech and other therapy','$100 copay'+AD,V?'12 visits a year combined.':'16 visits a year combined.'),R('Chiropractor','$60 copay','12 visits a year.'),R('Mental health visit','$75 copay')];
      hosp=[R('Emergency room','$1,000 copay'+AD,V?'2 visits a year for accidents and 2 for injuries.':'In or out of network.'),R('Ambulance','$500 by land, $1,500 by air'+AD,'2 trips a year.'),R('Observation room',(V?'$1,000':'$1,500')+' copay'+AD,'48 hours or less, 2 a year.'),
        R('Outpatient surgery',(V?'$850':'$3,500')+' copay'+AD,(V?'$350 for the facility (3 a year) plus $500 for the surgeon (2 a year).':'$2,500 for the facility plus $1,000 for the surgeon.')+' Anesthesia and physician services are $250 each. '+pre),
        R('Inpatient surgery','$2,500 copay'+AD,V?'2 a year.':''),R('Chemotherapy and radiation',(V?'$250':'$350')+' copay'+AD,V?'10 visits a year, shared with infusions.':''),R('Dialysis',V?'Not covered':'$400 copay'+AD),R('Organ transplant',V?'Not covered':'$2,500 copay per admission'+AD),
        R('Skilled nursing or rehab stay',(V?'$150':'$125')+' a day'+AD,V?'10 days each a year.':'Skilled nursing 21 days, rehab 14 days a year.'),R('Mental health stay','$2,500 copay per admission'+AD),
        R('Pregnancy: office visits','$0'),R('Childbirth (delivery)',(V?'$500':'$2,500')+' copay'+AD),R('Home health care','$50 copay'+AD,'10 visits a year.'),R('Medical equipment','$50 an item'+AD,(V?'5':'12')+' items a year.')];
      rx=[R('Generic drugs','$0','Preventive drugs too.'),R('Preferred brand drugs',PAP),R('Non-preferred brand',PAP),R('Specialty drugs',PAP,'GLP-1 drugs included.')];
      lim=V?'12 doctor visits a year (primary, specialist and urgent care together), 3 labs, 3 X-rays, 3 scans, 10 hospital days a stay and 3 stays a year':'16 therapy visits and 12 chiropractic visits a year'; }
    else if(f==='MM'){
      key.push(R('Primary care visit','$50 copay'),R('Hospital stay (inpatient hospital)',co,pre));
      care=[R('Specialist visit','$75 copay','No referral needed.'),R('Urgent care','$90 copay'),live,R('Labs','$50 copay','At an independent lab.'),R('X-ray','$100 copay'),R('Imaging: CT, MRI, PET',co,pre),R('Physical, speech and other therapy','$75 copay','24 visits a year combined.'),R('Chiropractor','$75 copay','20 visits a year.'),R('Mental health visit','$75 copay')];
      hosp=[R('Emergency room',co,'In or out of network.'),R('Ambulance',co),R('Outpatient surgery',co,pre),R('Chemotherapy and radiation',co,'30 days a year. Not covered out of network.'),R('Dialysis',co,'Short-term only.'),R('Organ transplant',co,'In network only.'),R('Skilled nursing or rehab stay',co,'30 days each a year.'),R('Pregnancy: office visits','$0'),R('Childbirth (delivery)',co),R('Home health care',co,'30 visits a year, in network only.'),R('Medical equipment',co,'12 items a year.')];
      rx=[R('Generic drugs','$20 copay','Preventive drugs are $0.'),R('Preferred brand drugs','$180 copay'),R('Non-preferred brand','$220 copay'),R('Specialty drugs','$550 copay for GLP-1 drugs','The plan has no separate specialty tier.')];
      lim='24 therapy visits and 20 chiropractic visits a year'; }
    else { var H=f==='HSA';
      key.push(R('Primary care visit',co),R('Hospital stay (inpatient hospital)',co,pre));
      care=[R('Specialist visit',co,'No referral needed.'),R('Urgent care',co),live,R('Labs',co),R('X-ray',co),R('Imaging: CT, MRI, PET',co,pre),R('Physical, speech and other therapy',co,'24 visits a year combined.'),R('Chiropractor',co,'20 visits a year.'),R('Mental health visit',co)];
      hosp=[R('Emergency room',co),R('Ambulance',co),R('Outpatient surgery',co,pre),R('Skilled nursing or rehab stay',co,'30 days each a year.'),R('Pregnancy: office visits','$0'),R('Childbirth (delivery)',co),R('Home health care',co,'60 visits a year.')];
      rx=H?[R('Generic drugs','$20 copay'+AD,'Preventive drugs are $0 before it.'),R('Preferred brand drugs','$180 copay'+AD),R('Non-preferred brand','$220 copay'+AD),R('Specialty drugs','$550 copay'+AD+' for GLP-1 drugs','The plan has no separate specialty tier.')]
        :[R('Generic drugs','$0','Preventive drugs too.'),R('Preferred brand drugs',PAP),R('Non-preferred brand',PAP),R('Specialty drugs',PAP,'GLP-1 drugs included.')];
      lim='24 therapy visits and 20 chiropractic visits a year'; if(H) more.push(R('Health savings account','Works with one','AmeriBenefit uses Lively, 888-576-4837.')); }
    more=[R('Visit limits',lim),wait].concat(more);
    var S=[{title:'Doctor visits & tests',rows:care},{title:'Prescriptions',rows:rx},{title:'Hospital, surgery & emergencies',rows:hosp},{title:'Limits & waiting periods',rows:more}];
    var H2=[]; if(c.den){ var trp=A.denNet(st)==='TRP', un=c.den==='ort'; H2.push(R('Humana dental: yearly maximum',un?'No maximum':'$1,500','$50 a person, $150 a family deductible. Not on preventive care.'+(un?'':' Past the maximum, the plan still pays 30%.')),R('Humana dental: what it pays','Preventive 100%, basic 80%, major 50%',(trp?'Traditional Preferred network.':'PPO network.')+' No waits when they join with the plan.')); if(un) H2.push(R('Humana dental: braces','50%, up to $1,500 in a lifetime','Adults and children, after 12 months.')); }
    if(c.vis) H2.push(R('Humana vision','$10 exam, $10 lenses','$150 toward frames or contacts. Exam and lenses every 12 months, frames every 24.')); if(c.life) H2.push(R('Humana life insurance','$25,000','For the main member, with accidental death cover.'));
    if(H2.length) S.push({title:'Humana, in this price',rows:H2});
    return {code:'the '+A.name(k)+' coverage summary (SBC), 2027',key:key,sections:S,notes:[
      'The client joins the AmeriBenefit association, and its monthly membership fee is on top of the plan price.',
      'Each member gets an email to authorize a medical check. It decides the price tier. The benefits are the same at every tier'+(f==='CAT'?', except Tier 4, which has a higher out-of-pocket limit':'')+'.',
      WAIT,'Surgery, hospital stays, scans and some other care have to be approved first. Emergencies never do, but the plan has to be told within 48 hours of being admitted.',
      'Main member 18 to 64. Not sold in '+A.no.join(', ')+'. The plan year is January to December.'].concat(f==='VL'?['Dialysis and organ transplants aren’t covered.']:[])}; };

  /* ---- documents: [name, url, what it is, agentOnly, short label] ---- */
  A.docs=function(c,all){ var k=c.p,t=c.t,x=A.split(k),n='AmeriBenefit '+A.name(k),L=[],add=function(a,key,b,ag,s){ var u=A.doc(key); if(u&&!L.some(function(y){ return y[1]===u; })) L.push([a,u,b,!!ag,s]); };
    var t4=x.f==='CAT'&&+t===4;
    add(n,'sum-'+k+'-t'+t,'Benefits and prices, 2027',0,'Benefits'); add(n+' SBC','sbc-'+k+(t4?'-t4':''),'Coverage summary (SBC), 2027',0,'SBC'); add(n+' drug list',x.f==='MM'||x.f==='HSA'?'drugs-full':'drugs-generic',x.f==='MM'||x.f==='HSA'?'Drug list':'Drug list: generics',0,'Drug list');
    if(c.den) add(A.denName(c.den),'humana-dental-'+A.denNet(c.st)+'-'+(c.den==='ort'?'Unlimited':'1500'),'Dental summary',0,'Dental'); if(c.vis) add('Humana vision','humana-vision','Vision summary',0,'Vision'); if(c.life) add('Humana life insurance','humana-life','Life summary',0,'Life');
    if(!all) return L;
    /* Jesse, 12 Dec: the plan comparison, price sheet, quick reference and questions live on the Carrier Hub, not here */ add(n+' plan document',A.plandoc(k,t),'The full plan document',0,'Plan document');
    if(x.f==='HSA') add('Lively HSA','lively-hsa','Opening the savings account',0,'HSA account'); if(c.lvl) add(c.lvl+' membership','membership-'+c.lvl+'-Member-guide','What the membership includes',0,'Membership');
    if(c.den||c.vis||c.life) add('Humana prices','agent-humana-rates','Dental, vision and life',1,'Humana prices');
    return L; };
  A.plandoc=function(k,t){ var x=A.split(k); if(x.f==='CAT') return 'plandoc-CAT-10000'+(+t===4?'-t4':''); return Object.keys(DOC).filter(function(y){ return y.indexOf('plandoc-'+x.f+'-')===0&&y.split('-').slice(2).join('-').split('_').indexOf(String(x.d))>=0; })[0]||''; };

  /* ---- Carrier Hub cards (the standard plan card). One card a plan, each tier's own sheet on it. ---- */
  var X=function(l,key,ico,sub){ return {label:l,url:A.doc(key),ico:ico||'📑',sub:sub||''}; };
  var CIG={url:'https://hcpdirectory.cigna.com/web/public/consumer/directory',label:'Cigna PPO directory',sub:'Cigna PPO, Choice Fund PPO'}, PH={url:'https://providersearch.multiplan.com/',label:'PHCS search',sub:'PHCS, in network only'};
  var UW={label:'Medical check',url:D(DOC.medcheck),sub:'Agents only'}, NOT='Not sold in '+A.no.join(', ');
  var LINE={Copay:'then a set copay for the hospital and surgery.',MM:'$50 doctor visits before it.',HSA:'and you can pair it with a savings account.',VL:'with a set number of visits a year.',CAT:'then covered care is paid in full.'};
  A.plans=A.keys.map(function(k){ var x=A.split(k), T0=A.tiers(k), n=A.name(k), q=A.terms(k,T0[0]), full=x.f==='MM'||x.f==='HSA';
    var line=m(x.d)+' deductible, '+m(x.d*2)+' for a family. '+(x.f==='MM'&&x.d===8300?'$50 doctor visits before it. Then the hospital is paid in full.':x.f==='HSA'&&x.d===8700?'Then covered care is paid in full. Works with a savings account.':(LINE[x.f].charAt(0).toUpperCase()+LINE[x.f].slice(1)));
    return {fam:FAM[x.f].long,name:n,full:'AmeriBenefit '+n,key:k,line:line,
      brochure:{label:n+' benefits and prices',url:A.doc('sum-'+k+'-t'+T0[0]),sub:'Tier '+T0[0]+', 2027'},
      formulary:{label:'Drug list',url:D(DOC[full?'drugs-full':'drugs-generic']),sub:full?'Brands and generics':'Generics only'},network:x.f==='VL'?PH:CIG,uw:UW,
      extra:T0.slice(1).map(function(t){ return X('Tier '+t+' benefits and prices','sum-'+k+'-t'+t,'📄','2027'); }).concat([X('Coverage summary (SBC)','sbc-'+k,'📑','2027')]).concat(x.f==='CAT'?[X('Coverage summary (SBC), Tier 4','sbc-CAT-10000-t4','📑','Higher out-of-pocket limit')]:[])
        .concat([Object.assign(X('Compare the '+FAM[x.f].long+' prices','compare-'+x.f,'⚖️','Every plan and tier'),{exp:1}),X('Full plan document',A.plandoc(k,T0[0]),'📘','2027')]).concat(x.f==='HSA'?[X('Open the savings account','lively-hsa','💵','Lively')]:[]),
      states:NOT,notes:T0[0]===4?'Only offered when the medical check comes back Tier 4.':T0.indexOf(3)<0?'Sold at Tier 1 and Tier 2 only.':'Sold at Tiers 1, 2 and 3'+(x.f==='CAT'?', and at Tier 4 with a $12,000 out-of-pocket limit.':'.')}; })
    .concat([['PPO','1500','Humana dental, $1,500 a year','Not sold in AK, GA, LA, SD, TX or WV. Those states get Traditional Preferred.'],['PPO','Unlimited','Humana dental, unlimited, with braces','Not sold in AK, GA, LA, SD, TX or WV. Those states get Traditional Preferred.'],['TRP','1500','Humana dental, $1,500 a year (Traditional Preferred)','Only in AK, GA, LA, SD, TX and WV.'],['TRP','Unlimited','Humana dental, unlimited, with braces (Traditional Preferred)','Only in AK, GA, LA, SD, TX and WV.']].map(function(y){
        return {fam:'Humana add-ons',addon:1,name:y[2].replace('Humana dental, ','Dental: '),full:y[2],line:y[1]==='1500'?'Preventive 100%, basic 80%, major 50%. $1,500 a year, then 30%.':'Preventive 100%, basic 80%, major 50%. No yearly maximum. Braces 50%, up to $1,500 in a lifetime.',brochure:{label:'Dental summary',url:A.doc('humana-dental-'+y[0]+'-'+y[1]),sub:'Humana, 2027'},states:y[3],extra:[X('Humana ID cards','humana-id-cards','🪪','How members get them')]}; }))
    .concat([{fam:'Humana add-ons',addon:1,name:'Vision 150',full:'Humana vision',line:'$10 exam, $10 lenses, $150 toward frames or contacts.',brochure:{label:'Vision summary',url:A.doc('humana-vision'),sub:'Humana'}},
      {fam:'Humana add-ons',addon:1,name:'Life insurance, $25,000',full:'Humana basic life',line:'For the main member, with accidental death cover.',brochure:{label:'Life summary',url:A.doc('humana-life'),sub:'Humana'}}])
    .concat(A.levels.map(function(l){ return {fam:'Membership',addon:1,name:l+' membership',full:'AmeriBenefit '+l+' membership',line:'Every client joins the association at one of the three levels. The monthly fee is in the Everon portal.',brochure:{label:l+' membership guide',url:A.doc('membership-'+l+'-Marketing-guide'),sub:'For clients'},extra:[X('Member guide','membership-'+l+'-Member-guide','📘','After they join')]}; }));
  A.strip=function(){ var R=window.v2PlanRow; return '<div class="v2-with"><b>Goes with every AmeriBenefit plan</b><div class="v2-with-g">'+[X('High medical bills (CARES)','cares-plan','🛟','Expected costs over $35,000'),X('Retirement plan','retirement-flyer','🏦','Any membership level'),X('Retirement plan guide','retirement-vestwell-guide','📘','Vestwell'),X('Retirement services','retirement-futureplan','📘','FuturePlan')].map(function(x){ return R(x,x.ico,x.label); }).join('')+'</div></div>'
    +'<div class="v2-with v2-exponly"><b>For you, not the client</b><div class="v2-with-g">'+[X('Price sheet, every plan','agent-rate-sheet','💲'),X('Humana prices','agent-humana-rates','💲'),X('Quick reference','agent-quick-reference','☎️'),X('Questions and answers','agent-faq','❓')].map(function(x){ return R(x,x.ico,x.label); }).join('')+'</div></div>'; };
})();
