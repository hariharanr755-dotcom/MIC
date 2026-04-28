import { useState, useMemo } from "react";

const NAVY="#1B3A6B",GOLD="#C49A28",GOLD_LIGHT="#F5E6B8",DEFAULT_PIN="1234";
const LOB_OPTIONS=["Health","Motor","Marine","Life/Term","D&O/Liability"];
const INSURER_OPTIONS=["Niva Bupa","ICICI Lombard","Bajaj Allianz","Go Digit","Star Health","New India Assurance","Oriental Insurance","HDFC ERGO","Tata AIG","United India","SBI General","Other"];
const PAYMENT_STATUS=["Paid","Pending","Partial"];
const CLIENT_TYPES=["Corporate","Individual","SME","Partnership","Trust","Other"];
const PRODUCTS=["Group Mediclaim","Group Personal Accident","Group Term Life","Marine Cargo","Motor OD","Motor TP","Motor Package","Fire","D&O","Cyber Liability","Fidelity Guarantee","Professional Indemnity","Workmen's Compensation","Term Life","Individual Health","Individual Accident","Other"];
const POLICY_TYPES=["Fresh","Renewal","Endorsement"];
const CLAIM_STATUS_LIST=["Registered","Under Survey","Settled","Repudiated","Closed"];
const RENEWAL_STATUS=["Not Initiated","Initiated","Quoted","Renewed","Lost"];
const PAYOUT_STATUS=["Paid","Pending","Partial"];
const CLAIM_CATEGORIES=["GMC – Group Mediclaim","GPA – Group Personal Accident","GTL – Group Term Life","Fire","Marine Cargo","Motor OD","Motor TP","D&O / Directors & Officers","Fidelity Guarantee","Cyber Liability","Burglary","Workmen's Compensation","Professional Indemnity","Individual Health","Individual Life / Term","Other"];
const CLAIM_TYPES=["Reimbursement","Cashless","Partial Cashless","Death Claim","PA Claim","OD Claim","Other"];
const YES_NO=["No","Yes"];
const EB_CATEGORIES=["GMC – Group Mediclaim","GPA – Group Personal Accident","GTL – Group Term Life","Individual Health","Individual Life / Term"];
const autoEB=cat=>EB_CATEGORIES.includes(cat)?"EB":"Non-EB";
const RS_STYLE={"Not Initiated":["#F3F4F6","#374151"],"Initiated":["#DBEAFE","#1E40AF"],"Quoted":["#FEF3C7","#92400E"],"Renewed":["#D1FAE5","#065F46"],"Lost":["#FEE2E2","#991B1B"]};
const SOA_MONTHS=["","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar"];

const today=new Date();
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x.toISOString().slice(0,10);};
const fmt=n=>"₹"+Number(n).toLocaleString("en-IN");
const daysUntil=d=>Math.ceil((new Date(d)-today)/864e5);
const rColor=d=>d<=30?"#DC2626":d<=60?"#D97706":"#16A34A";
const rBg=d=>d<=30?"#FEF2F2":d<=60?"#FFFBEB":"#F0FDF4";
const getFY=s=>{if(!s)return null;const d=new Date(s),y=d.getFullYear(),m=d.getMonth();return m>=3?`FY ${y}-${String(y+1).slice(2)}`:`FY ${y-1}-${String(y).slice(2)}`;};
const uniqFY=arr=>{const s=new Set(arr.map(getFY).filter(Boolean));return["All FY",...[...s].sort().reverse()];};
const daysBetween=(a,b)=>(!a||!b)?"—":Math.ceil((new Date(b)-new Date(a))/864e5);
const mkF=set=>k=>v=>set(f=>({...f,[k]:v}));

const SEED_POLICIES=[
  {id:1,client:"M/s Intelligent Retails P Ltd.",clientType:"Corporate",product:"Marine Cargo",lob:"Marine",insurer:"Oriental Insurance",policyNo:"OIC/2526/001",policyType:"Renewal",si:5000000,netPremium:10593,gst:1907,premium:12500,brokerPct:15,commissionAmt:1589,agentName:"",agentPct:0,agentAmt:0,tds:159,netPaid:1430,startDate:"2025-04-01",endDate:addDays(today,18),paymentStatus:"Paid",payoutStatus:"Paid",payoutDate:"2025-05-10",payoutAmt:1430,payoutDiff:0,soaMonth:"May",brokerRemarks:"",renewalStatus:"Initiated",mobile:"9845001234",email:"accounts@intelligentretail.in"},
  {id:2,client:"Rozana Rural Commerce Pvt. Ltd.",clientType:"Corporate",product:"Marine Cargo",lob:"Marine",insurer:"Bajaj Allianz",policyNo:"BAJ/MC/2526/042",policyType:"Fresh",si:3000000,netPremium:8305,gst:1495,premium:9800,brokerPct:15,commissionAmt:1246,agentName:"",agentPct:0,agentAmt:0,tds:125,netPaid:1121,startDate:"2025-05-01",endDate:addDays(today,45),paymentStatus:"Paid",payoutStatus:"Pending",payoutDate:"",payoutAmt:0,payoutDiff:1121,soaMonth:"",brokerRemarks:"",renewalStatus:"Not Initiated",mobile:"9900112233",email:"admin@rozana.in"},
  {id:3,client:"Radeesh R. Shetty",clientType:"Individual",product:"Individual Health",lob:"Health",insurer:"Niva Bupa",policyNo:"NB/IND/2526/789",policyType:"Renewal",si:1000000,netPremium:24153,gst:4347,premium:28500,brokerPct:20,commissionAmt:4831,agentName:"Ramya",agentPct:10,agentAmt:2415,tds:483,netPaid:4348,startDate:"2025-07-01",endDate:addDays(today,72),paymentStatus:"Paid",payoutStatus:"Paid",payoutDate:"2025-08-05",payoutAmt:4348,payoutDiff:0,soaMonth:"Aug",brokerRemarks:"",renewalStatus:"Not Initiated",mobile:"9876543210",email:"radeesh@gmail.com"},
  {id:4,client:"Reed Relays and Electronics India Ltd.",clientType:"Corporate",product:"Group Mediclaim",lob:"Health",insurer:"ICICI Lombard",policyNo:"ICICI/GMC/2526/301",policyType:"Renewal",si:50000000,netPremium:360169,gst:64831,premium:425000,brokerPct:12.5,commissionAmt:45021,agentName:"",agentPct:0,agentAmt:0,tds:4502,netPaid:40519,startDate:"2025-01-01",endDate:addDays(today,8),paymentStatus:"Paid",payoutStatus:"Paid",payoutDate:"2025-02-15",payoutAmt:40519,payoutDiff:0,soaMonth:"Feb",brokerRemarks:"",renewalStatus:"Quoted",mobile:"8022334455",email:"hr@reedrelays.com"},
  {id:5,client:"ODRWAYS Solutions Pvt. Ltd.",clientType:"Corporate",product:"D&O",lob:"D&O/Liability",insurer:"ICICI Lombard",policyNo:"ICICI/DO/2526/099",policyType:"Fresh",si:10000000,netPremium:72034,gst:12966,premium:85000,brokerPct:15,commissionAmt:10805,agentName:"",agentPct:0,agentAmt:0,tds:1081,netPaid:9724,startDate:"2025-06-01",endDate:addDays(today,55),paymentStatus:"Pending",payoutStatus:"Pending",payoutDate:"",payoutAmt:0,payoutDiff:9724,soaMonth:"",brokerRemarks:"Premium pending",renewalStatus:"Not Initiated",mobile:"9741122334",email:"finance@odrways.com"},
  {id:6,client:"OORJAADESIGN LLP",clientType:"Partnership",product:"Motor Package",lob:"Motor",insurer:"Tata AIG",policyNo:"TATAAIG/MV/2526/555",policyType:"Renewal",si:1450000,netPremium:35593,gst:6407,premium:42000,brokerPct:10,commissionAmt:3559,agentName:"",agentPct:0,agentAmt:0,tds:356,netPaid:3203,startDate:"2025-08-15",endDate:addDays(today,120),paymentStatus:"Paid",payoutStatus:"Paid",payoutDate:"2025-09-10",payoutAmt:3203,payoutDiff:0,soaMonth:"Sep",brokerRemarks:"",renewalStatus:"Not Initiated",mobile:"9980001122",email:"admin@oorjaa.in"},
  {id:7,client:"Dupati Bhaskar",clientType:"Individual",product:"Individual Health",lob:"Health",insurer:"Star Health",policyNo:"STAR/FAM/2526/210",policyType:"Renewal",si:500000,netPremium:15424,gst:2776,premium:18200,brokerPct:20,commissionAmt:3085,agentName:"Ramya",agentPct:10,agentAmt:1542,tds:308,netPaid:2777,startDate:"2025-09-01",endDate:addDays(today,132),paymentStatus:"Paid",payoutStatus:"Pending",payoutDate:"",payoutAmt:0,payoutDiff:2777,soaMonth:"",brokerRemarks:"",renewalStatus:"Not Initiated",mobile:"9611223344",email:"bhaskar.dupati@gmail.com"},
  {id:8,client:"Mahesh S B",clientType:"Individual",product:"Term Life",lob:"Life/Term",insurer:"HDFC Life",policyNo:"HDFC/TERM/2526/88",policyType:"Fresh",si:10000000,netPremium:18983,gst:3417,premium:22400,brokerPct:25,commissionAmt:4746,agentName:"",agentPct:0,agentAmt:0,tds:475,netPaid:4271,startDate:"2025-03-01",endDate:addDays(today,310),paymentStatus:"Paid",payoutStatus:"Paid",payoutDate:"2025-04-05",payoutAmt:4271,payoutDiff:0,soaMonth:"Apr",brokerRemarks:"",renewalStatus:"Not Initiated",mobile:"9448556677",email:"mahesh.sb@email.com"},
];

const SEED_CLAIMS=[
  {id:1,ebType:"EB",category:"GMC – Group Mediclaim",corporateName:"Reed Relays and Electronics India Ltd.",empName:"Suresh Kumar",empId:"EMP-1021",patientName:"Suresh Kumar",insurer:"ICICI Lombard",claimType:"Reimbursement",insurerClaimNo:"ICICI/CLM/001",dateOfAdmission:"2025-11-08",dateOfIntimation:"2025-11-10",dateOfIntimationToInsurer:"2025-11-11",docSubmissionDate:"2025-11-18",queryRaised:"Yes",querySubmitted:"Yes",claimApprovedDate:"2025-12-01",status:"Settled",fuClientDate:"2025-11-20",fuClientRemarks:"Documents collected",fuInsurerDate:"2025-11-25",fuInsurerRemarks:"Query reply submitted",claimedAmt:125000,settlementAmt:118000,remarks:"Short-settled",riskLocation:"",surveyorAllottedDate:"",inspectionDate:"",documentNo:"",claimTATKonfido:"",ffDocsReceivedDate:"",fuClientStatus:"",fuInsurerStatus:"",nonEbTAT:""},
  {id:2,ebType:"EB",category:"GMC – Group Mediclaim",corporateName:"Reed Relays and Electronics India Ltd.",empName:"Priya Nair",empId:"EMP-1045",patientName:"Priya Nair",insurer:"ICICI Lombard",claimType:"Cashless",insurerClaimNo:"ICICI/CLM/002",dateOfAdmission:"2026-01-10",dateOfIntimation:"2026-01-10",dateOfIntimationToInsurer:"2026-01-10",docSubmissionDate:"",queryRaised:"No",querySubmitted:"",claimApprovedDate:"",status:"Under Survey",fuClientDate:"2026-01-15",fuClientRemarks:"Cashless pending",fuInsurerDate:"2026-01-16",fuInsurerRemarks:"Records requested",claimedAmt:85000,settlementAmt:0,remarks:"Awaiting TPA",riskLocation:"",surveyorAllottedDate:"",inspectionDate:"",documentNo:"",claimTATKonfido:"",ffDocsReceivedDate:"",fuClientStatus:"",fuInsurerStatus:"",nonEbTAT:""},
  {id:3,ebType:"Non-EB",category:"Motor OD",corporateName:"OORJAADESIGN LLP",empName:"",empId:"",patientName:"",insurer:"Tata AIG",claimType:"OD Claim",insurerClaimNo:"TATAAIG/CLM/003",dateOfAdmission:"2026-03-02",dateOfIntimation:"2026-03-03",dateOfIntimationToInsurer:"2026-03-03",docSubmissionDate:"2026-03-10",queryRaised:"No",querySubmitted:"",claimApprovedDate:"",status:"Registered",fuClientDate:"2026-03-12",fuClientRemarks:"Survey scheduled",fuInsurerDate:"",fuInsurerRemarks:"",claimedAmt:45000,settlementAmt:0,remarks:"Surveyor appointed",riskLocation:"Bangalore",surveyorAllottedDate:"2026-03-04",inspectionDate:"2026-03-06",documentNo:"DOC/001",claimTATKonfido:"9",ffDocsReceivedDate:"",fuClientStatus:"Pending",fuInsurerStatus:"Awaiting report",nonEbTAT:""},
];

const EMPTY_P={client:"",clientType:"Corporate",product:"Group Mediclaim",lob:"Health",insurer:"Niva Bupa",policyNo:"",policyType:"Fresh",si:"",netPremium:"",gst:"",premium:"",brokerPct:"",commissionAmt:"",agentName:"",agentPct:"",agentAmt:"",tds:"",netPaid:"",startDate:"",endDate:"",paymentStatus:"Paid",payoutStatus:"Pending",payoutDate:"",payoutAmt:"",payoutDiff:"",soaMonth:"",brokerRemarks:"",renewalStatus:"Not Initiated",mobile:"",email:""};
const EMPTY_C={ebType:"EB",category:"GMC – Group Mediclaim",corporateName:"",empName:"",empId:"",patientName:"",insurer:"Niva Bupa",claimType:"Reimbursement",insurerClaimNo:"",dateOfAdmission:"",dateOfIntimation:"",dateOfIntimationToInsurer:"",docSubmissionDate:"",queryRaised:"No",querySubmitted:"",claimApprovedDate:"",status:"Registered",fuClientDate:"",fuClientRemarks:"",fuInsurerDate:"",fuInsurerRemarks:"",claimedAmt:"",settlementAmt:"",remarks:"",riskLocation:"",surveyorAllottedDate:"",inspectionDate:"",documentNo:"",claimTATKonfido:"",ffDocsReceivedDate:"",fuClientStatus:"",fuInsurerStatus:"",nonEbTAT:""};

// Filter row cell helpers
const fst={width:"100%",padding:"2px 5px",fontSize:10,border:"1px solid #D1D5DB",borderRadius:3,boxSizing:"border-box",background:"white"};
const fthSt={padding:"3px 5px",background:"#EEF2F7",borderRight:"1px solid #E2E8F0"};
const FI=({v,f,ph="🔍"})=><th style={fthSt}><input value={v} onChange={e=>f(e.target.value)} placeholder={ph} style={fst}/></th>;
const FSel=({v,f,opts})=><th style={fthSt}><select value={v} onChange={e=>f(e.target.value)} style={fst}><option value="All">All</option>{opts.map(o=><option key={o}>{o}</option>)}</select></th>;
const FX=({n=1})=><th colSpan={n} style={fthSt}/>;

// Standard UI helpers
const Sel=({label,value,onChange,options,full,span2})=>(<div style={{gridColumn:full?"1 / -1":span2?"span 2":"auto"}}><label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:4}}>{label}</label><select value={value} onChange={e=>onChange(e.target.value)} style={{width:"100%",padding:"8px 10px",border:"1px solid #D1D5DB",borderRadius:6,fontSize:13,background:"white",boxSizing:"border-box"}}>{options.map(o=><option key={o}>{o}</option>)}</select></div>);
const Inp=({label,type="text",value,onChange,full,span2,placeholder,readOnly})=>(<div style={{gridColumn:full?"1 / -1":span2?"span 2":"auto"}}><label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:4}}>{label}</label><input type={type} value={value} onChange={e=>onChange&&onChange(e.target.value)} placeholder={placeholder} readOnly={readOnly} style={{width:"100%",padding:"8px 10px",border:"1px solid #D1D5DB",borderRadius:6,fontSize:13,boxSizing:"border-box",background:readOnly?"#F9FAFB":"white"}}/></div>);
const Badge=({label,bg,fg})=><span style={{background:bg,color:fg,padding:"2px 8px",borderRadius:12,fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>{label}</span>;
const payBadge=s=>{const m={Paid:["#D1FAE5","#065F46"],Pending:["#FEE2E2","#991B1B"],Partial:["#FEF3C7","#92400E"]};return <Badge label={s} bg={m[s]?.[0]||"#E5E7EB"} fg={m[s]?.[1]||"#374151"}/>;};
const claimBadge=s=>{const m={Registered:["#DBEAFE","#1E40AF"],"Under Survey":["#FEF3C7","#92400E"],Settled:["#D1FAE5","#065F46"],Repudiated:["#FEE2E2","#991B1B"],Closed:["#E5E7EB","#374151"]};return <Badge label={s} bg={m[s]?.[0]||"#E5E7EB"} fg={m[s]?.[1]||"#374151"}/>;};
const rsBadge=s=>{const[bg,fg]=RS_STYLE[s]||["#E5E7EB","#374151"];return <Badge label={s} bg={bg} fg={fg}/>;};
const Th=({children,bg,center})=><th style={{padding:"9px 10px",textAlign:center?"center":"left",fontWeight:600,whiteSpace:"nowrap",color:"white",fontSize:11,background:bg||NAVY,borderRight:"1px solid rgba(255,255,255,0.15)"}}>{children}</th>;
const Td=({children,mono,bg,bold,center,red,green})=><td style={{padding:"7px 9px",fontSize:11,fontFamily:mono?"monospace":"inherit",background:bg,verticalAlign:"middle",fontWeight:bold?700:400,textAlign:center?"center":"left",color:red?"#DC2626":green?"#16A34A":"inherit",borderRight:"1px solid #F3F4F6"}}>{children??""}</td>;
const IconBtn=({onClick,children,title,bg="#F3F4F6",fg=NAVY})=><button onClick={onClick} title={title} style={{background:bg,border:"none",color:fg,padding:"4px 8px",borderRadius:6,cursor:"pointer",fontSize:12,fontWeight:700}}>{children}</button>;
const SecHead=({children,bg="#EFF6FF"})=><div style={{fontWeight:700,color:NAVY,fontSize:11,background:bg,padding:"6px 10px",borderRadius:4,marginBottom:8,letterSpacing:0.5,textTransform:"uppercase"}}>{children}</div>;

const PinModal=({onSuccess,onCancel,storedPin})=>{
  const[pin,setPin]=useState("");const[err,setErr]=useState(false);
  const check=()=>{if(pin===storedPin)onSuccess();else{setErr(true);setPin("");setTimeout(()=>setErr(false),1500);}};
  return(<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300}}><div style={{background:"white",borderRadius:12,padding:32,width:320,textAlign:"center",boxShadow:"0 16px 48px rgba(0,0,0,0.3)"}}><div style={{fontSize:36,marginBottom:12}}>🔒</div><div style={{fontWeight:800,color:NAVY,fontSize:16,marginBottom:4}}>Restricted Access</div><div style={{color:"#6B7280",fontSize:12,marginBottom:20}}>Enter PIN to view Brokerage</div><input type="password" value={pin} onChange={e=>setPin(e.target.value)} onKeyDown={e=>e.key==="Enter"&&check()} maxLength={8} autoFocus style={{width:"100%",padding:"11px 14px",border:`2px solid ${err?"#DC2626":"#D1D5DB"}`,borderRadius:8,fontSize:18,textAlign:"center",letterSpacing:6,boxSizing:"border-box",outline:"none",marginBottom:8}}/>{err&&<div style={{color:"#DC2626",fontSize:12,marginBottom:8}}>Incorrect PIN.</div>}<div style={{display:"flex",gap:10,marginTop:12}}><button onClick={onCancel} style={{flex:1,padding:"10px",border:"1px solid #D1D5DB",borderRadius:8,cursor:"pointer",fontSize:13,background:"white"}}>Cancel</button><button onClick={check} style={{flex:1,padding:"10px",background:NAVY,color:"white",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13}}>Unlock</button></div><div style={{color:"#9CA3AF",fontSize:10,marginTop:12}}>Default PIN: 1234</div></div></div>);
};

// Initial filter states
const INIT_PF={client:"",clientType:"All",lob:"All",insurer:"All",policyNo:"",payment:"All",daysLeft:"All"};
const INIT_BF={client:"",clientType:"All",product:"All",insurer:"All",policyNo:"",policyType:"All",agentName:"",payoutStatus:"All",soaMonth:"All"};
const INIT_EBF={category:"All",corporateName:"",empName:"",insurer:"All",claimType:"All",claimNo:"",status:"All"};
const INIT_NEF={corporateName:"",riskLocation:"",insurer:"All",category:"All",status:"All"};

export default function App(){
  const[tab,setTab]=useState("dashboard");
  const[policies,setPolicies]=useState(SEED_POLICIES);
  const[claims,setClaims]=useState(SEED_CLAIMS);
  const[pFY,setPFY]=useState("All FY");
  const[bFY,setBFY]=useState("All FY");
  const[cFY,setCFY]=useState("All FY");
  const[cEB,setCEB]=useState("All");

  // Column filter states
  const[polF,setPolF]=useState(INIT_PF); const spol=mkF(setPolF);
  const[brF,setBrF]=useState(INIT_BF);  const sbr=mkF(setBrF);
  const[ebF,setEbF]=useState(INIT_EBF); const seb=mkF(setEbF);
  const[nebF,setNebF]=useState(INIT_NEF); const sneb=mkF(setNebF);

  // PIN
  const[brokerPin,setBrokerPin]=useState(DEFAULT_PIN);
  const[pinUnlocked,setPinUnlocked]=useState(false);
  const[showPinModal,setShowPinModal]=useState(false);
  const[showCPModal,setShowCPModal]=useState(false);
  const[newPin,setNewPin]=useState("");const[newPin2,setNewPin2]=useState("");const[cpErr,setCpErr]=useState("");

  // Policy modal
  const[showP,setShowP]=useState(false);const[pForm,setPForm]=useState(EMPTY_P);const[editPId,setEditPId]=useState(null);
  const spf=k=>v=>setPForm(f=>({...f,[k]:v}));

  // Claim modal
  const[showC,setShowC]=useState(false);const[cForm,setCForm]=useState(EMPTY_C);const[editCId,setEditCId]=useState(null);
  const scf=k=>v=>setCForm(f=>({...f,[k]:v}));

  const calcComm=(net,pct)=>net&&pct?Math.round(+net * +pct/100):0;
  const calcAgAmt=(net,pct)=>net&&pct?Math.round(+net * +pct/100):0;
  const calcTDS=(comm,ag)=>Math.round((+comm- +ag)*0.1);
  const calcNet=(comm,ag,tds)=>Math.round(+comm- +ag- +tds);

  const openPolicyModal=p=>{if(p){setPForm({...EMPTY_P,...p});setEditPId(p.id);}else{setPForm(EMPTY_P);setEditPId(null);}setShowP(true);};
  const savePolicy=()=>{
    if(!pForm.client||!pForm.policyNo)return;
    const r={...pForm,id:editPId||Date.now(),si:+pForm.si,premium:+pForm.premium,netPremium:+pForm.netPremium,gst:+pForm.gst,brokerPct:+pForm.brokerPct,commissionAmt:+pForm.commissionAmt,agentPct:+pForm.agentPct,agentAmt:+pForm.agentAmt,tds:+pForm.tds,netPaid:+pForm.netPaid,payoutAmt:+pForm.payoutAmt,payoutDiff:+pForm.payoutDiff};
    if(editPId)setPolicies(prev=>prev.map(x=>x.id===editPId?r:x));else setPolicies(prev=>[...prev,r]);
    setShowP(false);setEditPId(null);setPForm(EMPTY_P);
  };
  const deletePolicy=id=>setPolicies(p=>p.filter(x=>x.id!==id));
  const updateRS=(id,val)=>setPolicies(prev=>prev.map(x=>x.id===id?{...x,renewalStatus:val}:x));

  const openClaimModal=c=>{if(c){setCForm({...EMPTY_C,...c});setEditCId(c.id);}else{setCForm({...EMPTY_C,ebType:cEB==="Non-EB"?"Non-EB":"EB"});setEditCId(null);}setShowC(true);};
  const saveClaim=()=>{
    if(!cForm.corporateName||!cForm.insurerClaimNo)return;
    const r={...cForm,id:editCId||Date.now(),claimedAmt:+cForm.claimedAmt,settlementAmt:+cForm.settlementAmt};
    if(editCId)setClaims(prev=>prev.map(x=>x.id===editCId?r:x));else setClaims(prev=>[...prev,r]);
    setShowC(false);setEditCId(null);setCForm(EMPTY_C);
  };
  const deleteClaim=id=>setClaims(c=>c.filter(x=>x.id!==id));

  const handleBrokerageTab=()=>{if(pinUnlocked)setTab("brokerage");else setShowPinModal(true);};
  const changePin=()=>{if(newPin.length<4){setCpErr("Min 4 digits");return;}if(newPin!==newPin2){setCpErr("PINs don't match");return;}setBrokerPin(newPin);setPinUnlocked(false);setShowCPModal(false);setNewPin("");setNewPin2("");setCpErr("");setTab("dashboard");};

  // Computed totals
  const totalPrem=policies.reduce((s,p)=>s+(+p.premium),0);
  const paidPrem=policies.filter(p=>p.paymentStatus==="Paid").reduce((s,p)=>s+(+p.premium),0);
  const pendPrem=policies.filter(p=>p.paymentStatus!=="Paid").reduce((s,p)=>s+(+p.premium),0);
  const r30=policies.filter(p=>{const d=daysUntil(p.endDate);return d>=0&&d<=30;});
  const r60=policies.filter(p=>{const d=daysUntil(p.endDate);return d>30&&d<=60;});
  const openClaims=claims.filter(c=>!["Settled","Repudiated","Closed"].includes(c.status));

  const pFYOpts=useMemo(()=>uniqFY(policies.map(p=>p.startDate)),[policies]);
  const bFYOpts=useMemo(()=>uniqFY(policies.map(p=>p.startDate)),[policies]);
  const cFYOpts=useMemo(()=>uniqFY(claims.map(c=>c.dateOfAdmission||c.dateOfIntimation)),[claims]);
  const lobBreak=LOB_OPTIONS.map(l=>({lob:l,cnt:policies.filter(p=>p.lob===l).length,prem:policies.filter(p=>p.lob===l).reduce((s,p)=>s+(+p.premium),0)})).filter(l=>l.cnt>0);
  const rowBg=i=>i%2===0?"white":"#F9FAFB";

  // --- Filtered data with column filters ---
  const filtered=useMemo(()=>{
    const base=pFY==="All FY"?policies:policies.filter(p=>getFY(p.startDate)===pFY);
    return base.filter(p=>{
      const d=daysUntil(p.endDate);
      const dlOk=polF.daysLeft==="All"||(polF.daysLeft==="≤30"&&d<=30)||(polF.daysLeft==="31-60"&&d>30&&d<=60)||(polF.daysLeft==="61-90"&&d>60&&d<=90)||(polF.daysLeft===">90"&&d>90);
      return(!polF.client||p.client.toLowerCase().includes(polF.client.toLowerCase()))
        &&(polF.clientType==="All"||p.clientType===polF.clientType)
        &&(polF.lob==="All"||p.lob===polF.lob)
        &&(polF.insurer==="All"||p.insurer===polF.insurer)
        &&(!polF.policyNo||p.policyNo.toLowerCase().includes(polF.policyNo.toLowerCase()))
        &&(polF.payment==="All"||p.paymentStatus===polF.payment)
        &&dlOk;
    });
  },[policies,pFY,polF]);

  const brokerageFiltered=useMemo(()=>{
    const base=bFY==="All FY"?policies:policies.filter(p=>getFY(p.startDate)===bFY);
    return base.filter(p=>
      (!brF.client||p.client.toLowerCase().includes(brF.client.toLowerCase()))
      &&(brF.clientType==="All"||p.clientType===brF.clientType)
      &&(brF.product==="All"||p.product===brF.product)
      &&(brF.insurer==="All"||p.insurer===brF.insurer)
      &&(!brF.policyNo||p.policyNo.toLowerCase().includes(brF.policyNo.toLowerCase()))
      &&(brF.policyType==="All"||p.policyType===brF.policyType)
      &&(!brF.agentName||(p.agentName||"").toLowerCase().includes(brF.agentName.toLowerCase()))
      &&(brF.payoutStatus==="All"||p.payoutStatus===brF.payoutStatus)
      &&(brF.soaMonth==="All"||(p.soaMonth||"")===brF.soaMonth)
    );
  },[policies,bFY,brF]);

  const baseFClaims=useMemo(()=>claims.filter(c=>{
    const fyOk=cFY==="All FY"||getFY(c.dateOfAdmission||c.dateOfIntimation)===cFY;
    const ebOk=cEB==="All"||(c.ebType||autoEB(c.category))===cEB;
    return fyOk&&ebOk;
  }),[claims,cFY,cEB]);

  const ebClaims=useMemo(()=>baseFClaims.filter(c=>(c.ebType||autoEB(c.category))==="EB").filter(c=>
    (ebF.category==="All"||c.category===ebF.category)
    &&(!ebF.corporateName||c.corporateName.toLowerCase().includes(ebF.corporateName.toLowerCase()))
    &&(!ebF.empName||(c.empName||"").toLowerCase().includes(ebF.empName.toLowerCase()))
    &&(ebF.insurer==="All"||c.insurer===ebF.insurer)
    &&(ebF.claimType==="All"||c.claimType===ebF.claimType)
    &&(!ebF.claimNo||c.insurerClaimNo.toLowerCase().includes(ebF.claimNo.toLowerCase()))
    &&(ebF.status==="All"||c.status===ebF.status)
  ),[baseFClaims,ebF]);

  const nonEbClaims=useMemo(()=>baseFClaims.filter(c=>(c.ebType||autoEB(c.category))==="Non-EB").filter(c=>
    (!nebF.corporateName||c.corporateName.toLowerCase().includes(nebF.corporateName.toLowerCase()))
    &&(!nebF.riskLocation||(c.riskLocation||"").toLowerCase().includes(nebF.riskLocation.toLowerCase()))
    &&(nebF.insurer==="All"||c.insurer===nebF.insurer)
    &&(nebF.category==="All"||c.category===nebF.category)
    &&(nebF.status==="All"||c.status===nebF.status)
  ),[baseFClaims,nebF]);

  const showEB=cEB==="All"||cEB==="EB";
  const showNonEB=cEB==="All"||cEB==="Non-EB";

  // Brokerage totals
  const bTot=k=>brokerageFiltered.reduce((s,p)=>s+(+p[k]||0),0);
  const waMsg=p=>{const d=daysUntil(p.endDate);return`https://wa.me/91${p.mobile}?text=${encodeURIComponent(`Dear ${p.client},\n\nReminder: Your ${p.lob} policy (${p.policyNo}) with ${p.insurer} expires in ${d} days on ${p.endDate}.\n\nKonfido Syndicate Pvt. Ltd.`)}`;};
  const mailMsg=p=>{const d=daysUntil(p.endDate);return`mailto:${p.email}?subject=${encodeURIComponent(`Renewal Reminder: ${p.policyNo} — Due in ${d} Days`)}&body=${encodeURIComponent(`Dear ${p.client},\n\nYour ${p.lob} policy expires on ${p.endDate}.\n\nKonfido Syndicate Pvt. Ltd.`)}`;};

  const TABS=[{id:"dashboard",label:"📊 Dashboard",fn:()=>setTab("dashboard")},{id:"policies",label:"📋 Policy Register",fn:()=>setTab("policies")},{id:"renewals",label:"🔔 Renewals",fn:()=>setTab("renewals")},{id:"brokerage",label:"💰 Brokerage 🔒",fn:handleBrokerageTab},{id:"claims",label:"⚠ Claims",fn:()=>setTab("claims")}];

  const ResetBtn=({onClick})=><button onClick={onClick} style={{fontSize:10,padding:"3px 8px",border:"1px solid #D1D5DB",borderRadius:4,cursor:"pointer",background:"white",color:"#6B7280",whiteSpace:"nowrap"}}>✕ Reset Filters</button>;

  return(
    <div style={{fontFamily:"'Segoe UI',sans-serif",background:"#F1F5F9",minHeight:"100vh"}}>
      <div style={{background:NAVY,padding:"14px 24px"}}><div style={{color:"white",fontWeight:800,fontSize:18,letterSpacing:1}}>KONFIDO SYNDICATE PVT. LTD.</div><div style={{color:GOLD,fontSize:11,marginTop:2}}>INSURANCE POLICY MIS — INTERNAL DASHBOARD</div></div>
      <div style={{background:"white",borderBottom:`3px solid ${GOLD}`,display:"flex",overflowX:"auto"}}>
        {TABS.map(t=><button key={t.id} onClick={t.fn} style={{padding:"11px 18px",border:"none",cursor:"pointer",fontWeight:600,fontSize:12,background:tab===t.id?NAVY:"white",color:tab===t.id?"white":NAVY,whiteSpace:"nowrap"}}>{t.label}</button>)}
      </div>

      <div style={{padding:20,maxWidth:1500,margin:"0 auto"}}>

        {/* DASHBOARD */}
        {tab==="dashboard"&&(<div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:14,marginBottom:20}}>
            {[{label:"Total Policies",val:policies.length,color:NAVY,icon:"📋"},{label:"Total Premium",val:fmt(totalPrem),color:NAVY,icon:"💵"},{label:"Renewals ≤ 30 Days",val:r30.length,color:"#DC2626",icon:"🚨"},{label:"Renewals 31–60 Days",val:r60.length,color:"#D97706",icon:"⏰"},{label:"Open Claims",val:openClaims.length,color:"#7C3AED",icon:"⚠"}].map(k=>(<div key={k.label} style={{background:"white",borderRadius:8,padding:"14px 16px",borderTop:`4px solid ${k.color}`,boxShadow:"0 1px 4px rgba(0,0,0,0.07)"}}><div style={{fontSize:11,color:"#6B7280",marginBottom:6}}>{k.icon} {k.label}</div><div style={{fontSize:22,fontWeight:800,color:k.color}}>{k.val}</div></div>))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
            <div style={{background:"white",borderRadius:8,padding:18,boxShadow:"0 1px 4px rgba(0,0,0,0.07)"}}>
              <div style={{fontWeight:700,color:NAVY,fontSize:14,marginBottom:14,borderBottom:`2px solid ${GOLD}`,paddingBottom:8}}>LOB-wise Premium</div>
              {lobBreak.map(l=>{const pct=totalPrem>0?l.prem/totalPrem*100:0;return(<div key={l.lob} style={{marginBottom:12}}><div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span style={{fontWeight:600,color:NAVY}}>{l.lob}</span><span style={{color:"#6B7280"}}>{fmt(l.prem)} · {l.cnt}</span></div><div style={{background:"#E5E7EB",borderRadius:4,height:8}}><div style={{background:GOLD,width:`${pct}%`,height:"100%",borderRadius:4}}/></div></div>);})}
            </div>
            <div style={{background:"white",borderRadius:8,padding:18,boxShadow:"0 1px 4px rgba(0,0,0,0.07)"}}>
              <div style={{fontWeight:700,color:NAVY,fontSize:14,marginBottom:14,borderBottom:`2px solid ${GOLD}`,paddingBottom:8}}>Premium Collection</div>
              {[{label:"Collected",val:fmt(paidPrem),pct:totalPrem>0?paidPrem/totalPrem*100:0,color:"#16A34A"},{label:"Outstanding",val:fmt(pendPrem),pct:totalPrem>0?pendPrem/totalPrem*100:0,color:"#DC2626"}].map(r=>(<div key={r.label} style={{marginBottom:14}}><div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span style={{fontWeight:600}}>{r.label}</span><span style={{fontWeight:700,color:r.color}}>{r.val} ({r.pct.toFixed(0)}%)</span></div><div style={{background:"#E5E7EB",borderRadius:4,height:10}}><div style={{background:r.color,width:`${r.pct}%`,height:"100%",borderRadius:4}}/></div></div>))}
              <div style={{marginTop:16,fontSize:12}}><div style={{fontWeight:700,color:NAVY,marginBottom:8}}>Claims Summary</div>{CLAIM_STATUS_LIST.map(s=>{const cnt=claims.filter(c=>c.status===s).length;return cnt>0?(<div key={s} style={{display:"flex",justifyContent:"space-between",marginBottom:4,padding:"4px 0",borderBottom:"1px solid #F3F4F6"}}><span>{claimBadge(s)}</span><span style={{fontWeight:600}}>{cnt}</span></div>):null;})}</div>
            </div>
          </div>
          {r30.length>0&&(<div style={{background:"#FEF2F2",border:"1px solid #FECACA",borderRadius:8,padding:16}}><div style={{fontWeight:700,color:"#DC2626",marginBottom:10,fontSize:13}}>🚨 Immediate Renewal Action — {r30.length} expiring within 30 days</div>{r30.map(p=>(<div key={p.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:"white",borderRadius:6,padding:"8px 12px",marginBottom:6,fontSize:12}}><div><span style={{fontWeight:700}}>{p.client}</span><span style={{color:"#6B7280"}}> · {p.lob} · {p.insurer}</span></div><div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontWeight:800,color:"#DC2626"}}>{daysUntil(p.endDate)}d · {p.endDate}</span>{p.mobile&&<a href={waMsg(p)} target="_blank" rel="noreferrer" style={{background:"#25D366",color:"white",padding:"3px 9px",borderRadius:10,fontSize:11,textDecoration:"none",fontWeight:700}}>📱 WA</a>}{p.email&&<a href={mailMsg(p)} style={{background:NAVY,color:"white",padding:"3px 9px",borderRadius:10,fontSize:11,textDecoration:"none",fontWeight:700}}>✉ Mail</a>}</div></div>))}</div>)}
        </div>)}

        {/* POLICY REGISTER */}
        {tab==="policies"&&(<div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:8}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <select value={pFY} onChange={e=>setPFY(e.target.value)} style={{padding:"8px 10px",border:`1px solid ${GOLD}`,borderRadius:6,fontSize:12,background:"white",fontWeight:600,color:NAVY}}>{pFYOpts.map(f=><option key={f}>{f}</option>)}</select>
              <span style={{fontSize:12,color:"#6B7280"}}>{filtered.length} of {policies.length}</span>
              <ResetBtn onClick={()=>setPolF(INIT_PF)}/>
            </div>
            <button onClick={()=>openPolicyModal(null)} style={{background:NAVY,color:"white",border:"none",padding:"9px 16px",borderRadius:6,fontWeight:700,cursor:"pointer",fontSize:12}}>+ Add Policy</button>
          </div>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",background:"white",borderRadius:8,overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,0.07)"}}>
              <thead>
                <tr style={{background:NAVY}}>
                  <Th>Client</Th><Th>Type</Th><Th>LOB</Th><Th>Insurer</Th><Th>Policy No.</Th><Th>Premium</Th><Th>Start</Th><Th>Expiry</Th><Th>Days Left</Th><Th>Payment</Th><Th>Contact</Th><Th>Actions</Th>
                </tr>
                <tr>
                  <FI v={polF.client} f={spol("client")} ph="Client name"/>
                  <FSel v={polF.clientType} f={spol("clientType")} opts={CLIENT_TYPES}/>
                  <FSel v={polF.lob} f={spol("lob")} opts={LOB_OPTIONS}/>
                  <FSel v={polF.insurer} f={spol("insurer")} opts={INSURER_OPTIONS}/>
                  <FI v={polF.policyNo} f={spol("policyNo")} ph="Policy no."/>
                  <FX/><FX/><FX/>
                  <FSel v={polF.daysLeft} f={spol("daysLeft")} opts={["≤30","31-60","61-90",">90"]}/>
                  <FSel v={polF.payment} f={spol("payment")} opts={PAYMENT_STATUS}/>
                  <FX n={2}/>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p,i)=>{const d=daysUntil(p.endDate);return(<tr key={p.id} style={{background:rowBg(i),borderBottom:"1px solid #E5E7EB"}}>
                  <td style={{padding:"7px 9px",fontSize:11,fontWeight:700}}>{p.client}</td>
                  <Td><Badge label={p.clientType||"—"} bg={GOLD_LIGHT} fg={NAVY}/></Td>
                  <Td><Badge label={p.lob} bg="#EFF6FF" fg={NAVY}/></Td>
                  <Td>{p.insurer}</Td><Td mono>{p.policyNo}</Td>
                  <Td bold>{fmt(p.premium)}</Td><Td>{p.startDate}</Td><Td>{p.endDate}</Td>
                  <Td><span style={{fontWeight:800,color:rColor(d),background:rBg(d),padding:"2px 8px",borderRadius:10,fontSize:11}}>{d}d</span></Td>
                  <Td>{payBadge(p.paymentStatus)}</Td>
                  <Td><div style={{display:"flex",gap:4}}>{p.mobile&&<a href={waMsg(p)} target="_blank" rel="noreferrer" title={p.mobile} style={{background:"#25D366",color:"white",padding:"2px 7px",borderRadius:8,fontSize:10,textDecoration:"none",fontWeight:700}}>📱</a>}{p.email&&<a href={mailMsg(p)} title={p.email} style={{background:NAVY,color:"white",padding:"2px 7px",borderRadius:8,fontSize:10,textDecoration:"none",fontWeight:700}}>✉</a>}</div></Td>
                  <Td><div style={{display:"flex",gap:4}}><IconBtn onClick={()=>openPolicyModal(p)} bg={GOLD_LIGHT} fg={NAVY}>✏</IconBtn><IconBtn onClick={()=>deletePolicy(p.id)} bg="#FEE2E2" fg="#DC2626">✕</IconBtn></div></Td>
                </tr>);})}
                {filtered.length===0&&<tr><td colSpan={12} style={{padding:28,textAlign:"center",color:"#9CA3AF"}}>No policies match the filter.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>)}

        {/* RENEWALS */}
        {tab==="renewals"&&(<div>
          <div style={{fontWeight:700,color:NAVY,fontSize:15,marginBottom:16}}>🔔 Renewal Tracker</div>
          {[{label:"Due within 30 Days — Immediate Action Required",max:30,min:0,border:"#FECACA",bg:"#FEF2F2",color:"#DC2626"},{label:"Due in 31–60 Days — Start Renewal Process",max:60,min:31,border:"#FDE68A",bg:"#FFFBEB",color:"#D97706"},{label:"Due in 61–90 Days — Initiate Client Conversation",max:90,min:61,border:"#BBF7D0",bg:"#F0FDF4",color:"#16A34A"},{label:"Due Beyond 90 Days",max:99999,min:91,border:"#BFDBFE",bg:"#EFF6FF",color:"#1D4ED8"}].map(b=>{
            const items=policies.filter(p=>{const d=daysUntil(p.endDate);return d>=b.min&&d<=b.max;});
            return(<div key={b.label} style={{border:`1px solid ${b.border}`,background:b.bg,borderRadius:8,padding:16,marginBottom:14}}>
              <div style={{fontWeight:700,color:b.color,fontSize:13,marginBottom:items.length?12:0}}>{b.label} ({items.length})</div>
              {items.length===0&&<div style={{color:"#9CA3AF",fontSize:12}}>None</div>}
              {[...items].sort((a,x)=>daysUntil(a.endDate)-daysUntil(x.endDate)).map(p=>(
                <div key={p.id} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",background:"white",borderRadius:6,padding:"12px 14px",marginBottom:8,flexWrap:"wrap",gap:10}}>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:13}}>{p.client}</div>
                    <div style={{color:"#6B7280",fontSize:11,marginTop:2}}>{p.lob} · {p.insurer} · <span style={{fontFamily:"monospace"}}>{p.policyNo}</span></div>
                    {(p.mobile||p.email)&&<div style={{fontSize:11,marginTop:4}}>{p.mobile&&<span style={{marginRight:10}}>📱 {p.mobile}</span>}{p.email&&<span>✉ {p.email}</span>}</div>}
                    <div style={{marginTop:8,display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                      <span style={{fontSize:11,fontWeight:600}}>Renewal Status:</span>
                      <select value={p.renewalStatus||"Not Initiated"} onChange={e=>updateRS(p.id,e.target.value)} style={{fontSize:11,padding:"3px 7px",border:"1px solid #D1D5DB",borderRadius:6,background:"white",cursor:"pointer"}}>{RENEWAL_STATUS.map(s=><option key={s}>{s}</option>)}</select>
                      {rsBadge(p.renewalStatus||"Not Initiated")}
                    </div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontWeight:800,color:b.color,fontSize:16}}>{daysUntil(p.endDate)}d</div>
                    <div style={{color:"#6B7280",fontSize:11}}>Expiry: {p.endDate}</div>
                    <div style={{color:"#6B7280",fontSize:11,marginBottom:8}}>Premium: {fmt(p.premium)}</div>
                    <div style={{display:"flex",gap:6,justifyContent:"flex-end",flexWrap:"wrap"}}>
                      {p.mobile&&<a href={waMsg(p)} target="_blank" rel="noreferrer" style={{background:"#25D366",color:"white",padding:"4px 10px",borderRadius:10,fontSize:11,textDecoration:"none",fontWeight:700}}>📱 WhatsApp</a>}
                      {p.email&&<a href={mailMsg(p)} style={{background:NAVY,color:"white",padding:"4px 10px",borderRadius:10,fontSize:11,textDecoration:"none",fontWeight:700}}>✉ Email</a>}
                      <button onClick={()=>openPolicyModal(p)} style={{background:GOLD_LIGHT,color:NAVY,border:"none",padding:"4px 10px",borderRadius:10,fontSize:11,fontWeight:700,cursor:"pointer"}}>✏ Edit</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>);
          })}
        </div>)}

        {/* BROKERAGE */}
        {tab==="brokerage"&&pinUnlocked&&(<div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,flexWrap:"wrap",gap:8}}>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <div style={{fontWeight:700,color:NAVY,fontSize:15}}>💰 Brokerage Register</div>
              <select value={bFY} onChange={e=>setBFY(e.target.value)} style={{padding:"8px 10px",border:`1px solid ${GOLD}`,borderRadius:6,fontSize:12,background:"white",fontWeight:600,color:NAVY}}>{bFYOpts.map(f=><option key={f}>{f}</option>)}</select>
              <span style={{fontSize:12,color:"#6B7280"}}>{brokerageFiltered.length} policies</span>
              <ResetBtn onClick={()=>setBrF(INIT_BF)}/>
            </div>
            <div style={{display:"flex",gap:8}}><button onClick={()=>setShowCPModal(true)} style={{background:"white",border:`1px solid ${NAVY}`,color:NAVY,padding:"7px 14px",borderRadius:6,fontWeight:700,cursor:"pointer",fontSize:12}}>🔑 Change PIN</button><button onClick={()=>{setPinUnlocked(false);setTab("dashboard");}} style={{background:"#FEE2E2",border:"none",color:"#DC2626",padding:"7px 14px",borderRadius:6,fontWeight:700,cursor:"pointer",fontSize:12}}>🔒 Lock</button></div>
          </div>
          {/* KPI summary */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:10,marginBottom:16}}>
            {[{l:"Total Premium",v:fmt(bTot("premium")),b:NAVY},{l:"Net Premium",v:fmt(bTot("netPremium")),b:"#4B5563"},{l:"GST",v:fmt(bTot("gst")),b:"#6B7280"},{l:"Commission",v:fmt(bTot("commissionAmt")),b:GOLD},{l:"Agent Payout",v:fmt(bTot("agentAmt")),b:"#7C3AED"},{l:"TDS",v:fmt(bTot("tds")),b:"#D97706"},{l:"Net Paid",v:fmt(bTot("netPaid")),b:"#16A34A"},{l:"Payout Done",v:fmt(bTot("payoutAmt")),b:"#059669"},{l:"Difference",v:fmt(bTot("payoutDiff")),b:"#DC2626"}].map(k=>(<div key={k.l} style={{background:"white",borderRadius:8,padding:"10px 12px",borderLeft:`4px solid ${k.b}`,boxShadow:"0 1px 4px rgba(0,0,0,0.07)"}}><div style={{fontSize:10,color:"#6B7280",marginBottom:3}}>{k.l}</div><div style={{fontSize:14,fontWeight:800,color:NAVY}}>{k.v}</div></div>))}
          </div>
          <div style={{overflowX:"auto"}}>
            <table style={{borderCollapse:"collapse",background:"white",borderRadius:8,overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,0.07)",fontSize:11,minWidth:2400}}>
              <thead>
                <tr style={{background:"#0D2D5A"}}>
                  <th colSpan={3} style={{padding:"7px 9px",color:GOLD,fontWeight:700,fontSize:11,textAlign:"center",borderRight:"2px solid rgba(255,255,255,0.3)"}}>CLIENT DETAILS</th>
                  <th colSpan={1} style={{padding:"7px 9px",color:GOLD,fontWeight:700,fontSize:11,textAlign:"center",borderRight:"2px solid rgba(255,255,255,0.3)"}}>INSURER</th>
                  <th colSpan={5} style={{padding:"7px 9px",color:GOLD,fontWeight:700,fontSize:11,textAlign:"center",borderRight:"2px solid rgba(255,255,255,0.3)"}}>POLICY DETAILS</th>
                  <th colSpan={3} style={{padding:"7px 9px",color:GOLD,fontWeight:700,fontSize:11,textAlign:"center",borderRight:"2px solid rgba(255,255,255,0.3)"}}>PREMIUM</th>
                  <th colSpan={2} style={{padding:"7px 9px",color:GOLD,fontWeight:700,fontSize:11,textAlign:"center",borderRight:"2px solid rgba(255,255,255,0.3)"}}>COMMISSION</th>
                  <th colSpan={5} style={{padding:"7px 9px",color:GOLD,fontWeight:700,fontSize:11,textAlign:"center",borderRight:"2px solid rgba(255,255,255,0.3)"}}>AGENT DETAILS</th>
                  <th colSpan={6} style={{padding:"7px 9px",color:GOLD,fontWeight:700,fontSize:11,textAlign:"center"}}>PAYOUT DETAILS</th>
                  <th style={{padding:"7px 9px"}}/>
                </tr>
                <tr style={{background:NAVY}}>
                  <Th>Name</Th><Th>Type</Th><Th>Product</Th>
                  <Th>Insurer</Th>
                  <Th>Policy No.</Th><Th>Sum Insured</Th><Th>Type</Th><Th>Start</Th><Th>End</Th>
                  <Th center>Net (₹)</Th><Th center>GST (₹)</Th><Th center>Total (₹)</Th>
                  <Th center>%</Th><Th center>Amt (₹)</Th>
                  <Th>Agent Name</Th><Th center>%</Th><Th center>Amt (₹)</Th><Th center>TDS (₹)</Th><Th center>Net Paid (₹)</Th>
                  <Th>Status</Th><Th>Date</Th><Th center>Amt (₹)</Th><Th center>Diff (₹)</Th><Th>SOA Month</Th><Th>Remarks</Th>
                  <Th>Actions</Th>
                </tr>
                {/* Filter row */}
                <tr>
                  <FI v={brF.client} f={sbr("client")} ph="Client"/>
                  <FSel v={brF.clientType} f={sbr("clientType")} opts={CLIENT_TYPES}/>
                  <FSel v={brF.product} f={sbr("product")} opts={PRODUCTS}/>
                  <FSel v={brF.insurer} f={sbr("insurer")} opts={INSURER_OPTIONS}/>
                  <FI v={brF.policyNo} f={sbr("policyNo")} ph="Policy No."/>
                  <FX/> {/* Sum Insured */}
                  <FSel v={brF.policyType} f={sbr("policyType")} opts={POLICY_TYPES}/>
                  <FX/><FX/> {/* Start, End */}
                  <FX/><FX/><FX/> {/* Net, GST, Total */}
                  <FX/><FX/> {/* Comm %, Comm Amt */}
                  <FI v={brF.agentName} f={sbr("agentName")} ph="Agent name"/>
                  <FX/><FX/><FX/><FX/> {/* Agent %, Amt, TDS, Net Paid */}
                  <FSel v={brF.payoutStatus} f={sbr("payoutStatus")} opts={PAYOUT_STATUS}/>
                  <FX/><FX/><FX/> {/* Date, Amt, Diff */}
                  <FSel v={brF.soaMonth} f={sbr("soaMonth")} opts={SOA_MONTHS.filter(m=>m)}/>
                  <FX/><FX/> {/* Remarks, Actions */}
                </tr>
              </thead>
              <tbody>
                {brokerageFiltered.map((p,i)=>(
                  <tr key={p.id} style={{background:rowBg(i),borderBottom:"1px solid #E5E7EB"}}>
                    <td style={{padding:"7px 9px",fontSize:11,fontWeight:700,whiteSpace:"nowrap",borderRight:"1px solid #F3F4F6"}}>{p.client}</td>
                    <Td><Badge label={p.clientType||"—"} bg={GOLD_LIGHT} fg={NAVY}/></Td>
                    <Td>{p.product||p.lob}</Td><Td>{p.insurer}</Td><Td mono>{p.policyNo}</Td>
                    <Td bold>{fmt(p.si)}</Td>
                    <Td><Badge label={p.policyType||"—"} bg="#EFF6FF" fg={NAVY}/></Td>
                    <Td>{p.startDate}</Td><Td>{p.endDate}</Td>
                    <Td center>{fmt(p.netPremium||0)}</Td><Td center>{fmt(p.gst||0)}</Td><Td center bold>{fmt(p.premium||0)}</Td>
                    <Td center>{p.brokerPct}%</Td><Td center green bold>{fmt(p.commissionAmt||0)}</Td>
                    <Td>{p.agentName||"—"}</Td><Td center>{p.agentPct?`${p.agentPct}%`:"—"}</Td>
                    <Td center>{p.agentAmt?fmt(p.agentAmt):"—"}</Td><Td center red>{p.tds?fmt(p.tds):"—"}</Td>
                    <Td center green bold>{p.netPaid?fmt(p.netPaid):"—"}</Td>
                    <Td>{payBadge(p.payoutStatus||"Pending")}</Td><Td>{p.payoutDate||"—"}</Td>
                    <Td center>{p.payoutAmt?fmt(p.payoutAmt):"—"}</Td>
                    <Td center red={+p.payoutDiff>0} green={+p.payoutDiff===0}>{p.payoutDiff!==undefined&&p.payoutDiff!==""?fmt(p.payoutDiff):"—"}</Td>
                    <Td>{p.soaMonth||"—"}</Td>
                    <td style={{padding:"7px 9px",fontSize:11,color:"#6B7280",maxWidth:130}}>{p.brokerRemarks||"—"}</td>
                    <Td><IconBtn onClick={()=>openPolicyModal(p)} bg={GOLD_LIGHT} fg={NAVY}>✏</IconBtn></Td>
                  </tr>
                ))}
                <tr style={{background:`${NAVY}12`}}>
                  <td colSpan={9} style={{padding:"9px 12px",color:NAVY,fontSize:11,fontWeight:800}}>TOTAL ({brokerageFiltered.length} policies)</td>
                  <td style={{padding:"9px 9px",fontSize:11,fontWeight:800,textAlign:"center",color:NAVY}}>{fmt(bTot("netPremium"))}</td>
                  <td style={{padding:"9px 9px",fontSize:11,fontWeight:800,textAlign:"center",color:NAVY}}>{fmt(bTot("gst"))}</td>
                  <td style={{padding:"9px 9px",fontSize:11,fontWeight:800,textAlign:"center",color:NAVY}}>{fmt(bTot("premium"))}</td>
                  <td style={{padding:"9px 9px",fontSize:11,textAlign:"center"}}>—</td>
                  <td style={{padding:"9px 9px",fontSize:11,fontWeight:800,textAlign:"center",color:"#16A34A"}}>{fmt(bTot("commissionAmt"))}</td>
                  <td style={{padding:"9px 9px",fontSize:11,textAlign:"center"}}>—</td><td style={{padding:"9px 9px",fontSize:11,textAlign:"center"}}>—</td>
                  <td style={{padding:"9px 9px",fontSize:11,fontWeight:800,textAlign:"center",color:"#7C3AED"}}>{fmt(bTot("agentAmt"))}</td>
                  <td style={{padding:"9px 9px",fontSize:11,fontWeight:800,textAlign:"center",color:"#DC2626"}}>{fmt(bTot("tds"))}</td>
                  <td style={{padding:"9px 9px",fontSize:11,fontWeight:800,textAlign:"center",color:"#16A34A"}}>{fmt(bTot("netPaid"))}</td>
                  <td colSpan={2} style={{padding:"9px 9px",fontSize:11,textAlign:"center"}}>—</td>
                  <td style={{padding:"9px 9px",fontSize:11,fontWeight:800,textAlign:"center",color:"#059669"}}>{fmt(bTot("payoutAmt"))}</td>
                  <td style={{padding:"9px 9px",fontSize:11,fontWeight:800,textAlign:"center",color:"#DC2626"}}>{fmt(bTot("payoutDiff"))}</td>
                  <td colSpan={3}/>
                </tr>
                {brokerageFiltered.length===0&&<tr><td colSpan={27} style={{padding:28,textAlign:"center",color:"#9CA3AF"}}>No records for selected filter.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>)}

        {/* CLAIMS */}
        {tab==="claims"&&(<div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:8}}>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <select value={cFY} onChange={e=>setCFY(e.target.value)} style={{padding:"8px 10px",border:`1px solid ${GOLD}`,borderRadius:6,fontSize:12,background:"white",fontWeight:600,color:NAVY}}>{cFYOpts.map(f=><option key={f}>{f}</option>)}</select>
              <select value={cEB} onChange={e=>setCEB(e.target.value)} style={{padding:"8px 10px",border:`1px solid ${GOLD}`,borderRadius:6,fontSize:12,background:"white",fontWeight:600,color:NAVY}}>
                <option value="All">EB &amp; Non-EB</option><option value="EB">EB</option><option value="Non-EB">Non-EB</option>
              </select>
              <span style={{fontSize:12,color:"#6B7280"}}>{(showEB?ebClaims.length:0)+(showNonEB?nonEbClaims.length:0)} of {claims.length}</span>
              <ResetBtn onClick={()=>{setEbF(INIT_EBF);setNebF(INIT_NEF);}}/>
            </div>
            <button onClick={()=>openClaimModal(null)} style={{background:NAVY,color:"white",border:"none",padding:"9px 16px",borderRadius:6,fontWeight:700,cursor:"pointer",fontSize:12}}>+ Log Claim</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12,marginBottom:16}}>
            {[{label:"Total Claimed",val:fmt(baseFClaims.reduce((s,c)=>s+(+c.claimedAmt),0)),color:NAVY},{label:"Total Settled",val:fmt(baseFClaims.filter(c=>c.status==="Settled").reduce((s,c)=>s+(+c.settlementAmt),0)),color:"#16A34A"},{label:"Difference",val:fmt(baseFClaims.reduce((s,c)=>s+((+c.claimedAmt)-(+c.settlementAmt)),0)),color:"#DC2626"},{label:"Open Claims",val:baseFClaims.filter(c=>!["Settled","Repudiated","Closed"].includes(c.status)).length,color:"#D97706"}].map(k=>(<div key={k.label} style={{background:"white",borderRadius:8,padding:"12px 14px",borderLeft:`4px solid ${k.color}`,boxShadow:"0 1px 4px rgba(0,0,0,0.07)"}}><div style={{fontSize:11,color:"#6B7280",marginBottom:4}}>{k.label}</div><div style={{fontSize:18,fontWeight:800,color:k.color}}>{k.val}</div></div>))}
          </div>

          {/* EB Claims Table */}
          {showEB&&(<div style={{marginBottom:24}}>
            <div style={{fontWeight:700,color:NAVY,fontSize:13,marginBottom:8,display:"flex",alignItems:"center",gap:8}}>
              <Badge label="EB" bg="#DBEAFE" fg="#1E40AF"/> Employee Benefits Claims ({ebClaims.length})
            </div>
            <div style={{overflowX:"auto"}}>
              <table style={{borderCollapse:"collapse",background:"white",borderRadius:8,overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,0.07)",fontSize:11,minWidth:2100}}>
                <thead>
                  <tr style={{background:NAVY}}>
                    <Th>Category</Th><Th>Corporate Name</Th><Th>Emp Name</Th><Th>Emp ID</Th><Th>Patient</Th><Th>Insurer</Th><Th>Claim Type</Th><Th>Claim No.</Th><Th>Date of Admission</Th><Th>Date of Intimation</Th><Th>Intimation to Insurer</Th><Th>Doc Submission</Th><Th>Query Raised</Th><Th>Query Submitted</Th><Th>No of Days</Th><Th>Approved Date</Th><Th>Settlement TAT</Th><Th>Status</Th>
                    <Th bg="#1a5276">FU Client Date</Th><Th bg="#1a5276">FU Client Remarks</Th>
                    <Th bg="#154360">FU Insurer Date</Th><Th bg="#154360">FU Insurer Remarks</Th>
                    <Th>Claimed</Th><Th>Settled</Th><Th>Diff</Th><Th>Remarks</Th><Th>Actions</Th>
                  </tr>
                  <tr>
                    <FSel v={ebF.category} f={seb("category")} opts={EB_CATEGORIES}/>
                    <FI v={ebF.corporateName} f={seb("corporateName")} ph="Company"/>
                    <FI v={ebF.empName} f={seb("empName")} ph="Emp name"/>
                    <FX/>{/* Emp ID */}
                    <FX/>{/* Patient */}
                    <FSel v={ebF.insurer} f={seb("insurer")} opts={INSURER_OPTIONS}/>
                    <FSel v={ebF.claimType} f={seb("claimType")} opts={CLAIM_TYPES}/>
                    <FI v={ebF.claimNo} f={seb("claimNo")} ph="Claim no."/>
                    <FX/><FX/><FX/><FX/>{/* Dates */}
                    <FX/><FX/>{/* Query */}
                    <FX/><FX/><FX/>{/* Days, Approved, TAT */}
                    <FSel v={ebF.status} f={seb("status")} opts={CLAIM_STATUS_LIST}/>
                    <FX n={9}/>{/* FU + Amounts + Remarks + Actions */}
                  </tr>
                </thead>
                <tbody>
                  {ebClaims.map((c,i)=>{
                    const noDays=c.dateOfAdmission?Math.ceil((today-new Date(c.dateOfAdmission))/864e5):"—";
                    const tat=(c.dateOfAdmission&&c.claimApprovedDate)?Math.ceil((new Date(c.claimApprovedDate)-new Date(c.dateOfAdmission))/864e5)+"d":"—";
                    const diff=(+c.claimedAmt||0)-(+c.settlementAmt||0);
                    return(<tr key={c.id} style={{background:rowBg(i),borderBottom:"1px solid #E5E7EB"}}>
                      <Td><Badge label={c.category?.split("–")[0].trim()||"—"} bg={GOLD_LIGHT} fg={NAVY}/></Td>
                      <td style={{padding:"8px 10px",fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>{c.corporateName}</td>
                      <Td>{c.empName||"—"}</Td><Td mono>{c.empId||"—"}</Td><Td>{c.patientName||"—"}</Td>
                      <Td>{c.insurer}</Td><Td>{c.claimType}</Td><Td mono>{c.insurerClaimNo}</Td>
                      <Td>{c.dateOfAdmission||"—"}</Td><Td>{c.dateOfIntimation||"—"}</Td><Td>{c.dateOfIntimationToInsurer||"—"}</Td><Td>{c.docSubmissionDate||"—"}</Td>
                      <Td><span style={{color:c.queryRaised==="Yes"?"#DC2626":"inherit",fontWeight:c.queryRaised==="Yes"?700:400}}>{c.queryRaised}</span></Td>
                      <Td><span style={{color:c.querySubmitted==="Yes"?"#16A34A":"inherit",fontWeight:c.querySubmitted==="Yes"?700:400}}>{c.querySubmitted||"—"}</span></Td>
                      <Td><span style={{fontWeight:700,color:noDays>30?"#DC2626":noDays>15?"#D97706":"#374151"}}>{noDays}</span></Td>
                      <Td>{c.claimApprovedDate||"—"}</Td><Td>{tat}</Td><Td>{claimBadge(c.status)}</Td>
                      <Td bg="#EBF5FB">{c.fuClientDate||"—"}</Td>
                      <td style={{padding:"8px 10px",fontSize:11,background:"#EBF5FB",maxWidth:120}}>{c.fuClientRemarks||"—"}</td>
                      <Td bg="#E8F8F5">{c.fuInsurerDate||"—"}</Td>
                      <td style={{padding:"8px 10px",fontSize:11,background:"#E8F8F5",maxWidth:120}}>{c.fuInsurerRemarks||"—"}</td>
                      <Td bold>{fmt(c.claimedAmt||0)}</Td>
                      <Td green bold>{+c.settlementAmt>0?fmt(c.settlementAmt):"—"}</Td>
                      <Td><span style={{fontWeight:700,color:diff>0?"#DC2626":"#16A34A"}}>{+c.claimedAmt>0?fmt(diff):"—"}</span></Td>
                      <td style={{padding:"8px 10px",fontSize:11,color:"#6B7280",maxWidth:120}}>{c.remarks}</td>
                      <Td><div style={{display:"flex",gap:4}}><IconBtn onClick={()=>openClaimModal(c)} bg={GOLD_LIGHT} fg={NAVY}>✏</IconBtn><IconBtn onClick={()=>deleteClaim(c.id)} bg="#FEE2E2" fg="#DC2626">✕</IconBtn></div></Td>
                    </tr>);
                  })}
                  {ebClaims.length===0&&<tr><td colSpan={27} style={{padding:20,textAlign:"center",color:"#9CA3AF"}}>No EB claims match the filter.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>)}

          {/* Non-EB Claims Table */}
          {showNonEB&&(<div style={{marginBottom:24}}>
            <div style={{fontWeight:700,color:NAVY,fontSize:13,marginBottom:8,display:"flex",alignItems:"center",gap:8}}>
              <Badge label="Non-EB" bg="#F3F4F6" fg="#374151"/> Non-EB Claims ({nonEbClaims.length})
            </div>
            <div style={{overflowX:"auto"}}>
              <table style={{borderCollapse:"collapse",background:"white",borderRadius:8,overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,0.07)",fontSize:11,minWidth:2200}}>
                <thead>
                  <tr style={{background:NAVY}}>
                    <Th>Company Name</Th><Th>Risk Location</Th><Th>Claim Type</Th><Th>Insurer</Th>
                    <Th>Intimation (Client)</Th><Th>Intimation to Insurer</Th><Th>Surveyor Allotted</Th><Th>Inspection Date</Th>
                    <Th>Document No.</Th><Th>Docs Submitted</Th><Th>Claim Status</Th><Th>Claim Amount</Th>
                    <Th>No of Days</Th><Th>TAT (Konfido)</Th>
                    <Th bg="#1a5276">FU Date – Client</Th><Th bg="#1a5276">FU Status – Client</Th><Th bg="#1a5276">F&amp;F Docs Recd.</Th>
                    <Th bg="#154360">FU Date – Insurer</Th><Th bg="#154360">FU Status – Insurer</Th><Th bg="#154360">TAT</Th>
                    <Th>Settlement Amt</Th><Th>Actions</Th>
                  </tr>
                  <tr>
                    <FI v={nebF.corporateName} f={sneb("corporateName")} ph="Company"/>
                    <FI v={nebF.riskLocation} f={sneb("riskLocation")} ph="Location"/>
                    <FSel v={nebF.category} f={sneb("category")} opts={CLAIM_CATEGORIES.filter(c=>!EB_CATEGORIES.includes(c))}/>
                    <FSel v={nebF.insurer} f={sneb("insurer")} opts={INSURER_OPTIONS}/>
                    <FX/><FX/><FX/><FX/>{/* Date cols */}
                    <FX/><FX/>{/* Doc No, Docs submitted */}
                    <FSel v={nebF.status} f={sneb("status")} opts={CLAIM_STATUS_LIST}/>
                    <FX n={11}/>{/* Remaining cols */}
                  </tr>
                </thead>
                <tbody>
                  {nonEbClaims.map((c,i)=>{
                    const noDays=c.dateOfIntimation?Math.ceil((today-new Date(c.dateOfIntimation))/864e5):"—";
                    const kTAT=c.claimTATKonfido||daysBetween(c.dateOfIntimation,c.dateOfIntimationToInsurer);
                    const sTAT=c.nonEbTAT||daysBetween(c.dateOfIntimation,c.claimApprovedDate);
                    return(<tr key={c.id} style={{background:rowBg(i),borderBottom:"1px solid #E5E7EB"}}>
                      <td style={{padding:"8px 10px",fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>{c.corporateName}</td>
                      <Td>{c.riskLocation||"—"}</Td>
                      <Td>{c.category?.split("–")[0].trim()||c.claimType||"—"}</Td>
                      <Td>{c.insurer}</Td>
                      <Td>{c.dateOfIntimation||"—"}</Td><Td>{c.dateOfIntimationToInsurer||"—"}</Td>
                      <Td>{c.surveyorAllottedDate||"—"}</Td><Td>{c.inspectionDate||"—"}</Td>
                      <Td mono>{c.documentNo||"—"}</Td><Td>{c.docSubmissionDate||"—"}</Td>
                      <Td>{claimBadge(c.status)}</Td>
                      <Td bold>{fmt(c.claimedAmt||0)}</Td>
                      <Td><span style={{fontWeight:700,color:noDays>45?"#DC2626":noDays>20?"#D97706":"#374151"}}>{noDays}</span></Td>
                      <Td>{kTAT}{typeof kTAT==="number"?"d":""}</Td>
                      <Td bg="#EBF5FB">{c.fuClientDate||"—"}</Td>
                      <td style={{padding:"8px 10px",fontSize:11,background:"#EBF5FB",maxWidth:120}}>{c.fuClientStatus||"—"}</td>
                      <Td bg="#EBF5FB">{c.ffDocsReceivedDate||"—"}</Td>
                      <Td bg="#E8F8F5">{c.fuInsurerDate||"—"}</Td>
                      <td style={{padding:"8px 10px",fontSize:11,background:"#E8F8F5",maxWidth:120}}>{c.fuInsurerStatus||"—"}</td>
                      <td style={{padding:"8px 10px",fontSize:11,background:"#E8F8F5",fontWeight:600}}>{sTAT}{typeof sTAT==="number"?"d":""}</td>
                      <Td green bold>{+c.settlementAmt>0?fmt(c.settlementAmt):"—"}</Td>
                      <Td><div style={{display:"flex",gap:4}}><IconBtn onClick={()=>openClaimModal(c)} bg={GOLD_LIGHT} fg={NAVY}>✏</IconBtn><IconBtn onClick={()=>deleteClaim(c.id)} bg="#FEE2E2" fg="#DC2626">✕</IconBtn></div></Td>
                    </tr>);
                  })}
                  {nonEbClaims.length===0&&<tr><td colSpan={22} style={{padding:20,textAlign:"center",color:"#9CA3AF"}}>No Non-EB claims match the filter.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>)}
        </div>)}
      </div>

      {/* POLICY MODAL */}
      {showP&&(<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200}}>
        <div style={{background:"white",borderRadius:10,padding:26,width:760,maxHeight:"94vh",overflowY:"auto",boxShadow:"0 12px 40px rgba(0,0,0,0.25)"}}>
          <div style={{fontWeight:800,color:NAVY,fontSize:15,marginBottom:14,borderBottom:`3px solid ${GOLD}`,paddingBottom:10}}>{editPId?"Edit Policy":"Add New Policy"}</div>
          <SecHead>CLIENT &amp; POLICY DETAILS</SecHead>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
            <Inp label="Client Name *" value={pForm.client} onChange={spf("client")} span2 placeholder="M/s XYZ Pvt. Ltd."/>
            <Sel label="Client Type" value={pForm.clientType} onChange={spf("clientType")} options={CLIENT_TYPES}/>
            <Sel label="Product" value={pForm.product} onChange={spf("product")} options={PRODUCTS} span2/>
            <Sel label="Line of Business" value={pForm.lob} onChange={spf("lob")} options={LOB_OPTIONS}/>
            <Sel label="Insurer" value={pForm.insurer} onChange={spf("insurer")} options={INSURER_OPTIONS}/>
            <Inp label="Policy Number *" value={pForm.policyNo} onChange={spf("policyNo")} placeholder="INS/LOB/YYYY/XXX"/>
            <Sel label="Policy Type" value={pForm.policyType} onChange={spf("policyType")} options={POLICY_TYPES}/>
            <Inp label="Sum Insured (₹)" type="number" value={pForm.si} onChange={spf("si")} placeholder="0"/>
            <Inp label="Start Date" type="date" value={pForm.startDate} onChange={spf("startDate")}/>
            <Inp label="End Date" type="date" value={pForm.endDate} onChange={spf("endDate")}/>
            <Sel label="Payment Status" value={pForm.paymentStatus} onChange={spf("paymentStatus")} options={PAYMENT_STATUS}/>
            <Sel label="Renewal Status" value={pForm.renewalStatus} onChange={spf("renewalStatus")} options={RENEWAL_STATUS}/>
            <Inp label="Mobile No." type="tel" value={pForm.mobile} onChange={spf("mobile")} placeholder="9XXXXXXXXX"/>
            <Inp label="Email ID" type="email" value={pForm.email} onChange={spf("email")} span2 placeholder="client@email.com"/>
          </div>
          <SecHead bg="#FFF8E7">PREMIUM</SecHead>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
            <Inp label="Net Premium (₹)" type="number" value={pForm.netPremium} onChange={v=>{spf("netPremium")(v);spf("gst")(Math.round(+v*0.18));spf("premium")(Math.round(+v*1.18));}} placeholder="0"/>
            <Inp label="GST (₹)" type="number" value={pForm.gst} onChange={spf("gst")} placeholder="Auto @ 18%"/>
            <Inp label="Total Premium (₹)" type="number" value={pForm.premium} onChange={spf("premium")} placeholder="0"/>
          </div>
          <SecHead bg="#F0FDF4">POLICY COMMISSION</SecHead>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
            <Inp label="Commission %" type="number" value={pForm.brokerPct} onChange={v=>{spf("brokerPct")(v);const c=calcComm(pForm.netPremium,v);spf("commissionAmt")(c);const t=calcTDS(c,pForm.agentAmt);spf("tds")(t);spf("netPaid")(calcNet(c,pForm.agentAmt,t));}} placeholder="0"/>
            <Inp label="Commission Amount (₹)" value={pForm.commissionAmt?fmt(pForm.commissionAmt):""} onChange={()=>{}} readOnly placeholder="Auto-calculated"/>
          </div>
          <SecHead bg="#FAF5FF">AGENT DETAILS</SecHead>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr 1fr",gap:10,marginBottom:14}}>
            <Inp label="Agent Name" value={pForm.agentName} onChange={spf("agentName")} placeholder="Agent / RM" span2/>
            <Inp label="Agent %" type="number" value={pForm.agentPct} onChange={v=>{spf("agentPct")(v);const ag=calcAgAmt(pForm.netPremium,v);spf("agentAmt")(ag);const t=calcTDS(pForm.commissionAmt,ag);spf("tds")(t);spf("netPaid")(calcNet(pForm.commissionAmt,ag,t));}} placeholder="0"/>
            <Inp label="Agent Amount (₹)" value={pForm.agentAmt?fmt(pForm.agentAmt):""} onChange={()=>{}} readOnly placeholder="Auto-calc"/>
            <Inp label="TDS (₹)" value={pForm.tds?fmt(pForm.tds):""} onChange={()=>{}} readOnly placeholder="Auto (10%)"/>
            <Inp label="Net Paid (₹)" value={pForm.netPaid?fmt(pForm.netPaid):""} onChange={()=>{}} readOnly/>
          </div>
          <SecHead bg="#FFF1F2">PAYOUT DETAILS</SecHead>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:10,marginBottom:14}}>
            <Sel label="Payout Status" value={pForm.payoutStatus} onChange={spf("payoutStatus")} options={PAYOUT_STATUS}/>
            <Inp label="Payout Date" type="date" value={pForm.payoutDate} onChange={spf("payoutDate")}/>
            <Inp label="Payout Amount (₹)" type="number" value={pForm.payoutAmt} onChange={v=>{spf("payoutAmt")(v);spf("payoutDiff")(Math.round((+pForm.netPaid||0)-(+v)));}} placeholder="0"/>
            <Inp label="Difference (₹)" value={pForm.payoutDiff!==undefined&&pForm.payoutDiff!==""?fmt(pForm.payoutDiff):""} onChange={()=>{}} readOnly/>
            <Sel label="SOA Month" value={pForm.soaMonth||""} onChange={spf("soaMonth")} options={SOA_MONTHS}/>
            <Inp label="Remarks" value={pForm.brokerRemarks} onChange={spf("brokerRemarks")} span2 placeholder="Notes"/>
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
            <button onClick={()=>{setShowP(false);setEditPId(null);setPForm(EMPTY_P);}} style={{padding:"9px 16px",border:"1px solid #D1D5DB",borderRadius:6,cursor:"pointer",fontSize:12,background:"white"}}>Cancel</button>
            <button onClick={savePolicy} style={{background:NAVY,color:"white",border:"none",padding:"9px 18px",borderRadius:6,fontWeight:700,cursor:"pointer",fontSize:12}}>{editPId?"Update Policy":"Save Policy"}</button>
          </div>
        </div>
      </div>)}

      {/* CLAIM MODAL */}
      {showC&&(<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200}}>
        <div style={{background:"white",borderRadius:10,padding:26,width:720,maxHeight:"94vh",overflowY:"auto",boxShadow:"0 12px 40px rgba(0,0,0,0.25)"}}>
          <div style={{fontWeight:800,color:NAVY,fontSize:15,marginBottom:10,borderBottom:`3px solid ${GOLD}`,paddingBottom:10}}>{editCId?"Edit Claim":"Log New Claim"}</div>
          <div style={{display:"flex",marginBottom:14,gap:0,borderRadius:8,overflow:"hidden",border:`2px solid ${NAVY}`,width:"fit-content"}}>
            {["EB","Non-EB"].map(v=>(<button key={v} onClick={()=>{scf("ebType")(v);scf("category")(v==="EB"?"GMC – Group Mediclaim":"Motor OD");}} style={{padding:"9px 28px",border:"none",cursor:"pointer",fontWeight:800,fontSize:13,background:cForm.ebType===v?NAVY:"white",color:cForm.ebType===v?"white":NAVY}}>{v}</button>))}
          </div>
          <SecHead>BASIC DETAILS</SecHead>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
            <Inp label="Company / Corporate Name *" value={cForm.corporateName} onChange={scf("corporateName")} span2 placeholder="Client Name"/>
            <Sel label="Insurer" value={cForm.insurer} onChange={scf("insurer")} options={INSURER_OPTIONS}/>
            <Sel label="Category" value={cForm.category} onChange={v=>{scf("category")(v);scf("ebType")(autoEB(v));}} options={CLAIM_CATEGORIES} span2/>
            <Sel label="Type of Claim" value={cForm.claimType} onChange={scf("claimType")} options={CLAIM_TYPES}/>
            <Inp label="Insurer Claim No. *" value={cForm.insurerClaimNo} onChange={scf("insurerClaimNo")} placeholder="INS/CLM/YYYY/XXX"/>
            <Sel label="Status" value={cForm.status} onChange={scf("status")} options={CLAIM_STATUS_LIST}/>
          </div>
          {cForm.ebType==="EB"&&<>
            <SecHead>EMPLOYEE DETAILS</SecHead>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
              <Inp label="Emp Name" value={cForm.empName} onChange={scf("empName")} placeholder="Employee Name"/>
              <Inp label="Emp ID / Member ID" value={cForm.empId} onChange={scf("empId")} placeholder="EMP-XXXX"/>
              <Inp label="Patient Name" value={cForm.patientName} onChange={scf("patientName")} placeholder="Patient Name"/>
            </div>
            <SecHead>DATES &amp; DOCUMENTS</SecHead>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
              <Inp label="Date of Admission" type="date" value={cForm.dateOfAdmission} onChange={scf("dateOfAdmission")}/>
              <Inp label="Date of Intimation" type="date" value={cForm.dateOfIntimation} onChange={scf("dateOfIntimation")}/>
              <Inp label="Intimation to Insurer" type="date" value={cForm.dateOfIntimationToInsurer} onChange={scf("dateOfIntimationToInsurer")}/>
              <Inp label="Doc Submission Date" type="date" value={cForm.docSubmissionDate} onChange={scf("docSubmissionDate")}/>
              <Sel label="Query Raised" value={cForm.queryRaised} onChange={scf("queryRaised")} options={YES_NO}/>
              <Sel label="Query Submitted" value={cForm.querySubmitted} onChange={scf("querySubmitted")} options={["","Yes","No"]}/>
              <Inp label="Claim Approved Date" type="date" value={cForm.claimApprovedDate} onChange={scf("claimApprovedDate")}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              <div style={{background:"#EBF5FB",borderRadius:8,padding:10}}><div style={{fontSize:11,fontWeight:700,color:"#1a5276",marginBottom:8}}>Follow Up — Client</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}><Inp label="Date" type="date" value={cForm.fuClientDate} onChange={scf("fuClientDate")}/><Inp label="Remarks" value={cForm.fuClientRemarks} onChange={scf("fuClientRemarks")} placeholder="Notes"/></div></div>
              <div style={{background:"#E8F8F5",borderRadius:8,padding:10}}><div style={{fontSize:11,fontWeight:700,color:"#154360",marginBottom:8}}>Follow Up — Insurer</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}><Inp label="Date" type="date" value={cForm.fuInsurerDate} onChange={scf("fuInsurerDate")}/><Inp label="Remarks" value={cForm.fuInsurerRemarks} onChange={scf("fuInsurerRemarks")} placeholder="Notes"/></div></div>
            </div>
          </>}
          {cForm.ebType==="Non-EB"&&<>
            <SecHead>CLAIM DATES &amp; SURVEY</SecHead>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
              <Inp label="Risk Location" value={cForm.riskLocation} onChange={scf("riskLocation")} placeholder="City / Address" span2/>
              <Inp label="Date of Intimation (Client)" type="date" value={cForm.dateOfIntimation} onChange={scf("dateOfIntimation")}/>
              <Inp label="Date of Intimation to Insurer" type="date" value={cForm.dateOfIntimationToInsurer} onChange={scf("dateOfIntimationToInsurer")}/>
              <Inp label="Surveyor Allotted Date" type="date" value={cForm.surveyorAllottedDate} onChange={scf("surveyorAllottedDate")}/>
              <Inp label="Inspection Date" type="date" value={cForm.inspectionDate} onChange={scf("inspectionDate")}/>
              <Inp label="Document No." value={cForm.documentNo} onChange={scf("documentNo")} placeholder="DOC/XXX"/>
              <Inp label="Documents Submitted to Insurer" type="date" value={cForm.docSubmissionDate} onChange={scf("docSubmissionDate")}/>
              <Inp label="Claim Approved Date" type="date" value={cForm.claimApprovedDate} onChange={scf("claimApprovedDate")}/>
              <Inp label="Claim TAT — Konfido (days)" type="number" value={cForm.claimTATKonfido} onChange={scf("claimTATKonfido")} placeholder="Auto if blank"/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              <div style={{background:"#EBF5FB",borderRadius:8,padding:10}}><div style={{fontSize:11,fontWeight:700,color:"#1a5276",marginBottom:8}}>Follow Up — Client</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}><Inp label="Follow Up Date" type="date" value={cForm.fuClientDate} onChange={scf("fuClientDate")}/><Inp label="FU Status – Client" value={cForm.fuClientStatus} onChange={scf("fuClientStatus")} placeholder="Status"/><Inp label="F&F Docs Received Date" type="date" value={cForm.ffDocsReceivedDate} onChange={scf("ffDocsReceivedDate")} span2/></div></div>
              <div style={{background:"#E8F8F5",borderRadius:8,padding:10}}><div style={{fontSize:11,fontWeight:700,color:"#154360",marginBottom:8}}>Follow Up — Insurer</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}><Inp label="Follow Up Date" type="date" value={cForm.fuInsurerDate} onChange={scf("fuInsurerDate")}/><Inp label="FU Status – Insurer" value={cForm.fuInsurerStatus} onChange={scf("fuInsurerStatus")} placeholder="Status"/><Inp label="TAT (days)" type="number" value={cForm.nonEbTAT} onChange={scf("nonEbTAT")} placeholder="Auto if blank" span2/></div></div>
            </div>
          </>}
          <SecHead bg="#F0FDF4">AMOUNTS</SecHead>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
            <Inp label="Claimed Amount (₹)" type="number" value={cForm.claimedAmt} onChange={scf("claimedAmt")} placeholder="0"/>
            <Inp label="Settlement Amount (₹)" type="number" value={cForm.settlementAmt} onChange={scf("settlementAmt")} placeholder="0"/>
            <div><label style={{fontSize:12,fontWeight:600,color:"#374151",display:"block",marginBottom:4}}>Difference (₹)</label><div style={{padding:"8px 10px",border:"1px solid #E5E7EB",borderRadius:6,fontSize:13,background:"#F9FAFB",fontWeight:700,color:((+cForm.claimedAmt)-(+cForm.settlementAmt))>0?"#DC2626":"#16A34A"}}>{cForm.claimedAmt?fmt((+cForm.claimedAmt||0)-(+cForm.settlementAmt||0)):"—"}</div></div>
            <Inp label="Remarks" value={cForm.remarks} onChange={scf("remarks")} full placeholder="General remarks"/>
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}><button onClick={()=>{setShowC(false);setEditCId(null);setCForm(EMPTY_C);}} style={{padding:"9px 16px",border:"1px solid #D1D5DB",borderRadius:6,cursor:"pointer",fontSize:12,background:"white"}}>Cancel</button><button onClick={saveClaim} style={{background:NAVY,color:"white",border:"none",padding:"9px 18px",borderRadius:6,fontWeight:700,cursor:"pointer",fontSize:12}}>{editCId?"Update Claim":"Save Claim"}</button></div>
        </div>
      </div>)}

      {/* PIN MODALS */}
      {showPinModal&&<PinModal storedPin={brokerPin} onSuccess={()=>{setPinUnlocked(true);setShowPinModal(false);setTab("brokerage");}} onCancel={()=>setShowPinModal(false)}/>}
      {showCPModal&&(<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300}}><div style={{background:"white",borderRadius:12,padding:28,width:320,boxShadow:"0 16px 48px rgba(0,0,0,0.3)"}}><div style={{fontWeight:800,color:NAVY,fontSize:15,marginBottom:16}}>🔑 Change Brokerage PIN</div><div style={{marginBottom:12}}><label style={{fontSize:12,fontWeight:600,display:"block",marginBottom:4}}>New PIN</label><input type="password" value={newPin} onChange={e=>setNewPin(e.target.value)} maxLength={8} style={{width:"100%",padding:"9px 12px",border:"1px solid #D1D5DB",borderRadius:6,fontSize:14,letterSpacing:4,boxSizing:"border-box"}}/></div><div style={{marginBottom:12}}><label style={{fontSize:12,fontWeight:600,display:"block",marginBottom:4}}>Confirm PIN</label><input type="password" value={newPin2} onChange={e=>setNewPin2(e.target.value)} maxLength={8} style={{width:"100%",padding:"9px 12px",border:"1px solid #D1D5DB",borderRadius:6,fontSize:14,letterSpacing:4,boxSizing:"border-box"}}/></div>{cpErr&&<div style={{color:"#DC2626",fontSize:12,marginBottom:8}}>{cpErr}</div>}<div style={{display:"flex",gap:10,marginTop:16}}><button onClick={()=>{setShowCPModal(false);setNewPin("");setNewPin2("");setCpErr("");}} style={{flex:1,padding:"9px",border:"1px solid #D1D5DB",borderRadius:8,cursor:"pointer",fontSize:12,background:"white"}}>Cancel</button><button onClick={changePin} style={{flex:1,padding:"9px",background:NAVY,color:"white",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:12}}>Update PIN</button></div></div></div>)}
    </div>
  );
}
