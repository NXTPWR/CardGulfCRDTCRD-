import React, { useState, useMemo, useEffect } from "react";
import {
  Search, SlidersHorizontal, X, Star, ChevronDown, Menu, ArrowRight,
  Check, Plane, Sparkles, ShieldCheck, ExternalLink, Plus, Minus,
  ArrowLeft, ChevronRight, Info
} from "lucide-react";

/* ============================== DATA ============================== */
// Starter dataset of REAL, currently-offered card products. Fees, rates and
// perks change often -- always verify current terms on the issuer's own
// page before applying. This is a verified starter set (not the full 150+
// target); expand it in the same batches, never with invented cards.

const CARDS = [
  // ---------------- USA ----------------
  { id:"us-csp", name:"Sapphire Preferred", issuer:"Chase", country:"USA", network:"Visa", fee:95, forex:"0%", income:"No set minimum (good/excellent credit)", type:"Points", rate:"2x–5x points", welcome:"60,000 bonus points after $4,000 spend / 3 mo", cashback:false, travel:true, lounge:false, dining:true, fuel:false, shopping:false, rating:4.7, bestFor:"First premium travel card", pros:["Strong transfer partners","Solid welcome bonus","No foreign transaction fees"], cons:["No lounge access","Travel/dining category caps"], url:"https://creditcards.chase.com/travel-credit-cards/sapphire/preferred" },
  { id:"us-csr", name:"Sapphire Reserve", issuer:"Chase", country:"USA", network:"Visa", fee:795, forex:"0%", income:"Excellent credit recommended", type:"Points", rate:"3x–8x points", welcome:"100,000 bonus points after $6,000 spend / 3 mo", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.6, bestFor:"Frequent flyers who max the credits", pros:["Priority Pass + Chase Sapphire Lounges","$300 travel credit + big lifestyle credit stack","Strong travel protections"], cons:["$795 fee is steep unless credits are used","Complex credit stack to track"], url:"https://creditcards.chase.com/travel-credit-cards/sapphire/reserve" },
  { id:"us-cfu", name:"Freedom Unlimited", issuer:"Chase", country:"USA", network:"Visa", fee:0, forex:"3%", income:"No set minimum", type:"Cashback", rate:"1.5%–5% cashback", welcome:"$200 bonus after $500 spend / 3 mo", cashback:true, travel:false, lounge:false, dining:true, fuel:false, shopping:false, rating:4.5, bestFor:"Simple everyday cashback", pros:["No annual fee","Flat 1.5% baseline on everything"], cons:["3% foreign transaction fee"], url:"https://creditcards.chase.com/cash-back-credit-cards/freedom/unlimited" },
  { id:"us-cff", name:"Freedom Flex", issuer:"Chase", country:"USA", network:"Mastercard", fee:0, forex:"3%", income:"No set minimum", type:"Cashback", rate:"5% rotating categories", welcome:"$200 bonus after $500 spend / 3 mo", cashback:true, travel:false, lounge:false, dining:true, fuel:true, shopping:true, rating:4.4, bestFor:"Rotating 5% categories", pros:["No annual fee","5% categories can be lucrative if tracked"], cons:["Requires quarterly activation","3% foreign transaction fee"], url:"https://creditcards.chase.com/cash-back-credit-cards/freedom/flex" },
  { id:"us-amex-plat", name:"The Platinum Card", issuer:"American Express", country:"USA", network:"Amex", fee:895, forex:"0%", income:"Excellent credit recommended", type:"Points", rate:"5x flights & prepaid hotels", welcome:"Varies by offer (check current amount)", cashback:false, travel:true, lounge:true, dining:false, fuel:false, shopping:false, rating:4.6, bestFor:"Luxury lounge access", pros:["1,550+ lounges incl. Centurion","Deep statement-credit stack"], cons:["$895 fee, credits require active enrollment","Credits often need specific merchants"], url:"https://www.americanexpress.com/us/credit-cards/card/platinum/" },
  { id:"us-amex-gold", name:"American Express Gold Card", issuer:"American Express", country:"USA", network:"Amex", fee:325, forex:"0%", income:"Good/excellent credit recommended", type:"Points", rate:"4x dining & groceries (cap)", welcome:"Varies by offer (check current amount)", cashback:false, travel:false, lounge:false, dining:true, fuel:false, shopping:false, rating:4.6, bestFor:"Dining and grocery spend", pros:["Strong dining/grocery multiplier","Dining credits offset the fee"], cons:["Grocery bonus is capped","No lounge access"], url:"https://www.americanexpress.com/us/credit-cards/card/gold-card/" },
  { id:"us-amex-bcp", name:"Blue Cash Preferred", issuer:"American Express", country:"USA", network:"Amex", fee:95, forex:"2.7%", income:"No set minimum", type:"Cashback", rate:"6% groceries (cap), 3% transit", welcome:"Varies by offer (check current amount)", cashback:true, travel:false, lounge:false, dining:false, fuel:true, shopping:false, rating:4.5, bestFor:"Grocery-heavy households", pros:["Best-in-class grocery cashback","3% on gas and transit"], cons:["Grocery cashback is capped annually","Foreign transaction fee applies"], url:"https://www.americanexpress.com/us/credit-cards/card/blue-cash-preferred/" },
  { id:"us-amex-bce", name:"Blue Cash Everyday", issuer:"American Express", country:"USA", network:"Amex", fee:0, forex:"2.7%", income:"No set minimum", type:"Cashback", rate:"3% groceries/gas (cap)", welcome:"Varies by offer (check current amount)", cashback:true, travel:false, lounge:false, dining:false, fuel:true, shopping:false, rating:4.3, bestFor:"No-fee grocery cashback", pros:["No annual fee","Decent grocery/gas rate"], cons:["Lower cap than Blue Cash Preferred"], url:"https://www.americanexpress.com/us/credit-cards/card/blue-cash-everyday/" },
  { id:"us-c1-vx", name:"Venture X", issuer:"Capital One", country:"USA", network:"Visa", fee:395, forex:"0%", income:"Excellent credit recommended", type:"Miles", rate:"2x–10x miles", welcome:"75,000 bonus miles after $4,000 spend / 3 mo", cashback:false, travel:true, lounge:true, dining:false, fuel:false, shopping:false, rating:4.7, bestFor:"Best value premium lounge card", pros:["$395 fee largely offset by $300 travel credit + anniversary miles","Capital One Lounges + Priority Pass"], cons:["Lounge network smaller than Amex Centurion"], url:"https://www.capitalone.com/credit-cards/venture-x/" },
  { id:"us-c1-vr", name:"Venture Rewards", issuer:"Capital One", country:"USA", network:"Visa", fee:95, forex:"0%", income:"Good/excellent credit recommended", type:"Miles", rate:"2x miles flat", welcome:"75,000 bonus miles after $4,000 spend / 3 mo", cashback:false, travel:true, lounge:false, dining:false, fuel:false, shopping:false, rating:4.5, bestFor:"Simple flat-rate travel miles", pros:["Flat 2x on everything","No foreign transaction fees"], cons:["No lounge access or travel credit"], url:"https://www.capitalone.com/credit-cards/venture/" },
  { id:"us-c1-qs", name:"Quicksilver", issuer:"Capital One", country:"USA", network:"Mastercard", fee:0, forex:"0%", income:"No set minimum", type:"Cashback", rate:"1.5% cashback flat", welcome:"$200 bonus after $500 spend / 3 mo", cashback:true, travel:false, lounge:false, dining:false, fuel:false, shopping:false, rating:4.4, bestFor:"No-fee flat cashback", pros:["No annual fee","No foreign transaction fees"], cons:["No bonus categories"], url:"https://www.capitalone.com/credit-cards/quicksilver/" },
  { id:"us-c1-savor", name:"SavorOne", issuer:"Capital One", country:"USA", network:"Mastercard", fee:0, forex:"0%", income:"Good/excellent credit recommended", type:"Cashback", rate:"3% dining, entertainment, groceries", welcome:"$200 bonus after $500 spend / 3 mo", cashback:true, travel:false, lounge:false, dining:true, fuel:false, shopping:false, rating:4.4, bestFor:"Dining & entertainment cashback", pros:["No annual fee","Broad 3% categories"], cons:["No travel/lounge perks"], url:"https://www.capitalone.com/credit-cards/savorone/" },
  { id:"us-citi-dc", name:"Citi Double Cash", issuer:"Citi", country:"USA", network:"Mastercard", fee:0, forex:"3%", income:"No set minimum", type:"Cashback", rate:"2% cashback (1% buy + 1% pay)", welcome:"Varies by offer (check current amount)", cashback:true, travel:false, lounge:false, dining:false, fuel:false, shopping:false, rating:4.5, bestFor:"Simple flat 2% cashback", pros:["No annual fee","Easy-to-understand flat rate"], cons:["Foreign transaction fee applies"], url:"https://www.citi.com/credit-cards/citi-double-cash-credit-card" },
  { id:"us-citi-premier", name:"Citi Premier", issuer:"Citi", country:"USA", network:"Mastercard", fee:95, forex:"0%", income:"Good/excellent credit recommended", type:"Points", rate:"3x travel, dining, gas, groceries", welcome:"Varies by offer (check current amount)", cashback:false, travel:true, lounge:false, dining:true, fuel:true, shopping:false, rating:4.3, bestFor:"Everyday travel points", pros:["Broad 3x categories","Annual hotel savings benefit"], cons:["No lounge access"], url:"https://www.citi.com/credit-cards/citi-premier-credit-card" },
  { id:"us-wf-ac", name:"Active Cash", issuer:"Wells Fargo", country:"USA", network:"Visa", fee:0, forex:"3%", income:"Good/excellent credit recommended", type:"Cashback", rate:"2% cashback flat", welcome:"$200 bonus after $500 spend / 3 mo", cashback:true, travel:false, lounge:false, dining:false, fuel:false, shopping:false, rating:4.4, bestFor:"Flat 2% cashback, no fee", pros:["No annual fee","Flat 2% on everything"], cons:["3% foreign transaction fee"], url:"https://www.wellsfargo.com/credit-cards/active-cash/" },
  { id:"us-disc-cb", name:"Discover it Cash Back", issuer:"Discover", country:"USA", network:"Discover", fee:0, forex:"0%", income:"No set minimum", type:"Cashback", rate:"5% rotating categories (cap)", welcome:"Cashback Match — all first-year cashback matched", cashback:true, travel:false, lounge:false, dining:false, fuel:true, shopping:true, rating:4.3, bestFor:"Rotating category cashback", pros:["Unique first-year cashback match","No annual fee"], cons:["5% categories require quarterly activation","Narrower international acceptance"], url:"https://www.discover.com/credit-cards/cash-back/it-card.html" },
  // ---------------- UAE ----------------
  { id:"ae-enbd-sig", name:"Skywards Signature", issuer:"Emirates NBD", country:"UAE", network:"Visa", fee:750, forex:"2.99%", income:"AED 15,000/month", type:"Miles", rate:"1 mile per AED 2", welcome:"Bonus Skywards Miles on signup spend", cashback:false, travel:true, lounge:false, dining:false, fuel:false, shopping:false, rating:4.2, bestFor:"Emirates Skywards flyers", pros:["Direct Skywards Miles earning","Emirates flight perks"], cons:["Forex fee on non-AED spend","No lounge access on base tier"], url:"https://www.emiratesnbd.com/en/cards/credit-cards" },
  { id:"ae-enbd-inf", name:"Skywards Infinite", issuer:"Emirates NBD", country:"UAE", network:"Visa", fee:1575, forex:"2.1%", income:"AED 30,000/month", type:"Miles", rate:"1 mile per AED 2, bonus categories", welcome:"40,000 Skywards Miles on qualifying spend", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.5, bestFor:"Frequent Emirates flyers", pros:["Unlimited airport lounge access","Rotana & cinema privileges"], cons:["High annual fee","High income requirement"], url:"https://www.emiratesnbd.com/en/cards/credit-cards/skywards-infinite-credit-card" },
  { id:"ae-adcb-trav", name:"Traveller Card", issuer:"ADCB", country:"UAE", network:"Visa", fee:1050, forex:"0%", income:"AED 15,000/month", type:"Miles", rate:"Points redeemable across airlines/hotels", welcome:"Bonus points on signup spend", cashback:false, travel:true, lounge:true, dining:false, fuel:false, shopping:false, rating:4.4, bestFor:"Zero forex-fee travel", pros:["No foreign transaction fees","Flexible airline/hotel redemption"], cons:["Annual fee not waivable on base spend"], url:"https://www.adcb.com/en/personal/cards/credit-cards/" },
  { id:"ae-adcb-365", name:"365 Cashback Card", issuer:"ADCB", country:"UAE", network:"Visa", fee:299, forex:"2.5%", income:"AED 5,000/month", type:"Cashback", rate:"Up to 5% cashback by category", welcome:"Cashback boost on signup spend", cashback:true, travel:false, lounge:false, dining:true, fuel:true, shopping:true, rating:4.1, bestFor:"Everyday cashback", pros:["Low annual fee","Category-based cashback up to 5%"], cons:["Top cashback tier has spend caps"], url:"https://www.adcb.com/en/personal/cards/credit-cards/" },
  { id:"ae-fab-inf", name:"Visa Infinite", issuer:"FAB", country:"UAE", network:"Visa", fee:1500, forex:"2.5%", income:"AED 30,000/month", type:"Points", rate:"Accelerated points on travel & dining", welcome:"Bonus points on signup spend", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.3, bestFor:"FAB premium banking clients", pros:["Airport lounge access","Concierge & travel insurance"], cons:["High income requirement"], url:"https://www.bankfab.com/en-ae/personal/cards/credit-cards" },
  { id:"ae-fab-cash", name:"Cashback Card", issuer:"FAB", country:"UAE", network:"Visa", fee:0, forex:"2.5%", income:"AED 5,000/month", type:"Cashback", rate:"Up to 5% cashback", welcome:"Cashback boost on signup spend", cashback:true, travel:false, lounge:false, dining:true, fuel:true, shopping:true, rating:4.0, bestFor:"No-fee everyday cashback", pros:["No annual fee","Broad cashback categories"], cons:["Top rate capped monthly"], url:"https://www.bankfab.com/en-ae/personal/cards/credit-cards" },
  { id:"ae-mashreq-world", name:"World Card", issuer:"Mashreq", country:"UAE", network:"Mastercard", fee:700, forex:"2.75%", income:"AED 15,000/month", type:"Points", rate:"Salaam/rewards points on spend", welcome:"Bonus points on signup spend", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.1, bestFor:"Mashreq World rewards", pros:["Lounge access included","Strong dining privileges"], cons:["Mid-tier annual fee"], url:"https://www.mashreqbank.com/uae/en/personal-banking/cards/credit-cards" },
  { id:"ae-mashreq-salaam", name:"Salaam Titanium", issuer:"Mashreq", country:"UAE", network:"Visa", fee:0, forex:"2.75%", income:"AED 5,000/month", type:"Cashback", rate:"Shariah-compliant rewards", welcome:"Welcome rewards on signup spend", cashback:true, travel:false, lounge:false, dining:false, fuel:false, shopping:true, rating:3.9, bestFor:"Islamic, no-fee entry card", pros:["No annual fee","Shariah-compliant"], cons:["Fewer premium perks"], url:"https://www.mashreqbank.com/uae/en/personal-banking/cards/credit-cards" },
  { id:"ae-dib-prime", name:"Prime Card", issuer:"Dubai Islamic Bank", country:"UAE", network:"Visa", fee:199, forex:"2.75%", income:"AED 5,000/month", type:"Cashback", rate:"Shariah-compliant cashback", welcome:"Welcome cashback on signup spend", cashback:true, travel:false, lounge:false, dining:true, fuel:true, shopping:true, rating:4.0, bestFor:"Islamic everyday cashback", pros:["Low annual fee","Shariah-compliant structure"], cons:["Lounge access not included"], url:"https://www.dib.ae/personal/cards/credit-cards" },
  { id:"ae-hsbc-premier", name:"Premier Mastercard", issuer:"HSBC UAE", country:"UAE", network:"Mastercard", fee:0, forex:"2.75%", income:"HSBC Premier relationship required", type:"Points", rate:"Reward points on spend", welcome:"Bonus points for Premier clients", cashback:false, travel:true, lounge:true, dining:false, fuel:false, shopping:false, rating:4.3, bestFor:"HSBC Premier relationship clients", pros:["No annual fee for Premier clients","Global lounge access"], cons:["Requires HSBC Premier banking relationship"], url:"https://www.hsbc.ae/credit-cards/" },
  { id:"ae-hsbc-cashback", name:"Cashback Credit Card", issuer:"HSBC UAE", country:"UAE", network:"Visa", fee:315, forex:"2.75%", income:"AED 8,000/month", type:"Cashback", rate:"Up to 3.5% cashback", welcome:"Cashback boost on signup spend", cashback:true, travel:false, lounge:false, dining:true, fuel:true, shopping:true, rating:4.0, bestFor:"Straightforward cashback", pros:["Broad cashback categories","Established issuer"], cons:["Mid-tier annual fee"], url:"https://www.hsbc.ae/credit-cards/" },
  { id:"ae-sc-platinum", name:"Platinum Cashback", issuer:"Standard Chartered UAE", country:"UAE", network:"Visa", fee:300, forex:"2.5%", income:"AED 8,000/month", type:"Cashback", rate:"Up to 5% cashback", welcome:"Cashback boost on signup spend", cashback:true, travel:false, lounge:false, dining:true, fuel:false, shopping:true, rating:4.0, bestFor:"High cashback on select categories", pros:["Strong category cashback rate","Easy redemption"], cons:["Top rate has monthly cap"], url:"https://www.sc.com/ae/credit-cards/" },
  { id:"ae-sc-rewards", name:"Rewards+ Card", issuer:"Standard Chartered UAE", country:"UAE", network:"Mastercard", fee:750, forex:"2.5%", income:"AED 15,000/month", type:"Points", rate:"Points on international & dining spend", welcome:"Bonus points on signup spend", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.1, bestFor:"Points collectors", pros:["Lounge access included","Bonus points on dining/travel"], cons:["Higher annual fee tier"], url:"https://www.sc.com/ae/credit-cards/" },
  { id:"ae-rak-world", name:"World Mastercard", issuer:"RAKBANK", country:"UAE", network:"Mastercard", fee:500, forex:"2.99%", income:"AED 8,000/month", type:"Points", rate:"Rewards points + cashback options", welcome:"Bonus points on signup spend", cashback:true, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.0, bestFor:"RAKBANK customers wanting flexibility", pros:["Lounge access included","Flexible rewards redemption"], cons:["Smaller partner network than big-4 banks"], url:"https://www.rakbank.ae/wps/portal/rakbank/personalbanking/cards/creditcards" },
  { id:"ae-cbd-indigo", name:"Indigo Card", issuer:"Commercial Bank of Dubai", country:"UAE", network:"Visa", fee:300, forex:"2.75%", income:"AED 5,000/month", type:"Points", rate:"Rewards points on spend", welcome:"Bonus points on signup spend", cashback:false, travel:false, lounge:false, dining:true, fuel:true, shopping:true, rating:3.9, bestFor:"CBD everyday banking clients", pros:["Accessible income requirement","Solid dining/fuel perks"], cons:["No lounge access"], url:"https://www.cbd.ae/personal/cards/credit-cards" },
  // ---------------- India ----------------
  { id:"in-hdfc-regalia", name:"Regalia Gold", issuer:"HDFC Bank", country:"India", network:"Visa/Mastercard", fee:2500, forex:"2%", income:"₹1,00,000+/month (indicative)", type:"Points", rate:"4 points per ₹150", welcome:"Bonus reward points + gift voucher on joining", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:true, rating:4.4, bestFor:"Premium everyday rewards", pros:["Domestic + limited international lounge access","Strong milestone benefits"], cons:["Annual fee unless spend threshold met"], url:"https://www.hdfcbank.com/personal/pay/cards/credit-cards" },
  { id:"in-hdfc-infinia", name:"Infinia", issuer:"HDFC Bank", country:"India", network:"Visa/Mastercard", fee:12500, forex:"2%", income:"Invite-only / high income", type:"Points", rate:"5 points per ₹150 (higher on select spends)", welcome:"Premium welcome benefits on joining", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:true, rating:4.7, bestFor:"Super-premium travel & lifestyle", pros:["Unlimited domestic + international lounge access","Strong reward redemption value"], cons:["High fee, largely invite-only"], url:"https://www.hdfcbank.com/personal/pay/cards/credit-cards" },
  { id:"in-hdfc-millennia", name:"Millennia", issuer:"HDFC Bank", country:"India", network:"Visa/Mastercard", fee:1000, forex:"2%", income:"₹35,000+/month (indicative)", type:"Cashback", rate:"5% cashback on select online spends", welcome:"Cashback boost on joining spend", cashback:true, travel:false, lounge:true, dining:false, fuel:false, shopping:true, rating:4.5, bestFor:"Online shopping cashback", pros:["Fee waived on annual spend threshold","Strong online-merchant cashback"], cons:["Cashback capped per category"], url:"https://www.hdfcbank.com/personal/pay/cards/credit-cards" },
  { id:"in-hdfc-diners", name:"Diners Club Black", issuer:"HDFC Bank", country:"India", network:"Diners Club", fee:10000, forex:"2%", income:"₹1,50,000+/month (indicative)", type:"Points", rate:"5 points per ₹150 (10x on select brands)", welcome:"Premium welcome benefits on joining", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.5, bestFor:"Diners Club travel & dining perks", pros:["Golf & lounge privileges","Strong milestone benefits"], cons:["Narrower merchant acceptance than Visa/Mastercard"], url:"https://www.hdfcbank.com/personal/pay/cards/credit-cards" },
  { id:"in-icici-amazonpay", name:"Amazon Pay ICICI", issuer:"ICICI Bank", country:"India", network:"Visa", fee:0, forex:"3.5%", income:"No set minimum", type:"Cashback", rate:"5% on Amazon (Prime), 1–2% elsewhere", welcome:"Amazon cashback on activation", cashback:true, travel:false, lounge:false, dining:false, fuel:false, shopping:true, rating:4.6, bestFor:"Amazon shoppers", pros:["Lifetime free, no annual fee","Strong Amazon cashback for Prime members"], cons:["Best rate needs Prime membership"], url:"https://www.icicibank.com/personal-banking/cards/credit-card" },
  { id:"in-icici-sapphiro", name:"Sapphiro", issuer:"ICICI Bank", country:"India", network:"Visa/Mastercard", fee:6500, forex:"3.5%", income:"₹90,000+/month (indicative)", type:"Points", rate:"2–4 points per ₹100", welcome:"Bonus reward points on joining", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.2, bestFor:"Premium ICICI rewards", pros:["Airport lounge access","Golf privileges"], cons:["Foreign transaction fee is on the higher side"], url:"https://www.icicibank.com/personal-banking/cards/credit-card" },
  { id:"in-sbi-elite", name:"SBI Card ELITE", issuer:"SBI Card", country:"India", network:"Visa/Mastercard", fee:4999, forex:"3.5%", income:"₹1,00,000+/month (indicative)", type:"Points", rate:"2–5 points per ₹100", welcome:"Milestone vouchers + bonus points on joining", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:true, rating:4.3, bestFor:"SBI premium rewards", pros:["Unlimited domestic lounge access","Strong milestone vouchers"], cons:["High foreign transaction fee"], url:"https://www.sbicard.com/en/personal/credit-cards.page" },
  { id:"in-sbi-simplyclick", name:"SimplyCLICK", issuer:"SBI Card", country:"India", network:"Visa/Mastercard", fee:499, forex:"3.5%", income:"₹20,000+/month (indicative)", type:"Points", rate:"10x points on select online spends", welcome:"Gift voucher on joining", cashback:false, travel:false, lounge:false, dining:false, fuel:false, shopping:true, rating:4.2, bestFor:"Online-shopping reward points", pros:["Fee waived on annual spend threshold","10x rewards on partner sites"], cons:["Base rate outside partners is modest"], url:"https://www.sbicard.com/en/personal/credit-cards.page" },
  { id:"in-axis-magnus", name:"Magnus", issuer:"Axis Bank", country:"India", network:"Visa/Mastercard", fee:12500, forex:"3.5%", income:"₹1,50,000+/month (indicative)", type:"Points", rate:"12–25 points per ₹200 (tiered)", welcome:"Large welcome edge points on joining", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.6, bestFor:"Super-premium travel rewards", pros:["High-value point transfers to airline partners","Unlimited lounge access"], cons:["High annual fee unless waived by relationship"], url:"https://www.axisbank.com/retail/cards/credit-card" },
  { id:"in-axis-ace", name:"ACE", issuer:"Axis Bank", country:"India", network:"Visa", fee:499, forex:"3.5%", income:"₹15,000+/month (indicative)", type:"Cashback", rate:"2–5% cashback incl. via Google Pay", welcome:"Cashback boost on joining spend", cashback:true, travel:false, lounge:false, dining:true, fuel:true, shopping:true, rating:4.5, bestFor:"Digital-payment cashback", pros:["Fee waived on annual spend threshold","Strong bill-payment cashback"], cons:["Top cashback tier is capped"], url:"https://www.axisbank.com/retail/cards/credit-card" },
  { id:"in-axis-flipkart", name:"Flipkart Axis Bank Card", issuer:"Axis Bank", country:"India", network:"Mastercard", fee:500, forex:"3.5%", income:"₹15,000+/month (indicative)", type:"Cashback", rate:"5% Flipkart/Myntra, 4% preferred partners", welcome:"Cashback boost on joining spend", cashback:true, travel:false, lounge:true, dining:false, fuel:false, shopping:true, rating:4.4, bestFor:"Flipkart & online shopping", pros:["Fee waived on annual spend threshold","4 complimentary lounge visits/year"], cons:["Best rates limited to partner merchants"], url:"https://www.axisbank.com/retail/cards/credit-card" },
  { id:"in-indusind-legend", name:"Legend", issuer:"IndusInd Bank", country:"India", network:"Visa/Mastercard", fee:0, forex:"3%", income:"₹50,000+/month (indicative)", type:"Points", rate:"1.5–2 points per ₹100", welcome:"Bonus points on joining spend", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.0, bestFor:"IndusInd relationship clients", pros:["No annual fee on qualifying relationships","Lounge and golf privileges"], cons:["Point value lower than top-tier competitors"], url:"https://www.indusind.com/in/en/personal/cards/credit-card.html" },
  { id:"in-idfc-wealth", name:"FIRST Wealth", issuer:"IDFC FIRST Bank", country:"India", network:"Visa/Mastercard", fee:0, forex:"1.5%", income:"₹50,000+/month (indicative)", type:"Points", rate:"3–10x points on select spends", welcome:"Welcome benefits on joining", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.4, bestFor:"Lifetime-free premium card", pros:["Lifetime free, no annual fee","Low forex markup for a free card"], cons:["Lounge access has visit limits"], url:"https://www.idfcfirstbank.com/credit-card" },
  { id:"in-kotak-league", name:"League Platinum", issuer:"Kotak Mahindra Bank", country:"India", network:"Visa/Mastercard", fee:999, forex:"3.5%", income:"₹25,000+/month (indicative)", type:"Points", rate:"4 points per ₹150", welcome:"Bonus points on joining spend", cashback:false, travel:false, lounge:false, dining:true, fuel:true, shopping:true, rating:4.0, bestFor:"Everyday Kotak rewards", pros:["Fee waived on annual spend threshold","Solid dining/fuel benefits"], cons:["No lounge access"], url:"https://www.kotak.com/en/personal-banking/cards/credit-card.html" },
  { id:"in-rbl-worldsafari", name:"World Safari", issuer:"RBL Bank", country:"India", network:"Mastercard", fee:3000, forex:"2%", income:"₹40,000+/month (indicative)", type:"Points", rate:"2 points per ₹100, bonus on travel", welcome:"Travel voucher on joining spend", cashback:false, travel:true, lounge:true, dining:false, fuel:false, shopping:false, rating:4.1, bestFor:"Travel-focused rewards", pros:["Low forex markup for travel spend","Complimentary travel insurance"], cons:["Fewer everyday-category bonuses"], url:"https://www.rblbank.com/personal-banking/cards/credit-cards" },
  { id:"in-au-zenith", name:"Zenith", issuer:"AU Small Finance Bank", country:"India", network:"Visa", fee:4999, forex:"3.5%", income:"₹75,000+/month (indicative)", type:"Points", rate:"Accelerated points on travel & dining", welcome:"Bonus points on joining spend", cashback:false, travel:true, lounge:true, dining:true, fuel:false, shopping:false, rating:4.0, bestFor:"AU premium banking clients", pros:["Lounge access included","Concierge services"], cons:["Smaller partner ecosystem than the big private banks"], url:"https://www.aubank.in/personal-banking/cards/credit-card" },
];

const CCY = { UAE: "AED", USA: "$", India: "₹" };
const COUNTRIES = ["UAE", "USA", "India"];
const BANKS = (c) => [...new Set(CARDS.filter(x=>x.country===c).map(x=>x.issuer))].sort();

function fmtFee(card){
  if (card.fee === 0) return "No annual fee";
  return `${CCY[card.country]} ${card.fee.toLocaleString()}`;
}

/* ============================== APP ============================== */
export default function CardGulf(){
  const [country, setCountry] = useState("UAE");
  const [view, setView] = useState("home"); // home | explore | compareView | quiz
  const [countryMenuOpen, setCountryMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [filters, setFilters] = useState({ bank:"", maxFee:"", cashback:false, rewards:false, travel:false, lounge:false, dining:false, fuel:false, shopping:false, network:"" });
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [activeCard, setActiveCard] = useState(null);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizDone, setQuizDone] = useState(false);
  const [statsIn, setStatsIn] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(()=>{ if(toast){ const t=setTimeout(()=>setToast(""),1800); return ()=>clearTimeout(t);} },[toast]);
  useEffect(()=>{ document.body.style.overflow = activeCard ? "hidden" : "auto"; },[activeCard]);

  const totalCards = CARDS.length;
  const countryCount = useMemo(()=>CARDS.filter(c=>c.country===country).length,[country]);

  const filtered = useMemo(()=>{
    let list = CARDS.filter(c=>c.country===country);
    if (search.trim()){
      const q = search.trim().toLowerCase();
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.type.toLowerCase().includes(q) ||
        c.bestFor.toLowerCase().includes(q) ||
        (c.cashback && "cashback".includes(q)) ||
        (c.lounge && "lounge airport".includes(q)) ||
        (c.travel && "travel".includes(q))
      );
    }
    if (filters.bank) list = list.filter(c=>c.issuer===filters.bank);
    if (filters.maxFee !== "") list = list.filter(c=>c.fee <= Number(filters.maxFee));
    if (filters.cashback) list = list.filter(c=>c.cashback);
    if (filters.rewards) list = list.filter(c=>c.type==="Points"||c.type==="Miles");
    if (filters.travel) list = list.filter(c=>c.travel);
    if (filters.lounge) list = list.filter(c=>c.lounge);
    if (filters.dining) list = list.filter(c=>c.dining);
    if (filters.fuel) list = list.filter(c=>c.fuel);
    if (filters.shopping) list = list.filter(c=>c.shopping);
    if (filters.network) list = list.filter(c=>c.network.includes(filters.network));

    const sorted = [...list];
    if (sortBy==="rating") sorted.sort((a,b)=>b.rating-a.rating);
    else if (sortBy==="feeLow") sorted.sort((a,b)=>a.fee-b.fee);
    else if (sortBy==="cashbackBest") sorted.sort((a,b)=>(b.cashback?1:0)-(a.cashback?1:0) || b.rating-a.rating);
    else if (sortBy==="rewardsBest") sorted.sort((a,b)=>((b.type==="Points"||b.type==="Miles")?1:0)-((a.type==="Points"||a.type==="Miles")?1:0) || b.rating-a.rating);
    else if (sortBy==="travelBest") sorted.sort((a,b)=>(b.travel?1:0)-(a.travel?1:0) || (b.lounge?1:0)-(a.lounge?1:0));
    else if (sortBy==="newest") sorted.sort((a,b)=>a.id.localeCompare(b.id));
    else sorted.sort((a,b)=>b.rating-a.rating);
    return sorted;
  },[country, search, filters, sortBy]);

  function clearFilters(){
    setFilters({ bank:"", maxFee:"", cashback:false, rewards:false, travel:false, lounge:false, dining:false, fuel:false, shopping:false, network:"" });
    setSearch("");
    setSortBy("recommended");
    setToast("Filters cleared");
  }

  function toggleCompare(id){
    setCompareIds(prev => prev.includes(id) ? prev.filter(x=>x!==id) : (prev.length>=4 ? prev : [...prev, id]));
  }

  const compareCards = compareIds.map(id=>CARDS.find(c=>c.id===id)).filter(Boolean);

  const activeFilterCount = Object.values(filters).filter(v=>v!==""&&v!==false).length + (search?1:0);

  return (
    <div style={S.app}>
      <style>{FONT_IMPORT + GLOBAL_CSS}</style>

      {/* ---------- NAV ---------- */}
      <header style={S.nav}>
        <div style={S.navInner}>
          <button style={S.logoWrap} onClick={()=>{setView("home"); setMobileMenuOpen(false);}}>
            <span style={S.logoMark}>C</span>
            <span style={S.logoText}>Card<span style={{color:GOLD}}>Gulf</span></span>
          </button>

          <nav style={S.navLinks} className="cg-desktop-only">
            <button style={S.navLink(view==="explore")} onClick={()=>setView("explore")}>Discover</button>
            <button style={S.navLink(view==="quiz")} onClick={()=>{setView("quiz"); setQuizStep(0); setQuizDone(false);}}>Find My Card</button>
            <button style={S.navLink(view==="compareView")} onClick={()=>setView("compareView")}>Compare {compareIds.length>0 && <span style={S.navBadge}>{compareIds.length}</span>}</button>
          </nav>

          <div style={{display:"flex", alignItems:"center", gap:10}}>
            <div style={{position:"relative"}} className="cg-desktop-only">
              <button style={S.countryBtn} onClick={()=>setCountryMenuOpen(o=>!o)}>
                {FLAG[country]} {country} <ChevronDown size={14}/>
              </button>
              {countryMenuOpen && (
                <div style={S.countryMenu}>
                  {COUNTRIES.map(c=>(
                    <button key={c} style={S.countryMenuItem(c===country)} onClick={()=>{setCountry(c); setCountryMenuOpen(false); setToast(`Showing ${c} cards`);}}>
                      {FLAG[c]} {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button style={S.iconBtn} className="cg-mobile-only" onClick={()=>setMobileMenuOpen(o=>!o)}>
              <Menu size={20}/>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div style={S.mobileMenu}>
            <button style={S.mobileMenuItem} onClick={()=>{setView("explore"); setMobileMenuOpen(false);}}>Discover</button>
            <button style={S.mobileMenuItem} onClick={()=>{setView("quiz"); setQuizStep(0); setQuizDone(false); setMobileMenuOpen(false);}}>Find My Card</button>
            <button style={S.mobileMenuItem} onClick={()=>{setView("compareView"); setMobileMenuOpen(false);}}>Compare ({compareIds.length})</button>
            <div style={{height:1, background:"rgba(255,255,255,.08)", margin:"8px 0"}}/>
            {COUNTRIES.map(c=>(
              <button key={c} style={S.mobileMenuItem} onClick={()=>{setCountry(c); setMobileMenuOpen(false); setToast(`Showing ${c} cards`);}}>
                {FLAG[c]} {c} {c===country && <Check size={14} color={GOLD}/>}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ---------- HOME ---------- */}
      {view==="home" && (
        <>
          <section style={S.hero}>
            <div style={S.heroGlow}/>
            <div style={S.heroBadge}><ShieldCheck size={13}/> Premium credit-card discovery</div>
            <h1 style={S.heroTitle}>Find the card that<br/><span style={S.heroItalic}>moves with you.</span></h1>
            <p style={S.heroSub}>Explore verified credit cards across the UAE, USA and India. Search, filter, compare, and get a personalized match in minutes — never a guess.</p>
            <div style={S.heroCtas}>
              <button style={S.primaryBtn} onClick={()=>{setView("quiz"); setQuizStep(0); setQuizDone(false);}}>Find My Card <ArrowRight size={16}/></button>
              <button style={S.secondaryBtn} onClick={()=>setView("explore")}>Explore Cards</button>
            </div>
            <StatRow reveal={()=>setStatsIn(true)} statsIn={statsIn} totalCards={totalCards}/>
          </section>

          <section style={S.section}>
            <SectionHead eyebrow="Discovery" title="Browse by country" sub="Each market has its own real card ecosystem — switch anytime."/>
            <div style={S.countryCards}>
              {COUNTRIES.map(c=>(
                <button key={c} style={S.countryCard} onClick={()=>{setCountry(c); setView("explore"); setToast(`Showing ${c} cards`);}}>
                  <span style={{fontSize:28}}>{FLAG[c]}</span>
                  <span style={S.countryCardTitle}>{c}</span>
                  <span style={S.countryCardSub}>{CARDS.filter(x=>x.country===c).length} cards</span>
                  <ArrowRight size={16} style={{marginTop:10, color:GOLD}}/>
                </button>
              ))}
            </div>
          </section>

          <section style={S.section}>
            <SectionHead eyebrow="Featured" title={`Top-rated in ${country}`} sub="A quick look — open Discover for the full, filterable list."/>
            <CardGrid cards={CARDS.filter(c=>c.country===country).sort((a,b)=>b.rating-a.rating).slice(0,3)}
                      onOpen={setActiveCard} onCompareToggle={toggleCompare} compareIds={compareIds}/>
            <div style={{textAlign:"center", marginTop:28}}>
              <button style={S.secondaryBtn} onClick={()=>setView("explore")}>See all {countryCount} {country} cards <ArrowRight size={15}/></button>
            </div>
          </section>

          <FAQSection faqOpen={faqOpen} setFaqOpen={setFaqOpen}/>
        </>
      )}

      {/* ---------- EXPLORE ---------- */}
      {view==="explore" && (
        <section style={{...S.section, paddingTop:130}}>
          <SectionHead eyebrow="Discover" title={`${country} credit cards`} sub={`${countryCount} real cards from ${BANKS(country).length} issuers, updated regularly.`}/>

          <div style={S.toolbar}>
            <div style={S.searchBox}>
              <Search size={16} color="rgba(255,255,255,.45)"/>
              <input
                placeholder="Search by name, bank, or benefit…"
                value={search}
                onChange={e=>setSearch(e.target.value)}
                style={S.searchInput}
              />
              {search && <button onClick={()=>setSearch("")} style={S.clearIcon}><X size={14}/></button>}
            </div>
            <button style={S.filterToggle} onClick={()=>setFiltersOpen(o=>!o)}>
              <SlidersHorizontal size={15}/> Filters {activeFilterCount>0 && <span style={S.navBadge}>{activeFilterCount}</span>}
            </button>
            <select style={S.sortSelect} value={sortBy} onChange={e=>setSortBy(e.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="rating">Highest rated</option>
              <option value="feeLow">Lowest annual fee</option>
              <option value="cashbackBest">Highest cashback</option>
              <option value="rewardsBest">Best rewards</option>
              <option value="travelBest">Best travel benefits</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          {filtersOpen && (
            <div style={S.filterPanel}>
              <div style={S.filterRow}>
                <select style={S.filterSelect} value={filters.bank} onChange={e=>setFilters(f=>({...f,bank:e.target.value}))}>
                  <option value="">All banks</option>
                  {BANKS(country).map(b=><option key={b} value={b}>{b}</option>)}
                </select>
                <select style={S.filterSelect} value={filters.maxFee} onChange={e=>setFilters(f=>({...f,maxFee:e.target.value}))}>
                  <option value="">Any annual fee</option>
                  <option value="0">No annual fee</option>
                  <option value="500">Under {CCY[country]} 500</option>
                  <option value="2000">Under {CCY[country]} 2,000</option>
                  <option value="999999">Any fee</option>
                </select>
                <select style={S.filterSelect} value={filters.network} onChange={e=>setFilters(f=>({...f,network:e.target.value}))}>
                  <option value="">Any network</option>
                  <option value="Visa">Visa</option>
                  <option value="Mastercard">Mastercard</option>
                  <option value="Amex">Amex</option>
                  <option value="Diners">Diners Club</option>
                  <option value="Discover">Discover</option>
                </select>
              </div>
              <div style={S.filterChips}>
                {["cashback","rewards","travel","lounge","dining","fuel","shopping"].map(k=>(
                  <button key={k} style={S.chip(filters[k])} onClick={()=>setFilters(f=>({...f,[k]:!f[k]}))}>
                    {filters[k] && <Check size={12}/>} {LABEL[k]}
                  </button>
                ))}
              </div>
              <button style={S.clearFiltersBtn} onClick={clearFilters}>Clear Filters</button>
            </div>
          )}

          {filtered.length>0 ? (
            <CardGrid cards={filtered} onOpen={setActiveCard} onCompareToggle={toggleCompare} compareIds={compareIds}/>
          ) : (
            <div style={S.emptyState}>
              <Search size={28} color="rgba(255,255,255,.3)"/>
              <p style={{fontWeight:600, marginTop:12}}>No results found</p>
              <p style={{color:"rgba(255,255,255,.5)", fontSize:14, marginTop:4}}>Try a different search term or clear your filters.</p>
              <button style={{...S.secondaryBtn, marginTop:16}} onClick={clearFilters}>Clear Filters</button>
            </div>
          )}
        </section>
      )}

      {/* ---------- QUIZ ---------- */}
      {view==="quiz" && (
        <QuizView
          country={country} setCountry={setCountry}
          step={quizStep} setStep={setQuizStep}
          answers={quizAnswers} setAnswers={setQuizAnswers}
          done={quizDone} setDone={setQuizDone}
          onOpen={setActiveCard}
        />
      )}

      {/* ---------- COMPARE ---------- */}
      {view==="compareView" && (
        <CompareView
          cards={compareCards}
          onRemove={toggleCompare}
          onBrowse={()=>setView("explore")}
          onOpen={setActiveCard}
        />
      )}

      {/* ---------- CARD DETAIL MODAL ---------- */}
      {activeCard && (
        <CardModal
          card={activeCard}
          onClose={()=>setActiveCard(null)}
          onCompare={()=>{toggleCompare(activeCard.id); setToast(compareIds.includes(activeCard.id) ? "Removed from comparison" : "Added to comparison");}}
          inCompare={compareIds.includes(activeCard.id)}
        />
      )}

      {/* ---------- COMPARE TRAY ---------- */}
      {compareIds.length>0 && view!=="compareView" && (
        <div style={S.tray}>
          <div style={S.trayInner}>
            <span style={{fontSize:13, color:"rgba(255,255,255,.6)"}}>{compareIds.length} card{compareIds.length>1?"s":""} selected</span>
            <div style={{display:"flex", gap:8, flex:1, overflow:"auto"}}>
              {compareCards.map(c=>(
                <div key={c.id} style={S.trayChip}>
                  {c.name}
                  <button onClick={()=>toggleCompare(c.id)} style={S.trayChipX}><X size={11}/></button>
                </div>
              ))}
            </div>
            <button style={S.primaryBtnSmall} onClick={()=>setView("compareView")}>Compare</button>
          </div>
        </div>
      )}

      {toast && <div style={S.toast}>{toast}</div>}

      {/* ---------- FOOTER ---------- */}
      <footer style={S.footer}>
        <div style={S.footerGrid}>
          <div>
            <div style={S.logoWrap}><span style={S.logoMark}>C</span><span style={S.logoText}>Card<span style={{color:GOLD}}>Gulf</span></span></div>
            <p style={{color:"rgba(255,255,255,.5)", fontSize:13, marginTop:12, maxWidth:280}}>CardGulf is an independent comparison platform. We are not a bank or lender and do not issue credit cards.</p>
          </div>
          <FooterCol title="Product" items={[
            {label:"Discover", action:()=>setView("explore")},
            {label:"Find My Card", action:()=>{setView("quiz"); setQuizStep(0); setQuizDone(false);}},
            {label:"Compare", action:()=>setView("compareView")},
          ]}/>
          <FooterCol title="Countries" items={COUNTRIES.map(c=>({label:c, action:()=>{setCountry(c); setView("explore");}}))}/>
          <FooterCol title="Company" items={[
            {label:"About", action:()=>setToast("About CardGulf — a comparison platform, not a bank.")},
            {label:"FAQ", action:()=>setView("home")},
            {label:"Privacy Policy", action:()=>setToast("Privacy Policy — placeholder page")},
            {label:"Terms", action:()=>setToast("Terms of Use — placeholder page")},
            {label:"Contact", action:()=>setToast("Contact — [email protected]")},
          ]}/>
        </div>
        <div style={S.footerBottom}>
          <Info size={13} color="rgba(255,255,255,.4)"/>
          <span>Card availability, fees, rewards, eligibility and terms can change. Always verify current details with the issuing bank before applying.</span>
        </div>
      </footer>
    </div>
  );
}

/* ============================== SUBCOMPONENTS ============================== */

function StatRow({statsIn, reveal, totalCards}){
  const ref = React.useRef(null);
  useEffect(()=>{
    const el = ref.current; if(!el) return;
    const obs = new IntersectionObserver(([e])=>{ if(e.isIntersecting) reveal(); },{threshold:0.4});
    obs.observe(el); return ()=>obs.disconnect();
  },[]);
  const stats = [
    {n:totalCards, suffix:"+", label:"Cards catalogued"},
    {n:3, suffix:"", label:"Countries"},
    {n:100, suffix:"%", label:"Real products"},
  ];
  return (
    <div ref={ref} style={S.statRow}>
      {stats.map((s,i)=>(
        <div key={i} style={S.statItem}>
          <span style={S.statNum}>{statsIn ? <CountUp to={s.n}/> : 0}{s.suffix}</span>
          <span style={S.statLabel}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

function CountUp({to}){
  const [n, setN] = useState(0);
  useEffect(()=>{
    let raf, start;
    const dur = 900;
    const step = (ts)=>{
      if(!start) start = ts;
      const p = Math.min((ts-start)/dur, 1);
      setN(Math.round(to * (1 - Math.pow(1-p, 3))));
      if(p<1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return ()=>cancelAnimationFrame(raf);
  },[to]);
  return n;
}

function SectionHead({eyebrow, title, sub}){
  return (
    <div style={{marginBottom:32}}>
      <div style={S.eyebrow}>{eyebrow}</div>
      <h2 style={S.sectionTitle}>{title}</h2>
      {sub && <p style={S.sectionSub}>{sub}</p>}
    </div>
  );
}

function MiniCardVisual({card}){
  const grad = NETWORK_GRAD[card.network.split("/")[0]] || NETWORK_GRAD.default;
  return (
    <div style={{...S.cardVisual, background:grad}}>
      <div style={S.cardVisualTop}>
        <span style={{fontWeight:700, fontSize:13}}>{card.issuer}</span>
        <span style={S.cardVisualDot}/>
      </div>
      <div style={S.cardVisualName}>{card.name}</div>
      <div style={S.cardVisualBottom}>
        <span style={{letterSpacing:2, fontSize:13, opacity:.85}}>•••• •••• •••• {card.id.slice(-4).padStart(4,"7")}</span>
        <span style={{fontSize:11, fontWeight:700, opacity:.9}}>{card.network}</span>
      </div>
    </div>
  );
}

function CardGrid({cards, onOpen, onCompareToggle, compareIds}){
  return (
    <div style={S.grid}>
      {cards.map((c,i)=>(
        <div key={c.id} style={{...S.card, animationDelay:`${Math.min(i,10)*40}ms`}} className="cg-card">
          <div onClick={()=>onOpen(c)} style={{cursor:"pointer"}}>
            <MiniCardVisual card={c}/>
          </div>
          <div style={S.cardBody}>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
              <div onClick={()=>onOpen(c)} style={{cursor:"pointer"}}>
                <div style={S.cardName}>{c.name}</div>
                <div style={S.cardIssuer}>{c.issuer}</div>
              </div>
              <button
                title={compareIds.includes(c.id) ? "Remove from comparison" : "Add to comparison"}
                style={S.compareIconBtn(compareIds.includes(c.id))}
                onClick={(e)=>{e.stopPropagation(); onCompareToggle(c.id);}}
              >
                {compareIds.includes(c.id) ? <Check size={14}/> : <Plus size={14}/>}
              </button>
            </div>
            <div style={S.cardMetaRow}>
              <span style={S.ratingPill}><Star size={11} fill={GOLD} color={GOLD}/> {c.rating}</span>
              <span style={S.bestForPill}>{c.bestFor}</span>
            </div>
            <div style={S.cardFeeRow}>
              <span style={{color:"rgba(255,255,255,.55)", fontSize:12.5}}>Annual fee</span>
              <span style={{fontWeight:700, fontSize:13.5}}>{fmtFee(c)}</span>
            </div>
            <button style={S.detailsBtn} onClick={()=>onOpen(c)}>Details</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function CardModal({card, onClose, onCompare, inCompare}){
  useEffect(()=>{
    const onKey = e => { if(e.key==="Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return ()=>window.removeEventListener("keydown", onKey);
  },[]);
  return (
    <div style={S.modalOverlay} onClick={onClose}>
      <div style={S.modal} onClick={e=>e.stopPropagation()} className="cg-modal-in">
        <button style={S.modalClose} onClick={onClose}><X size={18}/></button>
        <div style={S.modalGrid}>
          <div>
            <MiniCardVisual card={card}/>
            <div style={{display:"flex", gap:8, marginTop:16, flexWrap:"wrap"}}>
              <a href={card.url} target="_blank" rel="noopener noreferrer" style={S.primaryBtn}>Apply Now <ExternalLink size={14}/></a>
              <a href={card.url} target="_blank" rel="noopener noreferrer" style={S.secondaryBtn}>Official Website</a>
              <button style={S.compareBtnModal(inCompare)} onClick={onCompare}>{inCompare ? <><Check size={14}/> In Compare</> : <><Plus size={14}/> Compare Card</>}</button>
            </div>
          </div>
          <div>
            <div style={S.eyebrow}>{FLAG[card.country]} {card.country} · {card.network}</div>
            <h3 style={S.modalTitle}>{card.name}</h3>
            <div style={S.cardIssuer}>{card.issuer}</div>
            <div style={{display:"flex", gap:10, alignItems:"center", margin:"10px 0 18px"}}>
              <span style={S.ratingPill}><Star size={12} fill={GOLD} color={GOLD}/> {card.rating} / 5</span>
              <span style={S.bestForPill}>{card.bestFor}</span>
            </div>

            <div style={S.factGrid}>
              <Fact label="Annual fee" value={fmtFee(card)}/>
              <Fact label="Foreign transaction fee" value={card.forex}/>
              <Fact label="Income requirement" value={card.income}/>
              <Fact label="Reward type" value={card.type}/>
              <Fact label="Reward rate" value={card.rate}/>
              <Fact label="Welcome offer" value={card.welcome}/>
            </div>

            <div style={S.benefitTags}>
              {card.cashback && <Tag>Cashback</Tag>}
              {card.travel && <Tag>Travel</Tag>}
              {card.lounge && <Tag>Lounge access</Tag>}
              {card.dining && <Tag>Dining</Tag>}
              {card.fuel && <Tag>Fuel</Tag>}
              {card.shopping && <Tag>Shopping</Tag>}
            </div>

            <div style={S.prosConsGrid}>
              <div>
                <div style={S.prosConsTitle}>Pros</div>
                {card.pros.map((p,i)=>(<div key={i} style={S.prosConsItem}><Check size={13} color="#5FD08A"/> {p}</div>))}
              </div>
              <div>
                <div style={S.prosConsTitle}>Cons</div>
                {card.cons.map((p,i)=>(<div key={i} style={S.prosConsItem}><X size={13} color="#E06B6B"/> {p}</div>))}
              </div>
            </div>

            <p style={S.disclaimer}>Rates and benefits shown are indicative and can change. Verify current terms on the issuer's official page before applying.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Fact({label, value}){
  return (
    <div style={S.factItem}>
      <div style={S.factLabel}>{label}</div>
      <div style={S.factValue}>{value}</div>
    </div>
  );
}
function Tag({children}){ return <span style={S.tag}>{children}</span>; }

function FooterCol({title, items}){
  return (
    <div>
      <div style={S.footerColTitle}>{title}</div>
      {items.map((it,i)=>(
        <button key={i} style={S.footerLink} onClick={it.action}>{it.label}</button>
      ))}
    </div>
  );
}

/* ---------- FAQ ---------- */
const FAQS = [
  {q:"Is CardGulf a bank?", a:"No. CardGulf is an independent comparison and information platform. We don't hold banking licenses and don't issue credit cards ourselves."},
  {q:"Does CardGulf issue credit cards?", a:"No. Every card listed is issued directly by the bank or financial institution named on its detail page. CardGulf only helps you compare them."},
  {q:"How do I apply?", a:"Open any card's details and use the Apply Now button — it takes you to that bank's official application page to complete your application directly with them."},
  {q:"Are the cards real?", a:"Yes. Every card in our database corresponds to an actual product currently offered by a real bank. We don't list placeholder or discontinued cards."},
  {q:"How does CardGulf make recommendations?", a:"Find My Card scores every card in our database against your answers (spending habits, income range, travel frequency, fee tolerance, and priorities) and ranks the closest matches."},
  {q:"Can I compare cards?", a:"Yes. Add up to four cards to the compare tray from any card or grid, then open Compare for a full side-by-side breakdown."},
  {q:"Are application links official?", a:"Yes. Apply Now and Official Website both point to the issuing bank's own site. We never route applications through a third-party form."},
  {q:"Which countries are supported?", a:"CardGulf currently covers the UAE, the USA, and India, with country-specific card catalogs and currency formatting."},
];

function FAQSection({faqOpen, setFaqOpen}){
  return (
    <section style={S.section}>
      <SectionHead eyebrow="Support" title="Frequently asked questions" sub="Everything you need to know about how CardGulf works."/>
      <div style={{maxWidth:760, margin:"0 auto"}}>
        {FAQS.map((f,i)=>(
          <div key={i} style={S.faqItem}>
            <button style={S.faqQ} onClick={()=>setFaqOpen(faqOpen===i?null:i)}>
              {f.q}
              <ChevronDown size={16} style={{transform:faqOpen===i?"rotate(180deg)":"none", transition:"transform .25s"}}/>
            </button>
            <div style={S.faqA(faqOpen===i)}>{f.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- QUIZ ---------- */
const QUESTIONS = [
  {key:"country", q:"Which country are you in?", options:COUNTRIES.map(c=>({label:`${FLAG[c]} ${c}`, value:c}))},
  {key:"income", q:"What's your approximate monthly income range?", options:[{label:"Entry level",value:"low"},{label:"Mid income",value:"mid"},{label:"High income",value:"high"},{label:"Very high income",value:"vhigh"}]},
  {key:"spend", q:"What do you spend most on?", options:[{label:"Groceries & everyday",value:"grocery"},{label:"Dining & entertainment",value:"dining"},{label:"Travel & flights",value:"travel"},{label:"Online shopping",value:"shopping"}]},
  {key:"travelFreq", q:"Do you travel frequently?", options:[{label:"Yes, often",value:"yes"},{label:"Occasionally",value:"some"},{label:"Rarely",value:"no"}]},
  {key:"pref", q:"Do you prefer cashback or rewards points/miles?", options:[{label:"Cashback",value:"cashback"},{label:"Points / Miles",value:"rewards"},{label:"No preference",value:"either"}]},
  {key:"lounge", q:"Do you care about airport lounge access?", options:[{label:"Very important",value:"yes"},{label:"Nice to have",value:"maybe"},{label:"Not important",value:"no"}]},
  {key:"noFee", q:"Are you looking for a no annual fee card?", options:[{label:"Yes, no fee only",value:"yes"},{label:"A fee is fine if the value is there",value:"no"}]},
  {key:"priority", q:"What matters most to you?", options:[{label:"Lowest cost",value:"cost"},{label:"Maximum rewards",value:"rewards"},{label:"Premium perks",value:"premium"}]},
];

function scoreCard(c, a){
  let s = 40;
  if (a.pref==="cashback" && c.cashback) s+=20;
  if (a.pref==="rewards" && (c.type==="Points"||c.type==="Miles")) s+=20;
  if (a.travelFreq==="yes" && c.travel) s+=12;
  if (a.travelFreq==="yes" && c.lounge) s+=8;
  if (a.lounge==="yes" && c.lounge) s+=15;
  if (a.lounge==="no" && !c.lounge) s+=4;
  if (a.noFee==="yes" && c.fee===0) s+=18;
  if (a.noFee==="no" && c.fee>0) s+=4;
  if (a.spend==="grocery" && c.cashback) s+=8;
  if (a.spend==="dining" && c.dining) s+=10;
  if (a.spend==="travel" && c.travel) s+=10;
  if (a.spend==="shopping" && c.shopping) s+=10;
  if (a.priority==="cost" && c.fee<=100) s+=12;
  if (a.priority==="premium" && c.fee>=300) s+=10;
  if (a.priority==="rewards" && c.rating>=4.4) s+=8;
  if (a.income==="low" && c.fee>500) s-=15;
  if ((a.income==="high"||a.income==="vhigh") && c.fee>500) s+=6;
  s += (c.rating-4)*10;
  return Math.max(30, Math.min(99, Math.round(s)));
}

function QuizView({country, setCountry, step, setStep, answers, setAnswers, done, setDone, onOpen}){
  const q = QUESTIONS[step];

  function choose(value){
    const next = {...answers, [q.key]: value};
    setAnswers(next);
    if (q.key==="country") setCountry(value);
    if (step < QUESTIONS.length-1) setStep(step+1);
    else setDone(true);
  }

  const results = useMemo(()=>{
    if (!done) return [];
    const pool = CARDS.filter(c=>c.country===(answers.country||country));
    return pool.map(c=>({card:c, score:scoreCard(c, answers)})).sort((a,b)=>b.score-a.score).slice(0,5);
  },[done, answers, country]);

  if (done){
    return (
      <section style={{...S.section, paddingTop:130}}>
        <SectionHead eyebrow="Find My Card" title="Your Best Matches" sub={`Ranked from our ${(answers.country||country)} card database based on your answers.`}/>
        <div style={S.grid}>
          {results.map(({card,score})=>(
            <div key={card.id} style={S.card} className="cg-card">
              <div style={{position:"relative"}} onClick={()=>onOpen(card)}>
                <MiniCardVisual card={card}/>
                <div style={S.matchBadge}>{score}% Match</div>
              </div>
              <div style={S.cardBody}>
                <div style={S.cardName}>{card.name}</div>
                <div style={S.cardIssuer}>{card.issuer}</div>
                <div style={S.cardMetaRow}>
                  <span style={S.ratingPill}><Star size={11} fill={GOLD} color={GOLD}/> {card.rating}</span>
                  <span style={S.bestForPill}>{card.bestFor}</span>
                </div>
                <button style={S.detailsBtn} onClick={()=>onOpen(card)}>Details</button>
              </div>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center", marginTop:28}}>
          <button style={S.secondaryBtn} onClick={()=>{setStep(0); setDone(false); setAnswers({});}}>Retake Questionnaire</button>
        </div>
      </section>
    );
  }

  return (
    <section style={{...S.section, paddingTop:130, maxWidth:640, margin:"0 auto"}}>
      <div style={S.quizProgressWrap}>
        <div style={S.quizProgressBar}><div style={{...S.quizProgressFill, width:`${((step+1)/QUESTIONS.length)*100}%`}}/></div>
        <span style={S.quizProgressLabel}>Question {step+1} of {QUESTIONS.length}</span>
      </div>
      <h2 style={S.quizQ}>{q.q}</h2>
      <div style={S.quizOptions}>
        {q.options.map(opt=>(
          <button key={opt.value} style={S.quizOption} onClick={()=>choose(opt.value)}>
            {opt.label} <ChevronRight size={16} color="rgba(255,255,255,.4)"/>
          </button>
        ))}
      </div>
      {step>0 && (
        <button style={S.quizBack} onClick={()=>setStep(step-1)}><ArrowLeft size={14}/> Back</button>
      )}
    </section>
  );
}

/* ---------- COMPARE VIEW ---------- */
const COMPARE_ROWS = [
  {label:"Annual fee", get:c=>fmtFee(c)},
  {label:"Reward type", get:c=>c.type},
  {label:"Reward rate", get:c=>c.rate},
  {label:"Cashback", get:c=>c.cashback?"Yes":"No"},
  {label:"Welcome offer", get:c=>c.welcome},
  {label:"Lounge access", get:c=>c.lounge?"Yes":"No"},
  {label:"Foreign transaction fee", get:c=>c.forex},
  {label:"Income requirement", get:c=>c.income},
  {label:"Best for", get:c=>c.bestFor},
];

function CompareView({cards, onRemove, onBrowse, onOpen}){
  if (cards.length===0){
    return (
      <section style={{...S.section, paddingTop:130, textAlign:"center"}}>
        <SectionHead eyebrow="Compare" title="No cards selected yet" sub="Add cards from Discover or Find My Card to compare them side by side."/>
        <button style={S.primaryBtn} onClick={onBrowse}>Browse Cards <ArrowRight size={16}/></button>
      </section>
    );
  }
  return (
    <section style={{...S.section, paddingTop:130}}>
      <SectionHead eyebrow="Compare" title="Side-by-side comparison" sub={`Comparing ${cards.length} card${cards.length>1?"s":""}.`}/>
      <div style={{overflowX:"auto"}}>
        <table style={S.compareTable}>
          <thead>
            <tr>
              <th style={S.compareTh}></th>
              {cards.map(c=>(
                <th key={c.id} style={S.compareThCard}>
                  <div style={{width:150, cursor:"pointer"}} onClick={()=>onOpen(c)}><MiniCardVisual card={c}/></div>
                  <div style={{fontWeight:700, fontSize:13.5, marginTop:8}}>{c.name}</div>
                  <div style={{fontSize:12, color:"rgba(255,255,255,.5)"}}>{c.issuer}</div>
                  <button style={S.compareRemove} onClick={()=>onRemove(c.id)}><X size={12}/> Remove</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE_ROWS.map((row,i)=>(
              <tr key={i} style={{background:i%2===0?"rgba(255,255,255,.02)":"transparent"}}>
                <td style={S.compareTdLabel}>{row.label}</td>
                {cards.map(c=>{
                  const vals = cards.map(row.get);
                  const v = row.get(c);
                  const allSame = vals.every(x=>x===vals[0]);
                  return <td key={c.id} style={S.compareTd(!allSame)}>{v}</td>;
                })}
              </tr>
            ))}
            <tr>
              <td style={S.compareTdLabel}>Pros</td>
              {cards.map(c=>(<td key={c.id} style={S.compareTdList}>{c.pros.map((p,i)=>(<div key={i} style={S.prosConsItem}><Check size={12} color="#5FD08A"/> {p}</div>))}</td>))}
            </tr>
            <tr>
              <td style={S.compareTdLabel}>Cons</td>
              {cards.map(c=>(<td key={c.id} style={S.compareTdList}>{c.cons.map((p,i)=>(<div key={i} style={S.prosConsItem}><X size={12} color="#E06B6B"/> {p}</div>))}</td>))}
            </tr>
            <tr>
              <td style={S.compareTdLabel}>Apply</td>
              {cards.map(c=>(<td key={c.id} style={S.compareTd(false)}><a href={c.url} target="_blank" rel="noopener noreferrer" style={S.primaryBtnSmall}>Apply Now</a></td>))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ============================== STYLE TOKENS ============================== */
const GOLD = "#E3B24E";
const BG = "#0A0B0F";
const SURFACE = "rgba(255,255,255,0.035)";
const BORDER = "rgba(255,255,255,0.09)";

const FLAG = { UAE:"🇦🇪", USA:"🇺🇸", India:"🇮🇳" };
const LABEL = { cashback:"Cashback", rewards:"Rewards", travel:"Travel", lounge:"Lounge access", dining:"Dining", fuel:"Fuel", shopping:"Shopping" };
const NETWORK_GRAD = {
  Visa: "linear-gradient(135deg,#151823 0%,#20263a 55%,#141722 100%)",
  Mastercard: "linear-gradient(135deg,#1a1310 0%,#2a1f16 55%,#15100c 100%)",
  Amex: "linear-gradient(135deg,#101820 0%,#1c2b33 55%,#0d1418 100%)",
  Diners: "linear-gradient(135deg,#1a1a1a 0%,#2b2b2b 55%,#111 100%)",
  Discover: "linear-gradient(135deg,#1c1408 0%,#2c2010 55%,#120d05 100%)",
  default: "linear-gradient(135deg,#151823 0%,#20263a 55%,#141722 100%)",
};

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,600&family=Inter:wght@400;500;600;700;800&display=swap');`;
const GLOBAL_CSS = `
  * { box-sizing:border-box; }
  body { margin:0; }
  ::selection{ background:${GOLD}55; }
  .cg-mobile-only{ display:none; }
  @media (max-width:860px){
    .cg-desktop-only{ display:none !important; }
    .cg-mobile-only{ display:inline-flex !important; }
  }
  @keyframes cgFadeUp { from{ opacity:0; transform:translateY(14px);} to{opacity:1; transform:translateY(0);} }
  @keyframes cgFadeIn { from{opacity:0;} to{opacity:1;} }
  @keyframes cgScaleIn { from{opacity:0; transform:scale(.96) translateY(10px);} to{opacity:1; transform:scale(1) translateY(0);} }
  .cg-card{ animation: cgFadeUp .5s ease both; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
  .cg-card:hover{ transform: translateY(-4px); border-color: rgba(227,178,78,.35) !important; box-shadow: 0 16px 40px rgba(0,0,0,.45), 0 0 0 1px rgba(227,178,78,.08); }
  .cg-modal-in{ animation: cgScaleIn .28s cubic-bezier(.2,.9,.25,1) both; }
  input::placeholder{ color: rgba(255,255,255,.35); }
  select { color-scheme: dark; }
`;

const S = {
  app:{ background:BG, color:"#EDEDF0", minHeight:"100vh", fontFamily:"Inter, system-ui, sans-serif", position:"relative", overflowX:"hidden" },

  nav:{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:"rgba(10,11,15,0.72)", backdropFilter:"blur(14px)", borderBottom:`1px solid ${BORDER}` },
  navInner:{ maxWidth:1200, margin:"0 auto", padding:"16px 24px", display:"flex", alignItems:"center", justifyContent:"space-between" },
  logoWrap:{ display:"flex", alignItems:"center", gap:9, background:"none", border:"none", cursor:"pointer", padding:0 },
  logoMark:{ width:30, height:30, borderRadius:9, background:`linear-gradient(135deg,${GOLD},#a97c1f)`, color:"#111", fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15 },
  logoText:{ fontWeight:800, fontSize:18, color:"#fff", letterSpacing:-0.3 },
  navLinks:{ display:"flex", gap:6 },
  navLink:(active)=>({ background: active?"rgba(227,178,78,.1)":"none", border:"none", color: active?GOLD:"rgba(255,255,255,.75)", fontSize:14.5, fontWeight:600, padding:"9px 14px", borderRadius:10, cursor:"pointer", display:"flex", alignItems:"center", gap:6, transition:"all .2s" }),
  navBadge:{ background:GOLD, color:"#111", fontSize:10.5, fontWeight:800, borderRadius:20, padding:"1px 6px" },
  countryBtn:{ display:"flex", alignItems:"center", gap:6, background:SURFACE, border:`1px solid ${BORDER}`, color:"#fff", fontSize:13.5, fontWeight:600, padding:"8px 12px", borderRadius:10, cursor:"pointer" },
  countryMenu:{ position:"absolute", top:"115%", right:0, background:"#14161d", border:`1px solid ${BORDER}`, borderRadius:12, padding:6, minWidth:150, boxShadow:"0 20px 40px rgba(0,0,0,.5)", animation:"cgFadeUp .18s ease both", zIndex:60 },
  countryMenuItem:(active)=>({ display:"flex", alignItems:"center", gap:8, width:"100%", textAlign:"left", background:active?"rgba(227,178,78,.12)":"none", border:"none", color:active?GOLD:"#EDEDF0", padding:"9px 10px", borderRadius:8, fontSize:13.5, fontWeight:600, cursor:"pointer" }),
  iconBtn:{ background:SURFACE, border:`1px solid ${BORDER}`, color:"#fff", width:36, height:36, borderRadius:10, display:"inline-flex", alignItems:"center", justifyContent:"center", cursor:"pointer" },
  mobileMenu:{ borderTop:`1px solid ${BORDER}`, padding:12, display:"flex", flexDirection:"column", gap:4, animation:"cgFadeUp .2s ease both" },
  mobileMenuItem:{ display:"flex", justifyContent:"space-between", alignItems:"center", background:"none", border:"none", color:"#EDEDF0", fontSize:15, fontWeight:600, padding:"12px 8px", cursor:"pointer", textAlign:"left" },

  hero:{ position:"relative", maxWidth:900, margin:"0 auto", padding:"170px 24px 60px", textAlign:"center" },
  heroGlow:{ position:"absolute", top:-100, left:"50%", transform:"translateX(-50%)", width:600, height:400, background:`radial-gradient(circle, ${GOLD}22, transparent 70%)`, pointerEvents:"none", zIndex:0 },
  heroBadge:{ display:"inline-flex", alignItems:"center", gap:6, background:SURFACE, border:`1px solid ${BORDER}`, color:GOLD, fontSize:12.5, fontWeight:600, padding:"7px 14px", borderRadius:20, marginBottom:26, position:"relative" },
  heroTitle:{ fontSize:"clamp(34px,6vw,58px)", fontWeight:800, lineHeight:1.08, letterSpacing:-1, margin:0, position:"relative" },
  heroItalic:{ fontFamily:"'Playfair Display', serif", fontStyle:"italic", fontWeight:600, color:GOLD },
  heroSub:{ color:"rgba(255,255,255,.6)", fontSize:16.5, lineHeight:1.6, maxWidth:560, margin:"22px auto 0", position:"relative" },
  heroCtas:{ display:"flex", gap:12, justifyContent:"center", marginTop:32, flexWrap:"wrap", position:"relative" },

  primaryBtn:{ display:"inline-flex", alignItems:"center", gap:8, background:`linear-gradient(135deg,${GOLD},#c9973b)`, color:"#111", fontWeight:700, fontSize:14.5, padding:"13px 22px", borderRadius:12, border:"none", cursor:"pointer", textDecoration:"none", transition:"transform .2s, box-shadow .2s", boxShadow:"0 8px 24px rgba(227,178,78,.18)" },
  primaryBtnSmall:{ display:"inline-flex", alignItems:"center", gap:6, background:`linear-gradient(135deg,${GOLD},#c9973b)`, color:"#111", fontWeight:700, fontSize:13, padding:"9px 16px", borderRadius:10, border:"none", cursor:"pointer", textDecoration:"none" },
  secondaryBtn:{ display:"inline-flex", alignItems:"center", gap:8, background:SURFACE, color:"#fff", fontWeight:600, fontSize:14.5, padding:"13px 22px", borderRadius:12, border:`1px solid ${BORDER}`, cursor:"pointer", textDecoration:"none" },

  statRow:{ display:"flex", justifyContent:"center", gap:56, marginTop:56, flexWrap:"wrap", position:"relative" },
  statItem:{ display:"flex", flexDirection:"column", alignItems:"center" },
  statNum:{ fontSize:34, fontWeight:800, color:"#fff" },
  statLabel:{ fontSize:12.5, color:"rgba(255,255,255,.5)", marginTop:4, textTransform:"uppercase", letterSpacing:0.6 },

  section:{ maxWidth:1200, margin:"0 auto", padding:"70px 24px" },
  eyebrow:{ color:GOLD, fontSize:12.5, fontWeight:700, letterSpacing:1.2, textTransform:"uppercase", marginBottom:10 },
  sectionTitle:{ fontSize:30, fontWeight:800, margin:0, letterSpacing:-0.5 },
  sectionSub:{ color:"rgba(255,255,255,.55)", fontSize:15, marginTop:10, maxWidth:520 },

  countryCards:{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16 },
  countryCard:{ background:SURFACE, border:`1px solid ${BORDER}`, borderRadius:16, padding:"26px 22px", display:"flex", flexDirection:"column", alignItems:"flex-start", cursor:"pointer", transition:"all .25s" },
  countryCardTitle:{ fontWeight:700, fontSize:17, marginTop:10 },
  countryCardSub:{ color:"rgba(255,255,255,.5)", fontSize:13, marginTop:2 },

  toolbar:{ display:"flex", gap:10, flexWrap:"wrap", marginBottom:20 },
  searchBox:{ flex:"1 1 260px", display:"flex", alignItems:"center", gap:8, background:SURFACE, border:`1px solid ${BORDER}`, borderRadius:12, padding:"11px 14px" },
  searchInput:{ flex:1, background:"none", border:"none", outline:"none", color:"#fff", fontSize:14 },
  clearIcon:{ background:"none", border:"none", color:"rgba(255,255,255,.5)", cursor:"pointer", display:"flex" },
  filterToggle:{ display:"flex", alignItems:"center", gap:7, background:SURFACE, border:`1px solid ${BORDER}`, color:"#fff", fontWeight:600, fontSize:13.5, padding:"11px 16px", borderRadius:12, cursor:"pointer" },
  sortSelect:{ background:SURFACE, border:`1px solid ${BORDER}`, color:"#fff", fontSize:13.5, fontWeight:600, padding:"11px 14px", borderRadius:12, cursor:"pointer" },

  filterPanel:{ background:SURFACE, border:`1px solid ${BORDER}`, borderRadius:16, padding:20, marginBottom:28, animation:"cgFadeUp .25s ease both" },
  filterRow:{ display:"flex", gap:10, flexWrap:"wrap", marginBottom:14 },
  filterSelect:{ background:"#14161d", border:`1px solid ${BORDER}`, color:"#fff", fontSize:13, padding:"9px 12px", borderRadius:10, cursor:"pointer" },
  filterChips:{ display:"flex", gap:8, flexWrap:"wrap" },
  chip:(active)=>({ display:"flex", alignItems:"center", gap:5, background:active?`${GOLD}22`:"#14161d", border:`1px solid ${active?GOLD:BORDER}`, color:active?GOLD:"rgba(255,255,255,.75)", fontSize:12.5, fontWeight:600, padding:"7px 13px", borderRadius:20, cursor:"pointer" }),
  clearFiltersBtn:{ marginTop:16, background:"none", border:"none", color:"rgba(255,255,255,.5)", fontSize:13, fontWeight:600, textDecoration:"underline", cursor:"pointer", padding:0 },

  grid:{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:20 },
  card:{ background:SURFACE, border:`1px solid ${BORDER}`, borderRadius:18, overflow:"hidden" },
  cardVisual:{ height:130, padding:16, display:"flex", flexDirection:"column", justifyContent:"space-between", color:"#fff", position:"relative" },
  cardVisualTop:{ display:"flex", justifyContent:"space-between", alignItems:"center" },
  cardVisualDot:{ width:22, height:22, borderRadius:"50%", background:`linear-gradient(135deg,${GOLD},#8a651b)` },
  cardVisualName:{ fontSize:16, fontWeight:700, letterSpacing:-0.2 },
  cardVisualBottom:{ display:"flex", justifyContent:"space-between", alignItems:"center" },
  cardBody:{ padding:16 },
  cardName:{ fontWeight:700, fontSize:15 },
  cardIssuer:{ color:"rgba(255,255,255,.5)", fontSize:12.5, marginTop:1 },
  compareIconBtn:(active)=>({ width:28, height:28, borderRadius:9, background:active?GOLD:SURFACE, border:`1px solid ${active?GOLD:BORDER}`, color:active?"#111":"#fff", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0 }),
  cardMetaRow:{ display:"flex", gap:8, marginTop:12, flexWrap:"wrap" },
  ratingPill:{ display:"flex", alignItems:"center", gap:4, background:"rgba(227,178,78,.12)", color:GOLD, fontSize:11.5, fontWeight:700, padding:"4px 9px", borderRadius:20 },
  bestForPill:{ background:"rgba(255,255,255,.06)", color:"rgba(255,255,255,.7)", fontSize:11.5, fontWeight:600, padding:"4px 9px", borderRadius:20 },
  cardFeeRow:{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:14, paddingTop:14, borderTop:`1px solid ${BORDER}` },
  detailsBtn:{ width:"100%", marginTop:12, background:"rgba(255,255,255,.06)", border:`1px solid ${BORDER}`, color:"#fff", fontWeight:600, fontSize:13, padding:"10px", borderRadius:10, cursor:"pointer" },

  emptyState:{ textAlign:"center", padding:"70px 20px", background:SURFACE, borderRadius:18, border:`1px solid ${BORDER}` },

  modalOverlay:{ position:"fixed", inset:0, background:"rgba(4,4,6,.75)", backdropFilter:"blur(4px)", zIndex:100, display:"flex", alignItems:"center", justifyContent:"center", padding:16, animation:"cgFadeIn .2s ease both" },
  modal:{ background:"#101218", border:`1px solid ${BORDER}`, borderRadius:22, maxWidth:820, width:"100%", maxHeight:"88vh", overflow:"auto", padding:28, position:"relative" },
  modalClose:{ position:"absolute", top:18, right:18, background:SURFACE, border:`1px solid ${BORDER}`, color:"#fff", width:32, height:32, borderRadius:10, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" },
  modalGrid:{ display:"grid", gridTemplateColumns:"260px 1fr", gap:28 },
  modalTitle:{ fontSize:24, fontWeight:800, margin:"2px 0 2px", letterSpacing:-0.5 },
  factGrid:{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 },
  factItem:{ background:SURFACE, border:`1px solid ${BORDER}`, borderRadius:12, padding:"10px 12px" },
  factLabel:{ fontSize:11, color:"rgba(255,255,255,.45)", marginBottom:3 },
  factValue:{ fontSize:13, fontWeight:600 },
  benefitTags:{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:18 },
  tag:{ background:"rgba(227,178,78,.12)", color:GOLD, fontSize:11.5, fontWeight:700, padding:"5px 11px", borderRadius:20 },
  prosConsGrid:{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:16 },
  prosConsTitle:{ fontWeight:700, fontSize:12.5, textTransform:"uppercase", letterSpacing:0.6, color:"rgba(255,255,255,.5)", marginBottom:8 },
  prosConsItem:{ display:"flex", gap:7, alignItems:"flex-start", fontSize:13, marginBottom:6, lineHeight:1.4 },
  disclaimer:{ fontSize:11.5, color:"rgba(255,255,255,.4)", borderTop:`1px solid ${BORDER}`, paddingTop:12, lineHeight:1.5 },
  compareBtnModal:(active)=>({ display:"inline-flex", alignItems:"center", gap:6, background:active?`${GOLD}22`:SURFACE, border:`1px solid ${active?GOLD:BORDER}`, color:active?GOLD:"#fff", fontWeight:600, fontSize:14, padding:"13px 18px", borderRadius:12, cursor:"pointer" }),

  tray:{ position:"fixed", left:0, right:0, bottom:0, zIndex:40, background:"rgba(14,15,20,.92)", backdropFilter:"blur(14px)", borderTop:`1px solid ${BORDER}`, animation:"cgFadeUp .25s ease both" },
  trayInner:{ maxWidth:1200, margin:"0 auto", padding:"12px 24px", display:"flex", alignItems:"center", gap:16 },
  trayChip:{ display:"flex", alignItems:"center", gap:6, background:SURFACE, border:`1px solid ${BORDER}`, borderRadius:20, padding:"6px 6px 6px 12px", fontSize:12.5, whiteSpace:"nowrap" },
  trayChipX:{ background:"rgba(255,255,255,.08)", border:"none", color:"#fff", width:18, height:18, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" },

  toast:{ position:"fixed", bottom:90, left:"50%", transform:"translateX(-50%)", background:"#1a1c24", border:`1px solid ${BORDER}`, color:"#fff", fontSize:13.5, fontWeight:600, padding:"11px 18px", borderRadius:12, zIndex:200, animation:"cgFadeUp .25s ease both", boxShadow:"0 12px 30px rgba(0,0,0,.4)" },

  faqItem:{ borderBottom:`1px solid ${BORDER}` },
  faqQ:{ width:"100%", display:"flex", justifyContent:"space-between", alignItems:"center", background:"none", border:"none", color:"#fff", fontSize:15.5, fontWeight:600, padding:"18px 4px", cursor:"pointer", textAlign:"left" },
  faqA:(open)=>({ maxHeight:open?300:0, overflow:"hidden", transition:"max-height .3s ease", color:"rgba(255,255,255,.6)", fontSize:14, lineHeight:1.6, padding: open? "0 4px 18px":"0 4px" }),

  quizProgressWrap:{ marginBottom:28 },
  quizProgressBar:{ height:5, background:SURFACE, borderRadius:20, overflow:"hidden" },
  quizProgressFill:{ height:"100%", background:`linear-gradient(90deg,${GOLD},#c9973b)`, transition:"width .35s ease" },
  quizProgressLabel:{ fontSize:12, color:"rgba(255,255,255,.45)", marginTop:8, display:"block" },
  quizQ:{ fontSize:24, fontWeight:800, marginBottom:22, letterSpacing:-0.4 },
  quizOptions:{ display:"flex", flexDirection:"column", gap:10 },
  quizOption:{ display:"flex", justifyContent:"space-between", alignItems:"center", background:SURFACE, border:`1px solid ${BORDER}`, color:"#fff", fontSize:15, fontWeight:600, padding:"16px 18px", borderRadius:14, cursor:"pointer", textAlign:"left" },
  quizBack:{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", color:"rgba(255,255,255,.5)", fontSize:13.5, fontWeight:600, marginTop:20, cursor:"pointer" },
  matchBadge:{ position:"absolute", top:10, right:10, background:GOLD, color:"#111", fontWeight:800, fontSize:11.5, padding:"4px 10px", borderRadius:20 },

  compareTable:{ borderCollapse:"collapse", width:"100%", minWidth:600 },
  compareTh:{ minWidth:140 },
  compareThCard:{ padding:"0 14px 16px", textAlign:"left", borderBottom:`1px solid ${BORDER}`, verticalAlign:"bottom" },
  compareRemove:{ display:"flex", alignItems:"center", gap:4, background:"none", border:"none", color:"rgba(255,255,255,.4)", fontSize:11.5, marginTop:6, cursor:"pointer", padding:0 },
  compareTdLabel:{ padding:"12px 14px", fontSize:13, fontWeight:600, color:"rgba(255,255,255,.55)", whiteSpace:"nowrap" },
  compareTd:(highlight)=>({ padding:"12px 14px", fontSize:13.5, fontWeight:highlight?700:500, color:highlight?GOLD:"#EDEDF0" }),
  compareTdList:{ padding:"12px 14px", verticalAlign:"top", minWidth:200 },

  footer:{ borderTop:`1px solid ${BORDER}`, padding:"56px 24px 28px" },
  footerGrid:{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"1.4fr 1fr 1fr 1fr", gap:32 },
  footerColTitle:{ fontSize:12.5, fontWeight:700, color:"rgba(255,255,255,.4)", textTransform:"uppercase", letterSpacing:0.8, marginBottom:14 },
  footerLink:{ display:"block", background:"none", border:"none", color:"rgba(255,255,255,.7)", fontSize:14, padding:"6px 0", cursor:"pointer", textAlign:"left" },
  footerBottom:{ maxWidth:1200, margin:"40px auto 0", display:"flex", gap:8, alignItems:"flex-start", color:"rgba(255,255,255,.4)", fontSize:12, borderTop:`1px solid ${BORDER}`, paddingTop:20 },
};
