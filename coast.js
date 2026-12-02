(function(){
function createCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function toLab(hex){
 const rgb=hex.slice(1).match(/../g).map(v=>{const x=parseInt(v,16)/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});
 const [r,g,b]=rgb,l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 return [.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]
}
function labHex([L,a,b]){
 const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
 return '#'+[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(v=>Math.max(0,Math.min(255,Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055))))).map(v=>v.toString(16).padStart(2,'0')).join('')
}
function mix(a,b,t){const A=toLab(a),B=toLab(b);return labHex(A.map((v,i)=>v+(B[i]-v)*t))}
const W=1100,H=800;
// Water stops run from shadow to reflected light. Other columns specify
// foliage, illuminated veins and the two ends of a petal.
const paletteRows = [
 ['Neon Current','Cyberpunk','140D39 492996 3DCEF1','166876','75EAD9','D52485 FFB4DE'],
 ['Primary Pond','Primary triad','122A6C 2857B2 95BBEF','D6A72D','FFDE7E','D93023 FF8767'],
 ['Signal Orange','Industrial','26373F 718181 E0DCD0','46575D','A9BAB3','F04C0A FFB54F'],
 ['Candlelit Gold','Chiaroscuro','211420 682938 BA7056','614044','BC8B70','CC873A FFF0AF'],
 ['Blood Orange','Warm analogous','52113A BC3843 F9A35C','773D56','E59D99','FFC63F FFF3A8'],
 ['Ultraviolet','Violet and chartreuse','221051 633DAC C5A0FB','72793B','CBDB84','CAEB32 F9FFB0'],
 ['Glacier','Arctic blue','102E54 3084AF B2ECED','336B8B','B0DBE2','E5F2F4 FFFFF0'],
 ['Peacock Silk','Jewel tones','052D36 126D74 70C8AE','264E80','83AACE','E67839 FFCD77'],
 ['Rose Quartz','Dusty pastels','724363 C68FA8 F4E0CE','8C9A9E','D2E1DA','99455A FFB7A8'],
 ['Sulfur Ink','Acid duotone','191E20 525633 D5D950','333B34','CBD473','E6ED40 FFFFBB'],
 ['Blue Porcelain','Porcelain print','7294B4 C4D6D8 F7F0DA','345898','89AFD9','104099 7099D4'],
 ['Papaya Club','Tropical complement','9A392F E8844E F9D58E','217A72','8BD1AD','A1245D F682B2'],
 ['Crimson Lacquer','Red and carbon','300E1B 901F37 F55845','2B2931','B2817D','E4A54B FFE7A0'],
 ['Salt and Sage','Mineral greens','394E47 879A73 E9DDB6','486E61','BBD09A','B65943 F4BA8F'],
 ['Disco Peach','Violet and apricot','3D2068 9651A2 FAC49B','70457F','D49BC3','FDA858 FFF1A9'],
 ['Agave Sky','Desert afternoon','3A5577 87A9B3 F1D0A7','4F786B','B1BD8C','C74F33 FFAB76'],
 ['Arcade Apple','Green and magenta','073F38 24936E B9E467','46545E','A9E1B0','D12485 FFA3CF'],
 ['Indigo Saffron','Complementary inks','171C46 40447C 939CCA','C48D25','F7D76D','F09524 FFE39B'],
 ['Copper Patina','Verdigris and copper','184F53 529A8B BFD5AB','90674A','DEB482','AD4931 F7AA73'],
 ['Cherry Ice','Confectionery pastels','965979 F3ADBB FBE9D2','5DA8AA','B4E9DB','BD284B FF6A7D'],
 ['Deep Orbit','Midnight spectrum','0A1236 273C73 8075C4','315985','82B9CA','F89279 FFEFC2'],
 ['Sunflower Print','Yellow and cobalt','9A682F E4AF35 FEE9A0','486375','B6CAAC','23419D 739BFF'],
 ['Plum Tea','Plum and celadon','3C1936 825473 D6A6AE','708C76','C1CDA2','B0CF8A F0F1BA'],
 ['Graphite Pearl','Achromatic silver','15191E 5A626A CFD0C8','383F47','ABB0B5','EBE5D6 FFFCF4']
];
function expand(row){
 const [name,style,water,leaf,vein,flower]=row,hex=s=>'#'+s,ink=hex(water.split(' ')[0]);
 const fill=hex(leaf),petal=flower.split(' ').map(hex);
 return {name,style,water:water.split(' ').map(hex),leaves:[mix(fill,ink,.24),fill,mix(fill,hex(vein),.24)],vein:hex(vein),stem:mix(fill,hex(vein),.65),petal,line:mix(petal[0],ink,.5)}
}
const palettes=paletteRows.map(expand);
const shellPlates=[{"w":128,"h":109,"runs":"tgABFAEXARkCDQEdAQ0CCQEUcwABCAIOCg8BDgEZAQRtAAETAR0RDwEKAQVqAAELAQ4UDwEdZwABEQEOFw8BHgEECQACEQESARFXAAEUAQ4CDwEfFw8BDAQAAREBCAEMAQ4BHgUOARQBEVIAARIBDh0PAw4JDwEfAQ8BDgENAQVPAAEBCw8BHw4PAR8DDwEfAS8BHw8PAQ4BEk0AAQ0eDwMvAR8QDwEJSwABBxYPAR8JDwQvDw8BHwEJQAABAQEIBQ4BDwIOHg8BHwYvEQ8BCz0AARMBHhwPAR8LDwYvBQ8BHwwPAQ4BBzoAAREBCx4PAR8KDwEfBi8PDwMvAR8BDjkAARIBDisPBi8PDwEfAi8BHwEvAQw3AAEULQ8FLwEfDw8BLwEfAy8BDwESNgABDgMPAR8pDwMvAR8BLwEfDg8BHwEPBC8BDwEOAQMBAjMAARwFDwEfGQ8BHw4PBS8PDwcvBA8BDgENAQMuAAEUIA8BHw4PBS8BHw0PAR8GLwgPAQ4BFCwAAQ4gDwEfAg8BHwsPBC8BHw4PAh8DLwMfCA8BHwEMKgABISsPAR8EDwUvDg8GLwcPAR8EDwENAQEoAAEDMA8BHwMvAR8ODwEfBC8IDwEfBQ8BDigAAQoWDwEfGQ8ELw4PAR8FLwkPAR8FDwENJgABAQENIA8BHw8PBC8PDwMvBg8BHwQPAR8CDwEfAw8BFyIAAQEBCAENBg8BHxsPAR8JDwEfBQ8ELw4PAR8ELxIPHwABAQELAQ4lDwEfDA8BHwIPAy8PDwQvAR8SDwEEHQABFgEOAg8BHzQPAy8PDwQvEw8BDRsAARICDjgPAy8ODwEvAR8BLwIfFA8bAAENGg8BHwoPAh8TDwMvDQ8CHwMvDg8BHwIPAR8DDwESGAABIQEMAg8BHwoPAR8HDwEfAQ8BHyMPAy8NDwIfAi8BHwgPAR8IDwEvAw8BFBgAAQoBDhUPAR8BDwEfGA8BHwkPAR8CLw4PAy8BHxEPAR8BLwEPAS8BDwELGAABDiQPAR8WDwEfAS8BHw0PAh8CLwEfEA8DLwEfAi8BDRcAAQs8DwIvAR8ODwMvAR8GDwEfCQ8GLwEPAQcWAAEOPA8CLwEfDA8BHwQvEA8HLwEPAg4BAhMAAQQSDwEfKg8CLwEfDQ8DLwEfBA8BHwQPAR8DDwEfAg8HLwEPAR8CDwEJEgABCT0PAR8BLw4PAR8CLxAPBy8BHwUPAQ0RAAENPQ8BLw4PAS8BDwIvDw8ILwcPAQwQACkPAR8UDwEfDw8BLwEfDw8ILwkPAQwOAAEBAQ4tDwEfDw8CHwoPAR8BDwEfAy8GDwEfCA8HLwsPARMNAAEBPg8CLw0PAS8ODwEfAQ8BHwYvCg8BHwEPAQwOAAEOPA8CHw0PAR8CLwkPAR8FDwUvAR8ODwERDQABDh8PAR8cDwEfAS8BHwsPAR8CLwEfDg8BLwEfBC8BHwEPAR8MDwEMDQABCx8PAR8cDwEfAS8MDwEfAi8BHw4PBi8PDwEODQABBRcPAR8HDwEfHA8BLwwPBC8LDwEfAQ8CHwEPAR8CLwEfEA8BDg0AAQUMDwEfCQ8CHxIPAR8RDwEvCw8BHwMvDg8GLw4PAR8DDwESDAABDAIPAR8IDwEfFA8BHxsPAS8BHwoPAR8CLwEfDQ8GLxMPAQUKAAEDAR4GDwEfNg8BLwwPAi8BHwcPAx8DDwMvAR8CLxMPAQMJAAEEAQ4QDwEfCw8BHyEPAR8MDwIvDQ8ELwEfAS8UDwEECAABAUwPAy8NDwIvAQ8DLxAPAS8DDwESBwABAQENCA8BHzcPAR8KDwEfAi8NDwYvEQ8CLwEfAQ8IAAEKAQ8BHz4PAR8MDwEvAR8MDwEfBC8BHxEPAy8BDwEOBwABEQEOJg8BHyUPAi8BHwwPAR8ELxEPBS8BCAcAAQ0BH0APAR8LDwIvDA8BHwUvEA8GLwEUBwABDkwPAR8CLwwPBC8BHxAPBi8BHwENBgABAyEPAR8UDwEfAQ8BHxQPAi8NDwIvAR8BLw8PAS8BDwYvAh8BBwUAAQVMDwMvDA8ELwEfDw8HLwMPAQ4BBgQAAQkxDwEfGg8DLwwPBC8NDwIfBy8CHwMPAQ4EAAEKCQ8BH0IPAi8MDwQvDg8HLwcPAQ4BFAMAAQwLDwEfPw8BHwIvDA8DLw4PBy8KDwMAAQ5MDwEvAR8JDwEfAQ8ELwwPAR8FLwEfDA8BBAIAAQgBDwEfAw8BHxsPAR8CDwEfBw8BHx4PAi8BHwEPAR8IDwEfAy8BHwsPAR8BDwUvDQ8BCgIAAQgCDwEfJg8CHyAPAS8BHwwPAi8KDwEfAg8FLwEfDg8BDgIAAQVKDwEfAS8BHwoPBC8LDwEfBS8BHw8PAQ4DAAEOHQ8BHysPAi8LDwEfAi8BHwsPAR8DLwIfBw8BHwgPAQwDAAEJBg8BHxwPAh8EDwEfDg8BHxAPAh8KDwIvAR8BLwoPBi8BHwYPAR8KDwEKAwABEQEOSA8BLwsPAy8KDwEfBC8BHxIPAQ4BEQQAAQYBDkcPAR8KDwMvAR8JDwEfAy8BHwEvEw8BDAYAAQcBDjIPAR8BDwEfEA8BLwsPAi8BHwoPBC8BHwEPAR8SDwEEBwABCxQPAR8vDwIfCg8CLwoPAR8ELwEfFA8BCwkAAQVDDwEfCg8BHwIvAR8EDwEfAw8BHwQvAR8UDwEcCwABAhUPAx8nDwEfDQ8DLwkPBC8BHxQPAQ4NAAENLw8BHwIPAR8ZDwIvCQ8ELxYPAQENAAEOKQ8BHyEPAR8BLwMPAR8EDwIfAS8CHxcPDgABDQ8PAR87DwEvAR8IDwQvFg8BHwEeDgABDT0PAR8LDwEfAi8IDwQvFQ8BHwMPAQINAAELBA8BHwoPAR8LDwEfDQ8BHwcPAR8BDwEfEw8BHwIPAS8BHwMPAR8DDwIvAR8BDwEfGA8BDgESDQABCkgPAR8BLwEfBw8DLxsPAQ4OAAESAQ4LDwEfAw8BHxoPAR8cDwEfAS8IDwIvHA8BDQ8AAQ4DDwEfBw8BHw0PAh8sDwEvCA8CLwoPAR8SDwEEDwABFC0PAR8YDwIfBw8BHx4PAQ0RAAEKAQ5DDwEfAS8GDwEfAi8BHxIPAR8JDwEOARESAAENLQ8BHxUPAh8GDwIvHQ8BDgEHFAABDC4PAR8aDwMfFQ8BHwQPAh8BHgEWFgABEwEOAg8CHxoPAR8gDwEvBg8CHxwPAR8BHhoAARUBDiYPAR8WDwEfBQ8BHwEvGg8CHwEOAQodAAEUAQ0kDwEfFA8BHwYPAR8BLwYPAR8ODwMfAQ8BHwIPARciAAERARkpDwEfEw8BHxUPAR8CDwEOAQ0BFygAAQUBDAEOAg8BHxIPAR8FDwEfCw8BHwgPAR8HDwIfDQ8BHwcPAR4BCwEDLgABCzAPAR8EDwIfFQ8BDQEGMwABHA0PAR8kDwEfCw8BHwkPAQ4BEjcAAQsBDhAPAR8xDwENAQU7AAECAQ4lDwEfGA8BDgELAQQ/AAEMKA8BHxEPAR8BDwENAQVCAAEOIQ8BHxgPAQtEAAEIGg8BHx0PAQ4BC0UAAQEPDwEfKA8BDQEDRQABBBQPAR8jDwENRgABCTgPAQhGAAEODw8BHw8PAR8YDwELRgABDhsPAR8cDwEORQABETQPAR8EDwEORQABFxoPAR8CDwEfGw8BDkUAARUaDwIfAg8BHwYPAR8BDwEOEQ8BDkYAAQ4CDwEfDQ8BDgoPAR8BDwEfCA8BDggPAR8IDwEKRgABEgEOBA8BHwEOAR4BDgIMAQsBDQEOAQ8CDgEMAQ4BDwEfCg8BHwMPAQ4BDQERAwQBCAEHAQoBDAMOAQ8BHwUPAQ4BEUcAAREBHAEMARoBEgERCwABEQETAQwBDgUPAR8DDwIfAg8BDgEHCgABEwEWAR0BHgUPARZcAAESAQ0JDwIOAQoQAAESARkBCwEGYQABBAQNAR4BDQEHAQG9AA=="},{"w":128,"h":66,"runs":"tQABAQESARkCDAMOAQ0BCgEIAQUBEXAAAQUBDQEODg8BDgEJawABDRUPAQ4BF2YAAQkZDwEOAQxiAAERCQ8DHwIvAR8BDwEvAh8LDwEMXwABEwEOBg8CHwIvAR8BLwEfCC8BHwoPAQxcAAEEBw8CLwEfBS8BHwEvAR8BDwEfDw8BDgEFWgABDgYPAh8BLwEfAS8BHwEvAQ8BHxYPAQ1YAAEOFA8CHwEPAi8BDwEvAR8LDwEOAQRVAAEIEg8BLwEfDC8BDwEvCA8BC1MAARETDwQvAR8MLwEfAS8FDwIOTgABBAEOFA8BHwsvAR8JLwEfBg8BAkoAAQgBDgEPAy8BDwEfEQ8BHxYvBg8BBUcAAQQFDwEfBC8RDwEvAR8NLwEfCC8FDwEFRQABCAYPBi8UDwEfAQ8ELwIfAy8BDwEvAw8BLwEfAy8BHwQPAQlDAAEMCA8GLxQPAR8CLwEPCi8FDwIvBQ8BCkEAAQMKDwEfBC8BHxIPDC8BHwMvAR8BLwEfCQ8BBzwAAgECAAEMCw8FLxMPAR8BDwQvAR8LLwEPAR8IDwEIOAABBQENAQ4CDwIOCA8BHwQPBS8WDwIvAR8OLwgPAQk2AAENBA8BHwEvAh8MDwEfBC8MDwEfDQ8BHwMvAR8KLwcPAQg0AAEOBQ8ELwEfAg8BHwkPAR8DLxwPAR8NLwcPAQsyAAEOBw8ELwEfCw8BHwMvHA8ILwEfBi8HDwEOLAABCAEMAQ4BHAEKAQ4HDwEfBC8LDwEfAy8cDwIfAS8BHwIvAh8ILwEfBg8BDikAAQsFDwEvAR8IDwEfAy8MDwQvJQ8ILwcPAQQmAAEOBA8BHwMvCQ8DLwEfDA8DLycPBy8HDwEMJAABDAYPAR8DLwgPAR8CLwEfDA8CLwEfJw8BHwcvCA8BAiAAAQoCDwIvBQ8DLwEfCA8DLwwPAy8qDwUvAR8IDwEOAQMbAAECAQ0EDwEfAS8FDwEvAR8BLwEfCQ8CLwwPAy8rDwEvAR8ELwEfCA8BDgEMFwABAwEOBg8DLwQPAR8CLwoPAS8ODwIvLQ8ELwIfCg8BDgEEEwABEgkPAi8BHwQPAy8JDwEvAR8NDwIfLg8FLwEfDA8CDgEKAQMBEQ0AAQ0JDwEfAS8FDwEfAi8JDwEfAS8NDwEfMA8BHwUvFg8CDgEHBAABDQkPAR8BLwUPAR8BLwoPAR8BL0APAR8BDwMvGA8BDQQACQ8CLwEfBQ8CLwoPAS8NDwIvNA8ELwEfFg8BBgQAAQ4HDwIvAR8FDwIfGA8BLxIPAR89DwEOBQABAgIPAR8DDwEvAR8FDwEfAS8ZDwEvUA8BDggAAQcBDAEPAR8BLwEfBQ8CLwoPAR8ODwEfQQ8BHw4PAQ4LAAEYAg4EDwIfAS8KDwEvDg8BL0YPAR8JDwETDQACDgMPAy8JDwEfAS8ODwEfTw8BBw8AAQ0DDwIfCg8CLwEfXA8BBREAASEBCAEMAR0BDgkPAR8CLw0PAS8oDwEfGg8BHwYPAg4BCQEDGAAJDwMvDQ8BL0cPAQ4BCwERHAABEwcPAy8BHwwPAi9GDwEGIAABBwEOBA8ELwEfDA8BHwEvOQ8BLwMPAR8GDwEMIwABEwEOAg8ELwEfBQ8BHwYPAR8CLzAPCC8LDwEFJgABBgEOAQ8BHwEvAR8EDwEfBw8BHwMvKw8BHwUvAR8FLwsPAQUqAAEhAgABDgsPAy8qDwEfBy8BHwMvAQ8BHwkPAR8BCC4AARIKDwQvKg8BHwcvAR8CLwEfCw8BDDAAARIHDwIfAy8BHykPCS8ODwENMgABBAUPAR8FLyoPAS8BHwYvDg8BDjQAAQYDDwUvAR8EDwEfJQ8ILw4PAQ43AAEOAQ8ELygPAR8BLwIPAi8BHwEvAR8CLw8PARE5AAEYAR0BLgEeJQ8BLwEfAy8BHwIvEw8BDj8AARokDwUvAR8BLwEfEg8BDkEAAQ0eDwEfAw8BHwEvAR8DLwEfEg8BDgEEQgABIQEOFA8BHwsPAR8GLxEPAQ4BBEUAAQYgDwIvAR8DLwEfDg8BDgENARFIAAEHAR8PDwEfDA8BHwQvDw8BDgEMTQABBAEOGg8CHxEPAQxSACoPAQ4BBFUAARMIDwEfAQ8BHxsPAQwBEVkAAQoBDwEfCQ8BHxUPAQ4BC10AAREBDh0PAQ4BCWEAAREBCwkPAQ4MDwIOAQsBFmcAAREBFAECAQoBEwYAAQEBBAEIAQwBDgEPAQ4BDAEWtQA="},{"w":128,"h":105,"runs":"twABJQEqARsBLAEuAx4BKwEpASsBI3EAASUBLAEeAS4CDwEvAh8BLwUfAS4BG20AAScBHgIvAR8BLwEfAQ8DHwIvAR8CLwMfAQ4BHGkAASMBLgEfAQ8CHwEPAR8BDwEfAQ8CHwEvBR8EDwEeARZmAAEZAR4DLwIPAh8DDwIfBA8EHwEPAR8BLwEPAR0BEwQAASUBCQEZAh4BDgIdARwBIlUAASkBDwEfAS8JHwEPAx8CDwEfAQ8BHwEvAw8CHwEuAR4BLgIeAh8BDwEvAQ8CHwEPAi8BLgEsASFRAAEoAh8BDwIfAg8BHwEPAR8BDwEfAg8CHwEPAR8BDwMfAQ8DHwIvAQ8CHwEPAx8BDwEfAw8BHwEvAh8CLwEcARFOAAEjAh8BDwEfAQ8BHwEPAS8BHwMPAR8BDwIfAS8BDwQfAS8CHwEvAR8BDwIfAw8BLwEfAQ8BLwIfAQ8DHwEPAR8BDwIvAR4BJkQAASEBJwEIAR0BKAEFASIBIQEmAR4EHwEPAx8BDwEvAg8BHwIPAS8CDwUfAi8BHwEPAS8CDwMfAQ8CHwEPAx8CDwIfAg8BHwIvAS4BKEAAASUBKwEOAx8CLwQPBB8DDwEfAQ8CHwEPAR8BDwEfAg8BLwEfAw8DHwIvAh8DDwcfAQ8DHwEPBh8CLwEmPQABJAErAi8BDwIfBQ8FLwEPAR8DDwIfAg8BLwIfAw8BHwEPAh8BDwMfAi8BHwMPAR8BLwIPAh8BLwIfAw8BHwMPBB8BLgEhOgABIQEuAR8BLwEPAS8CHwEPAR8CLwIPAh8BLwEfAg8BLwEfAS8CHwEPAR8EDwEvBB8BDwQfAS8BHwIPAS8BHwEPAS8BDwEfAw8DHwEvAx8BDwEfAQ8DHwIvAS45AAEhAQ4BLwIPAS8BDwEfAg8BLwEPAR8BDwIfAQ8DHwIPAR8BDwEfAQ8DHwIPAS8BHwEPAR8BDwEfAQ8FHwEPAx8BDwIfAg8BHwEPAh8BDwMfAQ8BLwEPAS8BDwQfAQ8BHwEpNwABJAIPAh8BLwEPAi8BHwEvAR8BDwEfAS8BHwEvAR8BLwEPBB8BLwEfAQ8BHwEPAR8BLwEfAQ8BHwEPAh8BDwMfAQ8CHwMPAR8GDwIfAQ8BHwEPAh8BDwEfAS8CDwEfAQ8BLwEfAS8CHwERNgABLwMPAh8BLwEfAQ8BHwIPAS8BDwIfAS8FHwIPAh8DDwEfBA8BHwEPAR8BLwEfAQ8DHwIvAR8BDwEfAg8CHwYPAx8BDwEfBw8BHwIPAR0BJgEhMwABGQEfAi8DHwEPAh8BLwEfAi8CDwEfAQ8DHwIPAh8BLwEfAQ8BHwMPAS8BHwEPAS8CDwcfAQ8BLwEPBB8BDwEfAg8FHwEPAh8BLwMPAR8BLwMfAS8EHwEOAQwBIy4AASEBHgIfAS8DHwMPAh8BDwcfAS8BDwMfAQ8BHwEPAh8CDwEvAh8BDwcfAS8BHwEPAS8CDwEfAg8CHwMPAR8BDwQfAS8BHwEvAg8HHwUPAS8BHgEnLAABKwEvAQ8DHwEvAR8BLwMfAg8BHwUPAR8BLwMPAx8BDwIfAQ8CHwEPBB8BLwEfAQ8EHwEvAR8BDwEfAQ8BHwEPBB8BDwEfAQ8FHwIPAR8BLwMPAS8BHwEPBB8BLwIfAQ8BLwEtKAABIwEZAR0BLgIfAg8BLwYfAQ8BLwIfAQ8CHwEPAS8CDwEvAQ8BLwEPAS8BHwIPAS8BDwQfAS8GHwIvAg8BHwIPAh8BDwIfAQ8BHwEvAQ8BHwEvAQ8DHwEvAg8BLwEfAQ8EHwEPAR8CLwIfAS8BDwEfAS4lAAEmAR4DHwMPBh8BDwEfAQ8EHwMPAS8CHwMPAS8BDwEfAQ8BHwIPAS8CDwIfAw8BHwEPAh8DDwIfAS8BHwEvAR8BDwUfAQ8BHwEvAg8LHwIPAS8BDwEvAQ8ELwEfAR0iAAEjAS0BHwIPAh8CLwEPAS8BHwEPAx8BDwEfAi8CHwEvAQ8BHwMPAi8CDwIfAS8BDwEvAh8BDwEvAh8BDwEfAQ8CLwEPAh8BLwIfAg8BHwEPAS8EHwEPAh8BDwEfAS8DHwIvAR8BDwMfAg8BLwIPAS8BDwEvAQ8FLwEPAR0gAAENAR8BLwEPAR8BDwEfAi8BHwEvAg8CHwEPAS8BHwEPAi8DHwEPAS8CDwEfAS8DDwIfAS8CHwEPAh8BLwEPAR8BDwEfAy8CHwEvAx8BLwMPAR8BLwMfAg8BLwIfAS8BDwEvAR8BLwQfAQ8BHwMvAg8BLwEPAS8BDwQvAh8BLh8AAR4BLwEfAw8CHwEPAR8BLwEfAw8BHwEPBB8BLwEPAR8BLwIfAQ8BLwEfCA8BHwIPAR8BDwEfAS8CDwEfAQ8BHwEPAS8DHwMPAR8CDwEvBR8BLwEfAS8BDwIfAQ8BHwIPAR8BDwEfAQ8CHwEPBB8BDwUvAw8BGxwAASEBHgIPAh8CDwIfAS8BDwQfAQ8BHwEPAh8ELwEPAh8CDwEfBw8BHwEPAh8BLwEPAR8CDwEfAQ8CLwEPAR8BLwYfAg8BLwYfBC8BHwMPAh8BDwIvAR8BDwEvAQ8BHwQPBS8DHwEeHAABHAEeDB8CDwQfAg8BHwEvAR8CDwYfAQ8BHwIPAS8FHwEPAR8CDwEvAg8BLwEfAQ8FHwIvAg8GHwEPAy8BHwMPAh8BDwQfAw8BHwEPAS8BHwUvAQ8CHwEPAR8BIRoAAScCHwMPAR8CDwEfAw8BHwEPBB8CDwIfAQ8BHwEPAR8CDwQvAQ8BHwEPAS8BDwgfAS8CHwEPAR8DDwEfAQ8EHwEvAx8BDwMfAQ8GHwkPAh8BDwIfBi8BDwUfASUaAAEuAR8BLwEfAy8CDxAfAS8CHwEPAR8BLwEfAS8BDwIvAR8BLwEfAS8IHwEvAh8BLwMfAQ8FHwEvAQ8BLwEPBR8BLwQfAQ8CHwMPAR8CDwEvAR8EDwcvAQ8BLwIPARcZAAEiBh8EDwgfAg8BLwEfAw8BHwEPAR8BLwEPAR8BDwEfAS8IDwIfAQ8FHwEPAR8BDwcfAQ8BHwIPCB8BDwIfAQ8BHwEPAh8BDwEfAS8CDwEvAQ8BLwEfBS8BDwEfAQ8DHwEPARYZAAEcAR8CDwIfBA8BLwIfAS8BDwQfAw8BHwEPAR8BDwQfAQ8BHwEvAR8BDwIfAi8CDwEfAQ8BHwEPAh8BLwEfAS8BHwYPAR8CLwEfAS8BHwEPAR8BDwEfAi8DHwEvAx8DDwEvBA8DHwIPBi8BDwEfAQ8BHwEPAR8BDwEcGQABHgEfAQ8BHwIPBR8BDwEvCB8BDwEfAS8BHwEPAR8EDwIfAg8CHwEvAQ8CHwQPAh8BDwIfAQ8BHwEvAR8BLwUPAR8BDwMfAQ8CLwIfAQ8BLwEfAS8BHwEPAR8DDwIfBw8BHwUvBw8BHwEeASMWAAEiAR4CDwYfAS8BHwEPAS8CHwIPAR8BDwEfAS8BHwEPAR8CDwIvBR8BLwIfAi8EDwEvAQ8BHwEvAR8DDwEfBA8DHwEPBR8BDwEfAS8IHwEPAR8MDwEfBC8BHwIPAx8BDwQfASUVAAEpBR8BLwEPAh8BDwUfAQ8BHwEvAQ8BHwEPAR8CDwEfAQ8BHwEPAh8BDwIfAQ8BHwEPAS8CDwEvAR8CDwIfAQ8DHwEPAh8BDwEvAR8BDwIfAS8BDwIfAQ8BLwYfAQ8FHwEPAR8BDwEvAg8BLwMPAR8CDwUvAQ8BHwEPAx8BDwEvAh8BLwEfARgUAAEMAh8DDwEfAg8HHwEvAx8CDwIfAQ8JHwEvAg8CHwEvAQ8CHwEPAR8BDwEfAQ8BHwEvBA8BHwIPAh8BLwIfAS8BHwEPBR8CDwEfAS8EHwEPAR8CDwEfBg8BHwQvAQ8CHwIPAR8BDwEfAQ8BHwQPASITAAEqAR8BDwEfAS8CDwEfAS8FHwQPBR8BDwEfAQ8BHwEPBR8BLwEPAS8BHwEPAh8BDwEvAx8CDwIfAQ8BHwUPAR8BDwMfAQ8BHwEPAR8BDwEfAQ8BHwIPAS8BDwEfAg8FHwIPAR8BLwEPAR8BLwEPBS8EDwIfAQ8BHwEPBC8BDwEeEwABHgEfAw8CHwIPAh8BLwEfAS8CHwEPAR8BDwEvAQ8BHwEvAR8BDwIfAQ8GHwEPAR8CDwEfAQ8LHwEvAR8BDwEvBB8DDwEfAw8BLwIfAQ8BLwIPAR8DDwEvAQ8BHwEPAR8DDwEfAQ8BHwEPBC8DDwEfAQ8CHwEvAR8BDwQvAQ8BHwEkEQABKAEPAR8BDwEfAg8BLwIPAR8DDwEfAQ8BHwMPAR8HDwEfAQ8DHwEPAR8CDwEvAg8BHwEPAh8DDwUfAQ8BHwEPAh8BDwIfAS8DDwEfAQ8CHwEPAR8BLwEfAS8BDwMfAQ8BHwEPAR8CDwIvAR8EDwMvAR8FDwEfAQ8BLwEPBi8BHwEdDwABIQEbAx8EDwEvAw8BHwEPAR8CDwEfBg8BHwEPAx8CDwEfAS8BDwEfAS8GDwEfAg8BLwEfAS8BHwEvAh8BLwEPAR8BDwUfAg8DHwEPAR8LDwIfAg8BLwMPAR8BDwEfBC8BDwEfAQ8BLwIPAS8BDwEfAg8ELwEfAQ8BHg4AASQBHgIfAQ8BLwEfAg8CHwEPAh8BDwIfAQ8BLwMfAw8DHwEPAR8CDwEfAQ8CHwMPAS8CDwIfAw8BHwEPAS8CHwMPBB8BLwMfAQ8BHwEvAQ8BHwEPAh8DDwEvAg8BHwUPAR8BDwEfAQ8CLwEPAh8DLwgPAx8FLwEPAS8BHwEhDAABIwEPAh8BLwIfAQ8BHwYPAR8BDwEfCA8DHwEPAR8BDwEfAS8BDwMfDA8BHwEvAQ8BHwEPAR8BDwEfAQ8EHwIPAS8BHwEvAh8HDwEvAg8DHwEPAh8CDwIfAg8ELwEPAR8BDwEfAw8DHwUvBB8BKAsAASIBDgMfAg8DHwUPAh8BDwIfBA8BHwEPCB8BLwEPAS8BHwIPAS8BHwIPAh8GDwIfAQ8BHwQPBh8BLwIfAg8BLwEfAQ8BHwIPAR8BLwEPAR8BDwEfAQ8BHwUPAR8BLwEfAy8BHwEPAR8HDwYvAR8BLwIfARgLAAErAS4CHwEPAR8DDwIfAQ8BLwEPAS8CDwEvAg8BHwIPAS8CDwQfAQ8BHwIPAR8CDwEvAQ8BLwQPAR8CLwMPAh8BDwEfBA8KHwIPAR8DDwEfAw8CHwIPAR8CDwEfAQ8BLwEfAQ8BHwEPBC8BDwEfAw8BLwEPAR8BDwEfBC8BHwEPAR8BDwEvAR8BKQoAASQBHwEPAS8CDwEfAw8BLwUfAg8BHwIPAR8BDwEfAg8BHwEPAR8BDwEfAQ8DHwEPAR8CLwEfAg8DHwEPAi8DDwEfAg8BHwEvAh8BDwYfAQ8BHwEPAS8BHwEPAR8DDwEvAQ8BLwMfAQ8CHwEvAR8DDwEfAS8BDwEfAy8BHwIPAR8CDwEvAQ8BHwEPBS8BDwMfAS8BDwEaCgABLQEPAR8BLwIPAR8GDwMfBQ8CHwEPAR8EDwEfAg8CHwEPAh8HDwEfAQ8BLwEfAg8BLwIPAR8BDwIfAS8DHwEPAx8FDwEfAg8DHwEPAS8DHwEPAx8BDwIfBA8ELwIPAh8EDwEfAQ8FLwQfAQ8BHwEdCQABIQEvAQ8BHwEvAQ8CHwEvBQ8BHwEPAR8CDwEvAQ8BHwEPAh8CDwEfAg8CHwEPBB8BDwEfAQ8BHwQPAh8BDwEfBQ8BLwEPAx8BDwQfAQ8CHwEPAh8ELwYfAQ8CHwEPAx8BDwIfAg8BHwMvAR8BDwEfAS8BDwEfAw8BHwEPBC8BHwEPBh8BGwgAASYBLwEPAi8BDwMfAQ8CLwEfBA8BHwIPAR8BLwIfAQ8CHwEPBx8BDwEfAQ8BHwEvAx8BDwEfAQ8BLwIfBA8DHwEPAS8EHwIPAh8BLwMfAQ8BLwEfAw8BHwEPAS8DDwEfAg8EHwIPBS8BHwIPAR8BDwEfAQ8CHwEPBC8BHwEPAR8BLwEPAR8BLwEfAi8BGwcAASsBLwIPAR8CDwIfAw8BHwEPAS8BDwEfAg8BHwEPAR8BDwIfAQ8BHwEPCx8BDwEfBw8BHwIPAS8FHwEPBB8BDwEfAQ8BHwIPAS8BDwEvAQ8BHwEPAh8BDwEfAQ8BLwQfAQ8CHwEvAQ8BHwIPAy8EDwEfAg8BHwIPAR8ELwEPBR8BDwEfAS8BDwEfARoGAAEdBC8BDwEvAR8BDwEvAg8CHwIPBB8DDwMfAQ8BHwIPAh8BDwEfAg8BHwEPAR8CDwIfAg8BLwIPAR8CDwEfAw8BHwIPAx8BDwEvAg8BLwEfAQ8BHwEvAR8EDwEfAQ8CHwIPBB8BLwIfAw8ELwQPAR8BDwEfAQ8BHwIPAy8DDwIfAQ8BHwEvAQ8BHwMPASMFAAEuAS8DHwEPAS8CDwEvAg8CHwMvBh8BDwofAg8EHwEPAi8DDwIfAQ8EHwIPAh8BDwEfAQ8CHwIPAh8CDwEvAg8BHwQPBB8BDwEfAQ8DHwEPAR8DDwIvBh8EDwEfAS8BDwEvAR8BDwEfAg8CLwEPAh8BDwEfAQ8CLwEcBQABHQEvAQ8BLwcPAh8BDwEfAw8FHwEPAh8BDwUfAQ8DHwEPAx8BDwMfAQ8DHwEPAR8BDwEfAw8BHwEPAi8CHwIPAx8DDwEvAQ8FHwQPAh8BDwIfAg8BHwEPAR8ELwEPAR8BDwEvAh8BDwEfAg8DLwIfAQ8BHwEPAx8BDwEfAS8DDwEvAR8BFwQAASsCHwEPAh8CDwQfAg8CHwIPAh8CDwEvAR8BLwIPCh8BDwEfAi8BDwEfAQ8BHwEvAh8EDwEfAg8BHwEPBB8CDwIfAg8DHwEPAR8BLwEfAQ8DHwMPCB8BDwMvAh8CDwEfAQ8DHwEPAR8DLwEPAR8CDwIfAQ8BHwQPAx8BLwEeBAABFwIPAR8DDwEvAw8BHwEPAR8GDwEfAQ8DHwEPBR8BDwIfAQ8BHwMPAR8BLwIPAR8BDwEvAQ8EHwIPAS8DHwEPAh8CDwEvAx8BDwIfAw8BHwEPAR8CDwIfAQ8EHwIPAR8DDwIvAg8CHwcPAy8BHwkPAR8BDwEvAR8BLwMfASEDAAEhAS8BDwEfAw8CHwEPAR8BDwEfAS8BHwEPAh8BDwMfAS8LHwEPAR8BDwEvAR8BDwEfAg8BLwMfAS8CDwIfAw8EHwEvAR8BLwEfAQ8CHwIPAR8BDwEfAQ8BHwEPAS8BHwIvAQ8BHwIPAR8EDwIfAy8CDwUfAQ8BHwUvAx8CDwEfAQ8BHwUPAR8BDwEvAh8BJAQAAQwBHwIPBB8BLwEPAx8FDwEfAQ8BHwEvAR8BDwMfAg8CHwEPAR8DDwEfAQ8BHwEPAR8BDwEvAQ8BHwIPAS8BHwcPAR8BLwIfAw8BHwQPAh8BDwEfAw8EHwEPAR8FDwIfAy8BHwYPAR8BDwEfAy8EDwIfAg8BHwUPAh8BLwEPAR8BGwQAAQcCHwEPAR8BDwEvAR8BDwQfAQ8DHwIPAR8BDwUfAQ8EHwEPBB8DDwIfAg8BHwMPAS8CHwEPAx8BDwEfAQ8BHwEvAR8CLwEPBB8CDwEfAQ8BLwIPAh8BDwEfAg8BHwEPAx8CDwEfAi8DDwMfAQ8BHwIPAy8CDwEfAg8BHwIPAh8DDwEfAQ8DHwEPAR8BHAQAARgBDwMfAQ8BHwIPAR8BLwMfAS8BDwIfAQ8BHwIPAx8BDwEfAQ8CHwEPBB8CDwEfAQ8BHwEvAg8BHwEPAS8BDwEvAx8CLwMfAi8CDwEfAQ8BHwEvBB8BDwEfAQ8BLwIPAR8BDwIfAg8BLwMPAR8BLwEfAi8CDwEfAg8BLwQfAy8BHwEPAR8BDwEfAQ8BHwEPAS8BHwEvAg8BHwEPBR8BLwEPAwABAQEOAw8BHwIPAR8BDwIfAg8BHwEPAR8DDwEfAg8BHwEPAx8BLwIPAR8DDwEfAw8BLwEPAS8EDwEfAS8BDwQfAQ8BHwEPAS8CHwEPAh8GDwEvAQ8BLwEPAS8BDwIfAQ8CHwEPAh8BDwEfBA8BLwUPAh8DDwEfBC8CDwEfBg8BHwIPAR8BDwIfAS8CDwEfAR4DAAEaAR8BDwEfAQ8CHwEPAR8BDwEfAQ8BHwIPAR8EDwEvAR8BDwEvAx8BDwEfAS8BDwMfAQ8BLwMPAR8BDwEfAw8DHwMPAR8CDwEfAQ8BHwEvAQ8CHwIvAQ8BLwEfAQ8CHwIPAi8CDwEvAg8BHwEPAR8GDwEfAS8BHwEPAR8BDwEfAg8BHwEPAR8DLwMPAh8BDwEvAg8BHwMPAR8BDwcfAQwCAAEBAQ4BHwEvBA8CHwIPAR8BLwEfAQ8DHwQPAR8CDwEvAQ8BHwEPAR8BDwIfAQ8BHwIPAh8BLwMfAg8DHwEPAS8BDwIfAQ8DHwEPAh8BDwEfAg8BLwEPAR8EDwEvAR8BDwEfAS8CDwEfAQ8BHwEvAQ8CHwIPAS8BHwUPAh8BLwEPBC8BHwEPAR8BDwEfAQ8CHwEPAR8BDwEfAS8BHwEPAR8CLwEPAR8BDwEfAQwCAAEWAh8CLwEfAg8BHwEvAR8DDwIfAQ8DHwEPAR8BLwQPAx8BLwUfAg8GHwMPAR8BLwEfAQ8BLwEPAx8BDwEfAi8BHwEvAQ8BHwEPAR8DDwMfBg8BHwEPAx8BDwQfAi8BDwEvAQ8BHwEPBB8DLwIPAS8EDwEfAQ8BLwEfBA8BHwIPAi8DHwEUAgABLAIvAw8BHwIPAR8DDwEfAg8BHwEvAx8DDwEfAS8DDwIfBA8BHwEvAR8CDwEfAQ8BHwEPAS8BHwIvAR8BDwMfAQ8CLwEfAi8EHwEvBQ8BLwMPAR8CDwIfAQ8CHwQPAh8BDwIfBQ8BHwMPAy8EDwIfDA8BLwEfAi8BDgMAAS0BDwEvAR8BLwEfAS8BDwEfAS8BDwIvAh8BDwYfAg8DHwEvAg8CHwIPAR8BDwEvAQ8BLwEfAQ8BHwIPAS8CDwIfAQ8EHwMvAR8BDwEfAw8DHwMPAS8BDwEfAQ8BLwQfAQ8CHwEPAh8DDwIfAQ8BHwEPAR8CDwEfAQ8ELwEfAQ8CHwIPAR8EDwEfBA8BLwIPBB8BGwMAAQ4BDwEfAw8BHwIPAR8BDwIvBB8BDwMfAQ8BHwEPAR8EDwEfAg8BHwEPAR8BLwEPAR8DDwEvAh8BDwEfAQ8BHwEvAR8BDwEvAg8BHwEvAR8BDwUfBA8BHwUPAh8BDwMfAg8CHwEPAR8BDwIvAg8BHwIPBB8DLwMfAQ8BHwEPAR8GDwEvAR8BDwIfAg8EHwElAwABHQQfCg8IHwgPAi8CDwQfAS8BDwIvAh8BLwEPAh8CDwEfAg8BHwMPAR8BDwEfAg8CLwEPAh8BDwEvAQ8BHwEPAR8BDwEfAQ8BHwEPBR8CDwEvAR8EDwMfBS8EDwEfAQ8CHwIPAx8DDwEfAS8BDwQfARsEAAESAh8CLwMPAR8GDwMfAQ8DHwEPAR8CDwEvAh8CDwEfBw8CHwIvAx8BDwEfAQ8CHwEPAR8BLwEPAR8BDwEfAg8DHwEPAR8CDwEfAQ8CHwIPAR8BDwEfAQ8BHwMPAh8CDwIvAQ8BHwEPAR8BDwIfAg8DLwEfAQ8BHwEPAR8BDwEfAQ8BHwIPBx8CDwEfAg8BLwEmBQABHgIvAR8CDwMvAQ8BLwIfAS8CHwEPAh8EDwEfAi8BHwEvAw8CHwIPAR8BLwMfAS8FHwEPAR8CDwEfAQ8BHwIPAR8BDwEfAQ8BLwMPAh8BDwEvAQ8CHwEvAh8BDwEfAQ8CHwEPAR8BDwEfBC8BDwEfAw8EHwIvAR8BDwEfAQ8BHwEvAR8BDwEfAw8HHwIvAw8BKwYAASYBLwEfAw8CHwEPAR8DDwEvAg8EHwEvAQ8BLwEfAQ8BLwEfAw8CHwEPBh8BDwEfAQ8BHwIPAR8BDwEfAQ8EHwIPAS8GHwEPAh8BDwEfAS8BHwIvAh8CDwMfBA8BHwEPAS8DHwEPAx8BDwEfAi8CDwEfAg8DHwEPAR8BDwYfAg8BLwEfAi8BDwEuCAABDgMPAR8BDwIfAS8DHwEvAR8CDwMfAg8BHwIPAR8FDwEfAS8CHwEvAh8CLwMfAg8BHwEPAR8BDwEfAQ8CHwIPAR8CDwEfAQ8BHwQPAR8CLwMfBg8BHwMPAS8BDwEvAh8BDwEfAQ8DHwEPAy8BDwIfAg8BLwIfAi8BHwIPAh8FDwIfAS8BDwEUCAABIQEeAi8BDwEfAg8CHwEPAR8BDwIfAg8BHwEvAQ8BHwEPAS8BHwEvAQ8BHwIPAR8CDwEvBB8BLwEPAS8BHwEvAQ8FHwEPAh8BLwMfAQ8CHwIvAg8BLwMfAQ8DHwEPAR8BDwEfAg8BHwEPAR8FDwEfAQ8BHwEPAS8BHwEvAR8CLwMfAg8BHwEPAR8BLwIPAR8BDwEfAS8CHwEPAR8BLwIPAR8BLgEkCgABEwEPAh8BLwEPAS8BHwEPAR8BDwEfBQ8DHwMPBB8CDwEfAQ8CHwEPBR8BDwEfAQ8DHwEvAQ8CHwEPAS8BDwEfAg8DHwEPAR8BDwEfAw8BHwEvAQ8BHwcPAR8CDwIvBQ8BHwMPAS8BHwIPAh8BDwQfAg8CHwEPAh8BDwIfAg8BHwEvAQ4BJgwAARwBLwsfCQ8CHwEPAR8EDwUfAw8BHwEvAR8BDwEfAg8BHwIPAR8BLwUPAR8EDwMfAQ8BHwQPAR8BDwIfAQ8BLwEfAw8BHwIPAx8BDwMfAS8FHwEPAS8CHwEPAh8BDwIfAQ8DHwEPAR8BLwEfAS8BFg0AASwBHwEvBA8BHwMPAR8DDwEfAg8BLwQfAQ8BHwEPAR8DDwEfAQ8EHwEPBB8BDwMfAS8BDwEfAw8BHwEPAR8BDwQfAQ8BHwEPAS8CDwEfAQ8BHwEPAS8BHwQPAR8CDwEvAR8BDwIfAQ8BHwMPAS8CDwIfAQ8BHwIvAh8BLwEfAS8CDwMfAQ8CHwEvAQ8BHQEhDgABKgEvAg8FHwIPAh8BDwIfAQ8BHwIPAR8BDwEfAg8BHwIPAx8BDwMfAQ8CHwEPAR8CDwEfAQ8BLwEPAh8BDwEfBA8BHwEPAh8BDwEfAQ8CHwEPBB8DDwEfAw8BHwIPAR8CDwQfAg8CLwQPAh8EDwcfAg8BHwEPAR8BKwEhDwABIQEvAR8BDwIfAy8DHwEPAi8BHwEPAS8CDwEvAh8CDwEfAQ8BHwEPAR8BDwUfAS8CDwEfAS8BHwMvAQ8BHwIPAS8DDwcfAQ8BLwIfAQ8BHwEvAh8BDwIfAw8BHwEPAR8FDwEfAS8CHwEvAh8BDwEfAw8CHwEPAR8BLwEfAg8CHwEPAS8BDwEfAR0BIhIAASoBLwEPAS8BHwEvAR8BLwEfAQ8BHwEvAh8BDwMfAw8CHwEvAR8BLwEfBg8BHwEPAS8BDwEvAQ8BHwEPAR8GDwMfAS8BHwIPAx8BDwEvAg8BHwEPAR8DDwIfAQ8BHwEPAh8CDwIfAw8BLwEfAQ8BHwEvAx8BLwMfBQ8BHwEPAS8CDwEvAR8BDwEWFQABLAEfAy8CHwEPAh8BDwQfAQ8BHwEPAR8BDwIfAS8CHwEPAh8CDwEvAg8BLwMfAS8CDwEvAQ8BHwIPAR8BDwQfAQ8FHwIPAh8BLwEfAg8CHwIPAx8BDwEfAS8BDwEfAQ8DHwEvAh8BLwEPAR8BDwEfAS8BHwEvBA8BHwEPAR8BLwEfAQ8BHwEvAR0BIhcAAQsBLwEfAS8EDwMfAS8BHwMPAh8DDwIfAQ8CHwEPAS8BDwEfAg8BHwEPAR8DDwEvAR8CDwIvAQ8BLwEfAg8BHwEPBB8EDwkfBQ8BLwEPAR8EDwYfAQ8BHwEPAR8CDwEvAh8BDwIfAg8BHwEuASQaAAEhARsBHgEvAg8BHwEPBR8CDwEvAQ8BHwMPAh8CLwMPAS8BHwIPAR8BDwEvAQ8BHwIPAR8CDwEvAQ8BLwEfAg8FHwEPAR8BDwEvAg8BHwMPAR8CDwEfAQ8CHwEPAS8DDwMfAi8EHwEPAh8FDwQfAQ8BHwEeARYeAAEhAR0CHgEvAg8DHwEPAh8BLwEPAx8DDwEfAQ8BHwIPAS8DDwQfAQ8BHwQPAR8BDwIfAS8BHwEvAh8BDwMfAQ8BLwIfAS8BHwEvAQ8BHwEPAR8BDwMfAi8BDwIfAQ8BHwEPAR8CDwMfAQ8EHwEPAR8CDwMfAS8BHgEiIgABJAEeAS8BDwEfAg8CHwEPAR8BDwQfAg8CHwIPAR8FDwIfAw8BHwIPAh8BDwEvAQ8GHwEPAh8BDwEfAQ8DHwEvAR8EDwEfAg8BLwMfAQ8BHwEPAR8CDwEfAQ8DHwEPAR8DDwYfAQ0mAAEiARoBHgEfAQ8BLwEfAQ8BLwIfAw8BHwIPAh8CDwEvAx8BLwEPAS8EHwEPAR8CDwIfAS8GHwEPCB8BLwEPAi8BHwIPAR8CLwQPBB8BDwEfBA8BHwMPAh8BDwEvAR8BHgEoKgABGwEfAQ8CHwEvAQ8BHwEPAS8BHwEPAh8BDwIfAS8EHwYPAR8CDwEfAQ8BLwIfAS8BHwEvAR8BDwIfAS8BHwEvAx8BDwMfAS8BHwEvAx8BLwIfAS8BHwUPBB8BDwEvAQ8HHwEvASEtAAEjAS4BHwEvAR8BDwEfAg8BHwEvAh8BDwUfBQ8CLwEPAS8BHwEvAQ8BLwMPAR8BLwIPAh8BLwcfAg8BHwEvAR8CDwQfAQ8BHwIPAR8CDwEfAg8CHwEPAR8BDwMfAQ8BLwEdMQABEQEcAw8BLwEfAw8CHwIPAR8BLwEfAQ8DHwEPAx8BDwEfAg8BLwEPAR8BDwEfAS8BHwEPBR8BDwUfAS8BHwMPAh8BDwEvAR8BDwMfAg8DHwEPAR8CDwEvAQ8BHwEPAS8BDwEkNAABEQELAS4BLwEPAh8BDwMfBA8JHwQPAS8BDwEvBB8BLwIfAQ8CHwEvBB8BLwIPAS8BDwEfAQ8HHwEPBB8DDwEfAS8CDwEvAS4BIzcAARIBLQEfAQ8CHwEPAx8DDwIfAQ8BHwIPBB8DDwEfAQ8BHwIPAh8BLwEfAQ8BHwEPAS8DHwEvBQ8BHwUPAR8BLwEfAQ8BLwEfAQ8CHwMPAy8BHwEsASE6AAETAQ4BHwMPAx8DDwIfAS8CHwIPAh8GDwEfAw8BLwEfAg8BHwQPAS8BDwMfAS8BHwIPAR8CDwIfAQ8EHwIPBB8BDwEvARs+AAEOAS8BHwMPAR8BDwEvAR8BDwMfAg8BLwoPAR8BDwIfAQ8BLwMfAw8BHwEPAR8CLwEfAQ8CHwIPAR8CDwEfAQ8BHwYPAi8BKkAAAR0CHwIPAR8CLwEPAh8BDwMfAg8DHwIPAR8BDwIfAQ8DHwEPAh8BLwEPAS8BDwIfAQ8CHwEvBQ8CHwIPAR8BLwUPAR8BLwEfARtCAAEVAR8BDwEfAg8CHwMPAR8BDwIfAQ8DHwEPBR8CDwEfAS8BDwEfAQ8CHwEvAh8BLwIfBQ8CHwIPAS8BHwIvBA8BLwIfAQ8BAUMAARoCHwcPAR8DDwEfAw8CHwEPAR8BDwEfAQ8BHwEPAS8CDwIfAg8BHwIPAx8CDwQfAS8DHwUPAh8BLwEfAR1EAAEhAh8BDwEfAi8DDwIfAw8BHwEPAh8BLwEfAS8BDwEfAQ8BHwIPAS8BDwEfAg8HHwEPAR8BLwEPAh8BDwEfAi8EDwQfAQ8BHUUAAQ0BDwUfBA8EHwMPAS8BHwMPAi8DHwEPAh8BDwEfAQ8BLwMfAQ8BHwIPAh8BDwIfBA8BHwIvAQ8CHwEvAR5FAAEcAR8BLwIfAQ8BHwEvCA8FHwEvAQ8BLwEfAg8BHwUPAS8CDwIfAQ8EHwEPAS8BHwEvAw8EHwEvAR8CLwEfASFEAAQfAS8BHwEPAh8BLwEfBg8BHwIvAQ8EHwIPAS8BDwUfAQ8BHwMPAh8CDwIfBA8DHwEPBC8CHwEnQwABEwIfAQ8HHwEvAR8CDwIfAQ8GHwEPAh8BDwIfAQ8CLwEfAQ8BLwQPAR8BLwEPAh8EDwEfAg8BHwEvAQ8DHwIvASlDAAEZAQ8DHwEvAh8CDwMfBQ8CHwEPAh8BDwEvAR8CDwEfAQ8CHwEPAS8BHwIvAQ8DHwIPAR8EDwEfAg8EHwIvAx8BJkMAARgBHgYfAQ8CHwEPAR8DLwEPAS8CHwQPAS8DDwEfAw8BLwEfAg8BHwEPAR8DDwEvAw8CHwEPBB8BLwEfAy8BHwEvASdDAAEZAR4BLwEPAS8BHwEPAh8BDwIfAi8DHwEPAS8DHwEPAR8BDwEvBA8CHwEPAS8FDwIfAS8DDwIvAx8BLwEPAR8CLwQfAQ9EAAEkAR4EHwMvAh8CLwEfAi8CHgEOAR4BHwEvAg8DHwEPAh8DDwEfAg8BHwEvAR8BLwEfAg4CHwEvBB8BLwEfAi8DHwIvAStFAAEoAQ8BHwEPAS8BDwEfAi8BLgEtASgCIgIhASQBKQEJAS4BHwEPAh8BDwIvAQ8BHwEvAg8BLwEPAh8BDwIfAR4BKQEXAQUBFgEmARYBFwEaASwBLgEvAR4BLgEvAR8BLwEfAR5HAAEqAi4BHgEtASoBJgsAAQEBFgEuAS8CHwEvAR8BLwEPAS8BDwIvAR8BLwIfAR4BGwwAASIBGwEuAR8BLgEOXQABEgEpAQ4CLwIfAS8BHwMvAi4BG3UAASYBKwEcAS4BLwEdAS4BKQEhugA="}];
// Re-ink the three stored block impressions using the beach and reef colors.
const printedShellCache=new Map();
function printedShell(index,p){
 const key=p.name+'/'+index;
 if(printedShellCache.has(key))return printedShellCache.get(key);
 const plate=shellPlates[index],stamp=createCanvas(plate.w,plate.h),g=stamp.getContext('2d');
 const sand=mix('#ead5ad',p.petal[1],.32);
 const shellPaper=mix(sand,'#f5ebce',index===2?.57:.34);
 const colors=[
  mix(shellPaper,p.leaves[1],index===2?.27:.36),
  mix(shellPaper,p.leaves[0],.58),
  mix(shellPaper,p.leaves[0],.83)
 ].map(hex=>hex.slice(1).match(/../g).map(pair=>parseInt(pair,16)));
 const pixels=g.createImageData(plate.w,plate.h),runs=atob(plate.runs);let offset=0;
 for(let i=0;i<runs.length;i+=2){
  const count=runs.charCodeAt(i),code=runs.charCodeAt(i+1),rgb=colors[code>>4],opacity=(code&15)*17;
  for(let j=0;j<count;j++){
   pixels.data[offset++]=rgb[0];pixels.data[offset++]=rgb[1];pixels.data[offset++]=rgb[2];pixels.data[offset++]=opacity
  }
 }
 g.putImageData(pixels,0,0);printedShellCache.set(key,stamp);return stamp
}
function scatterShells(ctx,p,coastX){
 const {g,bet}=ctx;
 // Use separate stretches of dry sand. Check a shell-sized interval of the curved shore.
 const sites=[[333,.68],[398,.59],[522,.71]];
 sites.forEach(([center,depth],i)=>{
  const y=center+bet(-7,7),size=i===1?bet(.72,.85):bet(.84,1.04);
  const radius=i===1?19:16;
  let edge=Infinity;for(let yy=y-radius;yy<=y+radius;yy+=2)edge=Math.min(edge,coastX(yy));
  const margin=radius+6;
  const x=margin+Math.max(0,edge-2*margin)*(depth+bet(-.12,.12));
  ctx.subject(x,y,radius+3);
  g.save();g.translate(x,y);g.rotate(i===1?bet(-.25,.18):i===0?bet(-.85,-.36):bet(.60,1.0));g.scale(size,size);
  const plate=printedShell(i,p), width=[28,37,23][i],height=width*plate.height/plate.width;
  g.drawImage(plate,-width/2,-height/2,width,height);
  g.restore()
 })
}
const scenes = [
 {name:'Rain pond', variants:['Open lotus','Lotus in bud','Two blossoms']},
 {name:'Bamboo path', variants:['New bamboo shoots','Leaves on the path','Birds in the clearing']},
 {name:'Raked sand', variants:['Maple leaf','Fallen ginkgo','Pebble cluster']},
 {name:'Tidal lines', variants:['Scallops & conch','Driftwood','Shorebirds']},
 {name:'Mountain lake', variants:['Passing flock','Lone sail','Quiet reeds']}
];
const lights=['Open sky','Soft haze','Low sun','Light ribbon','Twin reflections'];
const choice=n=>Math.floor(Math.random()*n);
function lightAt(p,v){
 const near=p.water[2],mid=p.water[1],far=p.water[0];
 const strength=[.84,.47,.94,.58,.54][v.mode]*(.63+v.mid*.57);
 return [mix(mid,far,strength*.78),mid,mix(mid,near,strength)];
}
// Draw a low-frequency light field before the foreground ink. Its Gaussian
// shoulders fade continuously; both reflections share one light direction.
function reflectedLight(g,w,h,p,v,anchorX,anchorY,kind) {
 if(v.mode<3)return;
 const raster=createCanvas(220,160),ctx=raster.getContext('2d'),im=ctx.createImageData(raster.width,raster.height);
 const a=v.angle*Math.PI/180, dx=Math.cos(a),dy=Math.sin(a);
 const tilt=kind==='lake'?0:kind==='coast'?.96+dy*.23:kind==='bamboo'?1.28+dx*.22:(dx*.45-.23);
 const ct=Math.cos(tilt),st=Math.sin(tilt),strength=(v.mid-.30)/.4;
 const cx=anchorX+.09*dx,cy=anchorY+.065*dy;
 const tint=mix(p.water[2],'#fff7e6',kind==='sand'?.64:.34);
 const rgb=tint.slice(1).match(/../g).map(c=>parseInt(c,16));
 for(let y=0;y<raster.height;y++)for(let x=0;x<raster.width;x++){
  const xx=x/(raster.width-1)-cx,yy=(y/(raster.height-1)-cy)*h/w;
  const along=xx*ct+yy*st,across=-xx*st+yy*ct;
  const wave=.037*Math.sin(along*5.8+dy)+.017*Math.sin(along*10.4+.8);
  const haze=(u,z,su,sz)=>Math.exp(-.5*((u/su)**2+(z/sz)**2));
  let glow;
  if(v.mode===3){
   const breadth=.064+.048*strength+.023*Math.cos(4*along);
   glow=.6*haze(along,across-wave,.53,breadth)+.17*haze(along,across-wave,.65,breadth*2.1);
  }else{
   const lobe1=.72*haze(along+.19,across+.10-wave,.21,.076+.031*strength);
   const lobe2=.54*haze(along-.23,across-.10+wave*.5,.17,.088+.024*strength);
   glow=lobe1+lobe2+.105*haze(along,across,.48,.22);
  }
  const i=4*(y*raster.width+x);im.data[i]=rgb[0];im.data[i+1]=rgb[1];im.data[i+2]=rgb[2];im.data[i+3]=Math.round(255*Math.min(.82,glow));
 }
 ctx.putImageData(im,0,0);g.save();g.imageSmoothingEnabled=true;g.drawImage(raster,0,0,w,h);g.restore()
}
function surface(g,p,v,clearing,kind){
 const [dark,mid,pale]=lightAt(p,v),a=v.angle*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a);
 let ramp;
 if(clearing!==undefined){
  const x=clearing+dx*45,y=290+dy*68;
  ramp=g.createRadialGradient(x,y,12,x,y,830);ramp.addColorStop(0,pale);ramp.addColorStop(.62,mid);ramp.addColorStop(1,dark);
 }else{
  const radius=(Math.abs(dx)*W+Math.abs(dy)*H)*.5;
  ramp=g.createLinearGradient(W/2+dx*radius,H/2+dy*radius,W/2-dx*radius,H/2-dy*radius);
  ramp.addColorStop(0,pale);ramp.addColorStop(v.mid,mid);ramp.addColorStop(1,dark);
 }
 g.fillStyle=ramp;g.fillRect(0,0,W,H);reflectedLight(g,W,H,p,v,clearing===undefined?.49:clearing/W,clearing===undefined?.50:.38,kind||(clearing===undefined?'pond':'bamboo'))
}
// Each silhouette is cut as one wing shape. The two body inks come from the scene.
function flyingBird(g,x,y,span,bank,lift,ink,light){
 g.save();
 g.translate(x,y);g.rotate(bank);g.scale(span/16,span/16);
 g.fillStyle=ink;
 g.beginPath();
 g.moveTo(-16,-6*lift);
 g.quadraticCurveTo(-10,-5*lift-1,-7,-5*lift-.6);
 g.quadraticCurveTo(-3,-3.5,0,-.7);
 g.quadraticCurveTo(4,-3.6,7,-4.6*lift);
 g.quadraticCurveTo(11,-4.1*lift,16,-2.8*lift);
 g.quadraticCurveTo(11,-2.8*lift,7.4,-2.2*lift);
 g.quadraticCurveTo(4,-.5,1.2,1.8);
 g.lineTo(-1.4,1.7);
 g.quadraticCurveTo(-5,-.8,-7.6,-2.5*lift);
 g.quadraticCurveTo(-11,-3.1*lift,-16,-6*lift);
 g.fill();
 // Head, breast and tapering tail lean along the flight direction.
 g.beginPath();g.moveTo(-2.8,3.7);
 g.quadraticCurveTo(-1.9,1.8,-2,-.1);
 g.quadraticCurveTo(-1.5,-2.1,.5,-2);
 g.quadraticCurveTo(1.5,-3.2,2.3,-2.7);
 g.lineTo(3.3,-2.1);g.lineTo(2,-1.6);
 g.quadraticCurveTo(1.4,1.3,-.6,2.1);
 g.closePath();g.fill();
 g.fillStyle=light;g.beginPath();g.moveTo(-1.8,.7);
 g.quadraticCurveTo(-1.6,-1.8,.8,-1.7);
 g.quadraticCurveTo(.1,-.2,-1.8,.7);g.fill();
 g.restore();
}
function trailObject(ctx,p,type,x){
 const {g,bet,leaf,line,path}=ctx;
 if(type===2){
  ctx.subject(x-1,228,53);
  const ink=p.water[0],light=mix(ink,p.water[2],.57);
  for(const [dx,dy,span,bank,lift] of [[-35,0,17,-.11,1.5],[-2,-3,15,.12,.7],[31,-11,13,-.2,1.05]]){
   flyingBird(g,x+dx,228+dy,span,bank,lift,ink,light);
  }
  return;
 }
 if(type===1){for(let i=0;i<8;i++){let y=bet(540,795),xx=bet(435,620);ctx.subject(xx,y,46);leaf(xx,y,bet(17,45),bet(4,9),bet(-1.4,1.4),i%2?p.petal[0]:p.leaves[1])}return}
 for(let i=0;i<3;i++){const xx=340+i*41+bet(-8,8),yy=720-i*16,h=bet(52,109),w=h*.16;ctx.subject(xx,yy,w);
 path([[xx-w,yy],[xx-w*.8,yy-h*.4],[xx+w*.2,yy-h],[xx+w*.8,yy-h*.5],[xx+w,yy]],p.leaves[0]);
 for(let j=1;j<=3;j++){let t=j/4;line(xx-w*(1-t),yy-h*t,xx+w*(1-t),yy-h*(t+.075),p.vein,2)}
 }
}
function gardenObject(ctx,p,type){
 const {g,bet,line,oval,path}=ctx;
 if(type===2){for(let i=0;i<5;i++){let x=(i-2)*14+bet(-5,5),y=bet(-17,13),s=bet(6,15);oval(x+2,y+3,s,s*.63,p.water[0]+'74');oval(x,y,s,s*.63,i%2?p.leaves[2]:p.leaves[0]);oval(x-2,y-1,s*.5,s*.26,p.vein+'95')}return}
 if(type===1){
  const fan=new Path2D('M0 14 C-3 9 -8 5 -14 3 C-24 0 -32 -5 -35 -14 C-37 -21 -32 -25 -26 -26 C-18 -30 -8 -30 -4 -26 Q-1 -23 0 -20 Q2 -25 5 -27 C12 -31 19 -29 25 -27 C32 -27 37 -22 35 -16 C33 -7 25 -3 15 1 C9 4 5 7 0 14 Z');
  for(const [x,y,angle,size] of [[-12,8,-.44,1],[31,-15,.68,.87]]){
   g.save();g.translate(x,y);g.rotate(angle);g.scale(size,size);
   g.strokeStyle=p.line;g.lineWidth=1.55;g.beginPath();g.moveTo(0,12);g.quadraticCurveTo(-1,22,4,32);g.stroke();
   g.fillStyle=p.petal[0];g.fill(fan);g.clip(fan);
   g.fillStyle=mix(p.petal[0],p.line,.24);
   g.fill(new Path2D('M0 14 Q-10 -8 -22 -30 L-43 -25 L-35 9 Z'));
   g.strokeStyle=mix(p.petal[0],p.petal[1],.62);g.lineWidth=.7;
   for(const end of [-38,-27,-16,-5,6,18,29,39]){
    const forkX=end*.48, forkY=-5+Math.abs(end)*.08;
    g.beginPath();g.moveTo(0,13);
    g.quadraticCurveTo(end*.22,4,forkX,forkY);
    g.quadraticCurveTo(end*.80,-16,end+2,-33);
    g.moveTo(forkX,forkY);g.quadraticCurveTo(end*.80-3,-15,end-3,-32);g.stroke();
   }
   g.restore();
  }
  return;
 }
 const maple=new Path2D('M0 15 Q-7 12 -17 14 L-15 10 Q-21 8 -27 6 L-25 3 L-35 -3 Q-29 -3 -23 -4 L-26 -9 Q-18 -7 -12 -6 Q-14 -12 -21 -17 L-19 -18 L-25 -27 Q-17 -23 -14 -23 L-14 -25 Q-7 -19 -4 -12 Q-4 -22 -8 -31 L-5 -29 Q-4 -34 1 -44 Q3 -36 6 -31 L7 -33 Q9 -23 6 -13 Q13 -22 17 -27 L17 -24 L28 -30 Q24 -23 22 -18 L25 -19 Q21 -12 13 -6 L22 -9 L22 -6 L36 -9 Q31 -3 27 -1 L30 0 Q23 5 15 6 L19 9 Q11 10 7 13 Q3 13 0 15 Z');
 g.strokeStyle=p.line;g.lineWidth=1.65;g.beginPath();g.moveTo(0,10);g.quadraticCurveTo(0,24,6,32);g.stroke();
 g.save();g.fillStyle=p.petal[0];g.fill(maple);g.clip(maple);
 const shade=mix(p.petal[0],p.line,.26),vein=mix(p.petal[0],p.petal[1],.67);
 for(const [x,y] of [[-33,-3],[-24,-26],[1,-42],[27,-29],[34,-8]]){
  const dx=x,dy=y-11,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
  const mx=dx*.52,my=11+dy*.52;
  g.fillStyle=shade;g.beginPath();g.moveTo(0,11);g.quadraticCurveTo(mx+nx*3,my+ny*3,x,y);
  g.quadraticCurveTo(mx+nx*7,my+ny*7,0,11);g.fill();
  line(0,11,x*.94,11+dy*.94,vein,.85);
  for(const t of [.40,.64]){
   const reach=(1-t)*7;
   line(t*dx,11+t*dy,(t+.14)*dx-nx*reach,11+(t+.14)*dy-ny*reach,vein,.55);
  }
 }
 g.restore();
}
function beachObject(ctx,p,type,coastX){
 if(type===0){scatterShells(ctx,p,coastX);return}
 const {g,bet,path,line,oval}=ctx;const y=bet(320,502),x=coastX(y)-106;ctx.subject(x,y,74);
 g.save();g.translate(x,y);g.rotate(bet(-.2,.2));
 if(type===1){path([[-66,8],[-33,-1],[-43,-20],[-31,-13],[-20,-3],[27,-10],[62,-29],[52,-14],[71,-16],[39,-5],[-5,2],[-57,16]],p.leaves[0]);line(-52,9,33,-6,p.vein,2)}
 if(type===2){
  const ink=p.leaves[0],breast=mix(ink,p.vein,.48),wing=mix(ink,p.water[0],.62);
  for(const [dx,dy,scale,tilt] of [[-33,0,1,-.09],[3,26,.91,.04],[41,-3,.84,-.05]]){
   g.save();g.translate(dx,dy);g.scale(scale,scale);
   line(1,2,-1,13,p.line,1.25);line(4,1,7,12,p.line,1.25);
   g.rotate(tilt);g.fillStyle=ink;g.beginPath();
   g.moveTo(-16,2);g.quadraticCurveTo(-9,-5,0,-4);
   g.quadraticCurveTo(5,-4,6,-8);g.quadraticCurveTo(10,-12,13,-8);
   g.lineTo(22,-7.8);g.lineTo(12,-6);g.quadraticCurveTo(11,1,5,4);
   g.quadraticCurveTo(-2,8,-10,3);g.closePath();g.fill();
   g.fillStyle=breast;g.beginPath();g.moveTo(10,-4);
   g.quadraticCurveTo(8,3,1,4);g.quadraticCurveTo(7,5,10,-1);g.fill();
   g.fillStyle=wing;g.beginPath();g.moveTo(4,-2);
   g.quadraticCurveTo(-1,-6,-7,-3);g.lineTo(-16,1);
   g.quadraticCurveTo(-8,.7,-4,1.2);g.quadraticCurveTo(1,1.6,4,-2);g.fill();
   g.restore();
  }
 }
 g.restore()
}
function random(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TAU=2*Math.PI;
function scene(g,seed,draw){const r=random(seed),bet=(a,b)=>a+(b-a)*r(),pick=a=>a[Math.floor(r()*a.length)];
function path(points,col,stroke=false,w=1){g.beginPath();for(let j=0;j<points.length;j++)j?g.lineTo(...points[j]):g.moveTo(...points[j]);if(stroke){g.strokeStyle=col;g.lineWidth=w;g.stroke()}else{g.closePath();g.fillStyle=col;g.fill()}}
function oval(x,y,rx,ry,col,rot=0){g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,rot,0,TAU);g.fill()}
function line(x,y,X,Y,col,w=1){path([[x,y],[X,Y]],col,true,w)}
function fill(col){g.fillStyle=col;g.fillRect(0,0,W,H)}
function gradient(x,y,X,Y,stops){let f=g.createLinearGradient(x,y,X,Y);stops.forEach((s,i)=>f.addColorStop(i/(stops.length-1),s));return f}
function leaf(x,y,len,width,angle,col){g.save();g.translate(x,y);g.rotate(angle);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(len*.27,-width,len*.79,-width*.35,len,0);g.bezierCurveTo(len*.47,width*.49,len*.13,width*.62,0,0);g.fillStyle=col;g.fill();g.restore()}
draw({g,r,bet,pick,path,oval,line,fill,gradient,leaf,seed});
g.fillStyle=g.createPattern(paper,'repeat');g.fillRect(0,0,W,H);}
const paper=createCanvas(164,139),paperCtx=paper.getContext('2d'),paperImage=paperCtx.createImageData(164,139);
const grain=random(1939);
for(let i=0;i<paperImage.data.length;i+=4){
 const bright=grain()>.5?255:0;paperImage.data[i]=paperImage.data[i+1]=paperImage.data[i+2]=bright;paperImage.data[i+3]=Math.round(grain()*18)
}
paperCtx.putImageData(paperImage,0,0);
function pond(ctx,p,v,type){
const {g,r,bet,pick,path,oval,line,fill,gradient,leaf}=ctx;surface(g,p,v);

waterMarks(g,ctx.tx,p);g.save();g.globalAlpha=.18;for(let i=0;i<4100;i++){const x=bet(0,W),y=bet(0,H);line(x,y,x+bet(2,27),y+bet(-1,1),p.vein+'35',bet(.5,1.7))}
g.restore();
const waterRandom=random(ctx.seed^0x9f307),surfaceRatio=y=>.24+.14*Math.max(0,Math.min(1,y/H));
const glint=mix(p.water[2],p.petal[1],.34), shadow=p.water[0];
// Reflected sky stretches into broken horizontal shapes over the darker water.
const reflection=random(ctx.seed^0x147ab);
g.save();
for(let group=0;group<14;group++){
 const cx=reflection()*W,cy=reflection()*H,breadth=75+reflection()*76;
 for(let row=0;row<7;row++){
  const x=cx+(reflection()-.5)*breadth,y=cy+row*(2.8+reflection()*2.4);
  const len=(.25+reflection()*.88)*breadth,thick=1+reflection()*2.7;
  g.fillStyle=row%4===0?shadow:glint;g.globalAlpha=.10+reflection()*.14;
  g.beginPath();g.moveTo(x-len*.5,y);
  g.bezierCurveTo(x-len*.26,y-thick*1.6,x+len*.22,y+thick*.5,x+len*.5,y-thick*.55);
  g.quadraticCurveTo(x+len*.05,y+thick,x-len*.5,y);g.fill();
 }
}
g.restore();
// Discontinuous, shallow wavelets share a direction and leave open water between patches.
g.save();g.lineCap='round';
for(let patch=0;patch<29;patch++){
 const x=waterRandom()*W,y=waterRandom()*H,span=38+waterRandom()*94;
 for(let j=0;j<14;j++){
  const xx=x+(waterRandom()+waterRandom()-1)*span,yy=y+(waterRandom()+waterRandom()-1)*16;
  const length=(4+waterRandom()**2*37)*(.65+yy/H*.55);
  g.globalAlpha=.11+waterRandom()*.24;g.strokeStyle=j%4?glint:shadow;g.lineWidth=.55+waterRandom()*.83;
  g.beginPath();g.moveTo(xx,yy);g.quadraticCurveTo(xx+length*.44,yy-1.4,xx+length,yy-.3);g.stroke();
 }
}
g.restore();
function ripple(x,y,s,ratio=surfaceRatio(y),stem=false){
 g.save();
 for(let ring=1;ring<=3;ring++){
  const radius=s*ring,phase=bet(0,.45),gap=bet(0,.7);
  const start=waterRandom()*TAU;
  g.strokeStyle=glint;g.lineCap='round';
  for(let part=0;part<3;part++){
   const a=start+part*TAU/3+phase,arc=.45+waterRandom()*.87+gap*.17;
   g.beginPath();g.ellipse(x,y,radius,radius*ratio,0,a,a+arc);
   g.globalAlpha=((stem?.90:.65)-ring*.08)*(.68+waterRandom()*.32);g.lineWidth=.87+(4-ring)*.24;g.stroke();
  }
 }
 g.restore();
}
for(let i=0;i<25;i++)ripple(bet(0,W),bet(0,H),bet(5,17));
function pad(x,y,s,tilt,colors){x+=bet(-64,64);y+=bet(-40,40);s*=bet(.77,1.17);g.save();g.translate(x,y);g.scale(1,surfaceRatio(y));g.rotate(tilt);let phase=bet(0,6),notch=bet(.45,2.1),gap=bet(.095,.21);const rad=a=>s*(1+.048*Math.sin(a*6+phase)+.023*Math.sin(a*13+phase));let pts=[[0,0]];for(let j=0;j<=180;j++){let a=notch+gap+j/180*(TAU-gap*2);pts.push([Math.cos(a)*rad(a),Math.sin(a)*rad(a)])}g.save();g.translate(2,7);path(pts,p.water[0]+'68');g.restore();path(pts,colors[0]);g.save();g.clip();padFinish(g,ctx.tx,p,s);g.globalAlpha=ctx.tx.key==='dry'?.66:.35;for(let j=0;j<23;j++){let a=notch+gap+j*(TAU-gap*2)/22,rv=rad(a),bend=.055*Math.sin(j);let curve=[];for(let k=0;k<=10;k++){let t=k/10,ang=a+bend*Math.sin(t*Math.PI);curve.push([t*rv*Math.cos(ang),t*rv*Math.sin(ang)])}path(curve,colors[1],true,j%3?1.2:2.5);for(let k=0;k<4;k++){let t=.3+.15*k;line(t*rv*Math.cos(a),t*rv*Math.sin(a),(t+.16)*rv*Math.cos(a+.09),(t+.16)*rv*Math.sin(a+.09),colors[1],.7)}}for(let k=0;k<1700;k++){let px=bet(-s,s),py=bet(-s,s);line(px,py,px+bet(.4,4),py-1,'#f4e4aa27',1)}g.restore();oval(0,0,s*.033,s*.025,colors[1]);g.restore()}
pad(1040,90,144,-.17,[p.leaves[0],p.vein]);pad(540,-20,135,.15,[p.leaves[1],p.vein]);pad(112,237,168,-.21,[p.leaves[2],p.vein]);pad(286,720,249,-.15,[p.leaves[0],p.vein]);pad(-35,650,251,.29,[p.leaves[1],p.vein]);pad(959,661,180,-.31,[p.leaves[0],p.vein]);
// Local coordinates use the point where the stem meets the blossom as the origin.
function flower(x,y,size,bud,sideView=false){
 ctx.subject(x,y,size*(bud?45:118));
 g.save();g.translate(x,y);g.scale(size,size);
 g.strokeStyle=p.stem;g.lineWidth=4.2;g.beginPath();g.moveTo(0,1);
 g.bezierCurveTo(8,43,26,118,16,174);g.stroke();
 const ratio=surfaceRatio(y+size*175);
 g.save();g.globalAlpha=.30;g.strokeStyle=mix(p.stem,p.water[1],.48);g.lineWidth=2.2;
 for(let j=0;j<8;j++){
  const yy=177+j*2.8,xx=16+Math.sin(j*1.9)*2;
  g.beginPath();g.moveTo(xx-1.3-j*.13,yy);g.lineTo(xx+2+j*.23,yy);g.stroke();
 }
 g.restore();ripple(16,175,17,ratio,true);
 g.rotate(bud?-.14:sideView?-.20:.06);
 if(sideView)g.scale(.82,1.06);
 const blush=p.petal[0],ivory=mix(p.petal[1],'#fff7e6',.48);
 const baseInk=mix(p.line,blush,.42), tipInk=mix(blush,p.line,.16);
 // Each plate has its own silhouette and two distinct points of attachment.
 let plateNumber=0;const litSide=ctx.tx.r()<.5?-1:1;
 function plate(points,depth,fold=false){
  plateNumber++;
  const [bx,by,ax,ay,lx,ly,tx,ty,rx,ry,cx,cy,ex,ey]=points;
  const baseX=(bx+ex)/2,baseY=(by+ey)/2;
  g.beginPath();g.moveTo(bx,by);g.bezierCurveTo(ax,ay,lx,ly,tx,ty);
  g.bezierCurveTo(rx,ry,cx,cy,ex,ey);g.quadraticCurveTo(baseX+1,baseY+3,bx,by);g.closePath();
  const wash=g.createLinearGradient(baseX,baseY,tx,ty);
  wash.addColorStop(0,mix(baseInk,blush,.50+depth*.32));wash.addColorStop(.43,mix(blush,ivory,.37+depth*.48));
  wash.addColorStop(.79,mix(blush,ivory,.52+depth*.39));wash.addColorStop(1,mix(blush,ivory,.16+depth*.27));
  g.fillStyle=wash;g.fill();g.strokeStyle=mix(baseInk,ivory,.35)+'a8';g.lineWidth=.68;g.stroke();
  g.save();g.clip();
  // The fine veins follow the petal's cup. They fade before the colored tip.
  const silk=ctx.tx.key==='silk' && (bud?plateNumber%2===1:fold && (litSide*tx>0 || plateNumber%3===0));
  const variation=ctx.tx.r()*.1;
  if(!silk){
   const tint=g.createRadialGradient(tx,ty,0,tx,ty,Math.max(9,Math.hypot(tx-baseX,ty-baseY)*(.34+variation)));
   tint.addColorStop(0,blush+'a0');tint.addColorStop(.55,blush+'37');tint.addColorStop(1,blush+'00');
   g.fillStyle=tint;g.fillRect(-140,-155,280,186);
  }
  for(const t of silk?[.21+variation,.51,.77-variation]:[.49]){
   const u=1-t;
   g.beginPath();g.moveTo(baseX+(t-.5)*6,baseY-1);
   g.bezierCurveTo(ax*u+cx*t,ay*u+cy*t,lx*u+rx*t,ly*u+ry*t,tx,ty);
   g.strokeStyle=tipInk+(silk?'91':'25');g.lineWidth=silk?1.35:.62;g.stroke();
  }
  if(fold){
   g.beginPath();g.moveTo(tx,ty);g.bezierCurveTo(rx,ry,cx,cy,ex,ey);
   g.quadraticCurveTo((tx+cx)*.5+3,(ty+cy)*.5+5,tx,ty);
   g.fillStyle=ivory+'55';g.fill();
  }
  g.restore();
 }
 if(bud){
  plate([-4,0,-37,-24,-25,-69,3,-104,5,-84,32,-37,7,-1],.38);
  plate([-2,0,-23,-19,-19,-55,1,-93,6,-72,17,-32,5,-2],.88,true);
  plate([-8,-3,-24,-26,-26,-48,-17,-69,-16,-46,2,-39,4,-4],.60,true);
  plate([1,-2,-4,-24,18,-43,19,-69,27,-43,18,-12,4,-1],.56);
  g.fillStyle=mix(p.leaves[1],blush,.36);g.beginPath();g.moveTo(-1,3);
  g.bezierCurveTo(-12,-1,-20,-18,-19,-31);g.quadraticCurveTo(-8,-18,1,-8);
  g.quadraticCurveTo(11,-21,17,-29);g.quadraticCurveTo(14,-7,2,3);g.fill();
 }else{
  // The cupped base connects the petals beneath the receptacle.
  g.beginPath();g.moveTo(-69,-51);g.bezierCurveTo(-46,-57,40,-57,75,-50);
  g.bezierCurveTo(52,-19,22,-4,0,-1);g.bezierCurveTo(-32,-6,-55,-27,-69,-51);
  g.fillStyle=mix(blush,baseInk,.38);g.fill();
  // Back petals rise behind the seed head; the two widest petals turn out sideways.
  plate([-10,-30,-43,-46,-56,-82,-39,-97,-28,-90,9,-71,2,-32],.38);
  plate([2,-32,-22,-59,-12,-98,11,-111,14,-94,48,-76,16,-33],.51,true);
  plate([13,-32,3,-60,39,-76,62,-88,70,-60,50,-32,25,-28],.36);
  plate([-20,-24,-61,-33,-77,-57,-88,-68,-66,-77,-32,-76,-5,-32],.52,true);
  plate([24,-25,31,-54,78,-69,96,-66,89,-43,68,-20,38,-22],.67);
  plate([-14,-22,-36,-41,-47,-58,-52,-83,-29,-71,-13,-58,3,-33],.77);
  plate([2,-28,-6,-49,-1,-70,15,-90,16,-66,28,-52,17,-33],.82,true);
  plate([17,-25,27,-46,45,-52,58,-69,58,-44,39,-26,23,-20],.70);
  // Short stamens and a foreshortened receptacle remain visible in the open cup.
  const gold=mix('#d8a63b',p.petal[1],.32),goldLight=mix(gold,'#fff3aa',.64);
  for(let j=0;j<27;j++){
   const a=j/27*TAU,rx=6+Math.cos(a)*19,ry=-34+Math.sin(a)*5;
   const hx=rx+Math.cos(a)*6,hy=ry-5-3*(.5+.5*Math.cos(j*2.4));
   line(rx,ry,hx,hy,gold,1.15);oval(hx,hy,1.45,2.05,goldLight,.33*Math.cos(a));
  }
  oval(5,-39,10.5,4.5,gold);oval(4,-40.6,9,3,goldLight);
  for(const [xx,yy] of [[0,-41],[5,-42],[9,-40],[4,-39]])oval(xx,yy,.84,.62,baseInk);
  // Low, curled outer petals cross the front lip of the cup.
  plate([-8,-3,-43,-7,-75,-28,-111,-42,-85,-61,-55,-43,-14,-24],.71,true);
  plate([8,-6,31,-25,63,-32,102,-49,90,-23,54,-5,18,-2],.86,true);
  plate([-3,-2,-27,2,-58,-13,-70,-38,-49,-41,-24,-43,3,-22],.98,true);
  plate([2,-1,20,-3,43,-13,61,-34,42,-30,26,-38,11,-28],.92);
  plate([-2,-1,-25,-2,-36,-13,-37,-29,-13,-36,11,-24,8,-5],.88);
 }
 g.restore()
}
const fx=bet(565,710),fy=bet(301,388);flower(fx,fy,bet(.88,1.13),type===1);
if(type===2)flower(fx-155,fy+bet(62,88),.73,false,true);
}
function bamboo(ctx,p,v,type){
const {g,r,bet,pick,path,oval,line,fill,gradient,leaf}=ctx;
const ink={c0:p.water[0],c1:p.leaves[0],c2:p.leaves[0],c3:p.leaves[0],c4:p.leaves[0],c5:p.leaves[1],c6:p.leaves[2],c7:p.leaves[1],c8:(p.water[0])+'28',c9:(p.water[0])+'29',c10:mix(p.water[1],p.leaves[2],.45),c11:p.leaves[2],c12:mix(p.water[1],p.leaves[2],.45),c13:p.leaves[2],c14:p.vein,c15:mix(p.water[2],p.vein,.25),c16:mix(p.water[2],p.vein,.25),c17:mix(p.water[2],p.petal[1],.4),c18:(mix(p.water[2],p.petal[1],.4))+'ac',c19:(mix(p.water[2],p.vein,.25))+'00'};

const van=bet(445,698);surface(g,p,v,van);
g.beginPath();g.moveTo(van,385);g.bezierCurveTo(van+37,431,van+69,465,van+8,531);g.bezierCurveTo(van-66,613,698,661,808,800);g.lineTo(250,800);g.bezierCurveTo(400,675,467,636,van-43,539);g.bezierCurveTo(van+20,464,van+13,431,van,385);g.fillStyle=gradient(0,388,0,800,[ink.c19,ink.c18,ink.c17]);g.fill();
for(let k=0;k<2400;k++){let y=bet(386,800),x=bet(0,W);line(x,y,x+bet(2,12),y+bet(-1,2),ink.c9,1)}
for(let layer=0;layer<3;layer++){const length=[101,50,24][layer];for(let i=0;i<length;i++){
let sx=bet(-100,1200),base=bet(460+layer*77,585+layer*125);if(Math.abs(sx-van)<45+layer*37)continue;let lean=(sx-van)*bet(.13,.42)+bet(-20,20),top=sx+lean,th=bet(3+layer*3,7+layer*7);
oval(sx+th*.9,base+1,th*1.8,th*.22,ink.c8,-.05);const palette=[[ink.c15,ink.c16,ink.c12],[ink.c10,ink.c13,ink.c7],[ink.c5,ink.c11,ink.c2]][layer];path([[sx-th/2,base],[top-th*.31,-15],[top+th*.3,-15],[sx+th/2,base]],palette[0]);const pos=y=>sx+lean*(base-y)/(base+15);
line(sx-th*.27,base,top-th*.15,-15,palette[1],th*.14);
let lower=base;for(let y=base-bet(16,89);y>0;y-=bet(57,98)){let x=pos(y);if(layer===2)culmFinish(g,ctx.tx,p,pos(lower-4),lower-4,pos(y+4),y+4,th*.75);lower=y;line(x-th*.52,y,x+th*.5,y-1,palette[2],1.2+layer*.45);if(r()<.23&&layer>0){let sign=r()<.5?-1:1,span=bet(21,70),Y=y-bet(25,53);line(x,y,x+sign*span,Y,palette[2],1.3);for(let j=1;j<=6;j++){let t=j/6;leaf(x+sign*span*t,y+(Y-y)*t,bet(13,31),bet(2,5),sign>0?bet(-.85,.6):bet(2.5,4),palette[0])}}}}}
for(const [sx,lean,w] of [[52,-91,46],[177,-126,26],[1001,120,31],[1094,158,50]]){let base=855,top=sx+lean;path([[sx-w/2,base],[top-w*.35,-10],[top+w*.35,-10],[sx+w/2,base]],ink.c1);line(sx-w*.24,base,top-w*.16,-10,ink.c6,3);let lower=base;for(let y=795;y>0;y-=bet(93,135)){let x=sx+lean*(base-y)/base;culmFinish(g,ctx.tx,p,sx+lean*(base-lower)/base,lower-5,x,y+5,w*.76);lower=y;line(x-w*.46,y,x+w*.46,y-2,ink.c14,3);line(x-w*.46,y+4,x+w*.45,y+3,ink.c0,2)}}
for(let j=0;j<13;j++){let right=j%2,x=right?bet(930,1150):bet(-70,184),y=bet(-65,280),dx=(right?-1:1)*bet(75,216),dy=bet(-45,35);line(x,y,x+dx,y+dy,ink.c3,2);for(let k=0;k<11;k++){let t=.16+.08*k;leaf(x+dx*t,y+dy*t,bet(27,64),bet(4,9),(right?Math.PI:0)+(k%2?.7:-.7)*bet(.48,1.2),ink.c4)}}
trailObject(ctx,p,type,van);
}
function garden(ctx,p,v,type){
const {g,r,bet,pick,path,oval,line,fill,gradient,leaf}=ctx;
const ink={c0:(p.leaves[0])+'3c',c1:p.leaves[0],c2:p.leaves[0],c3:p.leaves[1],c4:p.leaves[1],c5:p.leaves[2],c6:p.leaves[2],c7:mix('#d6cbb4',p.water[0],.29),c8:(p.leaves[2])+'75',c9:p.vein,c10:p.vein,c11:(mix('#d6cbb4',p.water[0],.29))+'85',c12:mix('#d6cbb4',p.water[0],.29),c13:(mix('#fff4d9',p.water[2],.1))+'45',c15:mix('#fff4d9',p.water[2],.1)};

const sand={water:p.water.map(c=>mix('#e8dfca',c,.29))};surface(g,sand,v,undefined,'sand');
sandFinish(g,ctx.tx,p);const groups=[[bet(160,335),bet(178,315)],[bet(676,813),bet(480,590)]];
const rocks=[],peaks=[];
for(const [x,y] of groups){const s=bet(74,126),h=s*bet(.6,.81);rocks.push([x,y,s,h,bet(-.65,.33)]);peaks.push([x,y,s*1.3,h*1.28]);if(r()>.17)rocks.push([x+s*.87,y+h*.74,s*.4,h*.51,bet(-.5,.8)])}
for(let row=-8;row<98;row++){let y=row*10.9;let pts=[];for(let x=-4;x<=1106;x+=4){let yy=y+14*Math.sin(x/280+y/223)+.018*x;for(const [cx,cy,wx,wy] of peaks){let d=y-cy;yy+=Math.tanh(d/17)*wy*Math.exp(-Math.abs(d)/124)*Math.exp(-Math.pow((x-cx)/wx,2))}pts.push([x,yy])}path(pts,ink.c12,true,2);path(pts.map(([x,y])=>[x,y+2.1]),ink.c15,true,1.7)}
// All rake marks belong to the sand plane, including rings around smaller stones.
for(const [x,y,w,h,rotation] of rocks){
 g.save();g.translate(x,y);g.rotate(rotation);
 g.strokeStyle=ink.c11;g.lineWidth=2.1;
 for(let ring=5;ring>0;ring--){
  g.beginPath();g.ellipse(0,0,w+ring*8.3,h+ring*7.1,0,0,TAU);g.stroke()
 }
 g.restore()
}
for(const [x,y,w,h,rot] of rocks){
 g.save();g.translate(x,y);g.rotate(rot);
let phase=bet(0,6);const shape=[];for(let i=0;i<80;i++){let a=i/80*TAU,rad=1+.056*Math.cos(3*a+phase)+.035*Math.sin(5*a);shape.push([Math.cos(a)*w*rad,Math.sin(a)*h*rad])}
g.save();g.translate(7,10);path(shape,ink.c7);g.restore();path(shape,pick([ink.c2,ink.c3,ink.c4]));g.save();g.clip();
path([[-w*1.2,-h],[-w*.1,-h*1.2],[w*.9,-h*.6],[w*.55,-h*.1],[w*.1,-h*.21],[-w*.32,h*.14],[-w*.76,h*.07]],ink.c5);path([[-w*.76,h*.07],[-w*.32,h*.14],[w*.1,-h*.21],[w*.55,-h*.1],[w*.84,h*.58],[w*.55,h],[-w*.7,h]],ink.c1);
for(let i=0;i<w*37;i++){let xx=bet(-w,w),yy=bet(-h,h);line(xx,yy,xx+bet(1,4),yy-bet(0,2),pick([ink.c13,ink.c0,ink.c8]),bet(.6,1.6))}
rockFinish(g,ctx.tx,p,w,h);g.globalAlpha=.08;for(let i=0;i<410;i++){const a=bet(2.4,4.9),rr=bet(.73,1.07);oval(Math.cos(a)*w*rr,Math.sin(a)*h*rr,bet(1,4),bet(.7,2.6),pick([ink.c10,ink.c6,ink.c9]))}
g.restore();g.restore()}
g.save();g.translate(bet(475,595),bet(342,432));g.rotate(bet(-.69,.57));ctx.subject(0,0,type===1?68:48);gardenObject(ctx,p,type);g.restore()
}
function coast(ctx,p,v,type){
const {g,r,bet,pick,path,oval,line,fill,gradient,leaf}=ctx;
const ink={c0:(p.leaves[0])+'4d',c1:p.leaves[0],c2:p.leaves[1],c3:p.leaves[0],c4:p.leaves[2],c5:(mix('#c9b49d',p.water[0],.3))+'45',c6:(p.vein)+'6b',c7:mix('#c9b49d',p.water[0],.3),c8:(p.vein)+'b3',c9:(p.leaves[2])+'60',c10:mix('#fff6dd',p.water[2],.24),c11:(p.vein)+'78',c12:mix('#ead5ad',p.petal[1],.32),c13:(mix('#fff6dd',p.water[2],.24))+'40',c14:(mix('#fff6dd',p.water[2],.24))+'be',c15:(mix('#fff6dd',p.water[2],.24))+'ca',c16:mix('#fff6dd',p.water[2],.24)};

const shift=bet(-42,55),phase=bet(-.55,.7),amp=bet(91,156);
const cur=y=>420+shift+amp*Math.sin(y/185+.7+phase)-.23*y+48*Math.sin(y/89-.3+phase)+12*Math.sin(y/43);
const [deep,mid,shallow]=lightAt(p,v),reach=590+Math.cos(v.angle*Math.PI/180)*135;
const sea=g.createLinearGradient(0,0,reach,0);sea.addColorStop(0,shallow);sea.addColorStop(v.mid,mid);sea.addColorStop(1,deep);
for(let y=0;y<H;y+=2){g.save();g.translate(cur(y),y);g.fillStyle=sea;g.fillRect(-W,0,W*2,2);g.restore()}
reflectedLight(g,W,H,p,v,.70,.54,'coast');
waterMarks(g,ctx.tx,p,{shore:cur});const inner=[];for(let y=-15;y<=820;y+=3)inner.push([cur(y),y]);path([[-20,-15],...inner,[-20,820]],ink.c12);g.save();g.clip();sandFinish(g,ctx.tx,p);g.restore();
for(let i=0;i<11000;i++){let x=bet(0,W),y=bet(0,H);if(x<cur(y)){line(x,y,x+bet(1,3),y+1,ink.c5,.8);continue}line(x,y,x+bet(1,10),y-bet(.4,3),ink.c13,1)}
const waves=random(ctx.seed^0x347af);
const bearing=(waves()-.5)*.72, swellPhase=waves()*TAU;
const offshore=y=>cur(H*.5)+(y-H*.5)*bearing+52*Math.sin(y/250+swellPhase);
// In shallow water the fronts turn towards the beach. Farther out each swell
// keeps more of its incoming bearing and peels away along its own curved face.
function waveFront(distance){
 const phase=waves()*TAU, period=80+waves()*103, tilt=(waves()-.5)*.43;
 const turn=1-Math.exp(-distance/320);
 const bow=(32+waves()*80)*turn;
 const centre=H*(.18+waves()*.66), headWidth=75+period*.31;
 return y=>{
  const near=cur(y);
  const face=near+(offshore(y)-near)*turn*.83+distance;
  const head=(y-centre)/headWidth;
  return face+turn*(y-centre)*tilt+bow*(Math.sin((y-centre)/period+phase)-1.15*Math.exp(-head*head))
   +(.7+5*turn)*Math.sin(y/23+phase+distance/39);
 };
}
g.save();
g.beginPath();g.moveTo(inner[0][0],inner[0][1]);
for(const [x,y] of inner)g.lineTo(x,y);
g.lineTo(W+10,820);g.lineTo(W+10,-15);g.closePath();g.clip();
for(let offset=2;offset<570;offset+=bet(9,16)){
 const front=waveFront(offset);
 const color=offset<20?ink.c7:pick([ink.c6,ink.c0,ink.c11]),weight=bet(.85,2.1);
 // Short, narrow cuts suggest surface motion between the breaking crests.
 let start=-120+waves()*125;
 while(start<H){
  const length=18+waves()**2*99+(offset/570)*48,end=start+length;
  const pts=[];
  for(let y=start;y<end;y+=3)pts.push([front(y),y]);
  pts.push([front(end),end]);
  for(let y=end;y>=start;y-=3)pts.push([front(y)+weight*Math.sin(Math.PI*(y-start)/length),y]);
  path(pts,color);
  start=end+35+waves()*105+offset*.12;
 }
}
let offset=6;
for(let band=0;band<4;band++){
 if(band)offset+=61+band*16+waves()*55;
 const front=waveFront(offset),phase=waves()*TAU;
 const peel=waves()<.5?-1:1,spacing=95+waves()*125;
 const strongest=60+waves()*(H-120),radius=75+waves()*105;
 const baseWidth=band===0?8.5:7.8;
 const strengthAt=y=>{
  const peak=Math.exp(-((y-strongest)**2)/(radius*radius));
  const envelope=.5+.5*Math.cos((y-strongest)/spacing+phase);
  return band===0?.55+.45*envelope:Math.max(0,Math.min(1,peak+.83*envelope-.13));
 };
 const lip=y=>front(y)+2.8*Math.sin(y/5.6+phase)+4.2*Math.sin(y/15+phase);
 const edge=[],back=[];
 for(let y=-10;y<=822;y+=2){
  const x=lip(y),strength=strengthAt(y);
  edge.push([x,y]);back.push([x+baseWidth*strength*(1+.30*Math.sin(y/8+phase)),y]);
 }
 path(edge.concat(back.reverse()),ink.c16);
 // A broken backwash arc branches away from the lip and folds back into the foam.
 const branch=[],cut=[];
 for(let i=0;i<=72;i++){
  const t=i/72,y=strongest+peel*(t-.48)*radius*2.1;
  const arch=Math.sin(Math.PI*t),x=lip(y)+(13+baseWidth*2.4)*arch**1.4;
  branch.push([x,y]);cut.push([x+3.3*arch**.65,y]);
 }
 path(branch.concat(cut.reverse()),ink.c14);
 // Smaller trails of foam leave the bright lip in the direction of the break.
 for(let k=0;k<(band===0?4200:2400);k++){
  const y=bet(0,H),strength=strengthAt(y),spread=(4+30*strength)*r()**1.8;
  const x=lip(y)+spread,rx=bet(.5,2.4),ry=bet(.45,1.55),color=pick([ink.c15,ink.c8,ink.c14]);
  if(k%13/13<strength)oval(x,y+peel*spread*.4,rx,ry,color);
 }
}
g.restore();
const stonePalette=p;function crag(x,y,w,h){const p=[[-.95,-.05],[-.72,-.66],[-.19,-1],[.38,-.72],[.87,-.36],[1,.31],[.32,.67],[-.35,1],[-.83,.55]].map(([a,b])=>[x+a*w,y+b*h]);g.save();g.translate(4,6);path(p,ink.c3);g.restore();path(p,ink.c1);path([p[0],p[1],p[2],p[3],[x+.06*w,y-.04*h],[x-.46*w,y+.28*h]],ink.c4);path([p[3],p[4],p[5],p[6],[x+.06*w,y-.04*h]],ink.c2);
g.save();g.beginPath();p.forEach(([xx,yy],i)=>i?g.lineTo(xx,yy):g.moveTo(xx,yy));g.closePath();g.clip();g.translate(x,y);rockFinish(g,ctx.tx,stonePalette,w,h);g.restore();for(let j=0;j<105;j++){let u=bet(-.48,.48)*w,v=bet(-.45,.42)*h;line(x+u,y+v,x+u+bet(.8,3),y+v-1,ink.c9,1)}}
for(const y of [bet(115,225),bet(630,737)]){let x=Math.max(30,cur(y)-bet(60,180)),s=bet(42,89);crag(x,y,s,s*.62);if(r()<.8)crag(x+s*.95,y+bet(25,43),s*.39,s*.28)}
beachObject(ctx,p,type,cur)
}
function noise(t,seed){const f=x=>{const n=Math.sin(x*127.1+seed*311.7)*43758.5453;return n-Math.floor(n)};const s=Math.floor(t),a=t-s;return f(s)+(f(s+1)-f(s))*a*a*(3-2*a)}
function ridge(x,layer){const a=[[252,105,132,4],[290,130,106,15],[354,152,139,2],[409,153,122,30]][layer];return a[0]+a[1]*(.5-noise(x/a[2]*.46,a[3]))+57*(.5-noise(x/79,a[3]+1))+19*(.5-noise(x/26,a[3]+3))+6*(.5-noise(x/7,a[3]+9))}
function lake(ctx,colors,v,type){
const {g:c,bet}=ctx;const W=1000,H=780,seed=Math.floor(bet(1,999999)),night=v.mode===1;
const [dark,mid,pale]=lightAt(colors,v);
const p={sky:[mid,pale,mix(pale,colors.petal[1],.2)],disc:night?colors.petal[1]:colors.petal[0],ridge:[.19,.37,.6,.82].map(t=>mix(pale,colors.leaves[0],t)),water:[mix(pale,mid,.25),mid,dark],ink:dark,tree:mix(dark,colors.leaves[0],.55),near:colors.leaves[0],light:pale};
const rng=random;let rnd=rng(seed);c.save();c.scale(1.1,800/780);

function gradient(y,h,colors){const g=c.createLinearGradient(0,y,0,y+h);colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));return g}
function poly(points,color){c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
function line(x,y,X,Y,color,w){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
c.fillStyle=gradient(0,475,p.sky);c.fillRect(0,0,W,H);
const sunX=500+300*Math.cos(v.angle*Math.PI/180),sunY=bet(95,170),sunR=bet(35,55);c.fillStyle=p.disc;c.beginPath();c.arc(sunX,sunY,sunR,0,Math.PI*2);c.fill();
// Flat horizontal cloud banks are printed as translucent veils.
for(let i=0;i<(night?12:32);i++){let x=rnd()*1200-150,y=50+rnd()*260,w=40+rnd()*300;c.globalAlpha=.07+rnd()*.08;c.fillStyle=p.light;c.beginPath();c.ellipse(x,y,w,1+rnd()*3,0,0,7);c.fill()}c.globalAlpha=1;
for(let layer=0;layer<4;layer++){let pts=[[0,505]];for(let x=0;x<=W;x+=2)pts.push([x,ridge(x+seed%380,layer)]);pts.push([W,505]);poly(pts,p.ridge[layer]);
 c.save();c.clip();rnd=rng(190+layer);for(let i=0;i<2400;i++){let x=rnd()*W,y=ridge(x+seed%380,layer)+2+rnd()*99;const slope=(ridge(x+3,layer)-ridge(x-3,layer))/6;c.globalAlpha=.05+rnd()*.1;line(x,y,x+1.8+slope*2,y+2+rnd()*5,p.ink,.7+rnd())}c.restore();
}
const shore=x=>472+5*Math.sin(x/164)+6*noise(x/58,5);let pts=[[0,H]];for(let x=0;x<=W;x+=3)pts.push([x,shore(x)]);pts.push([W,shore(W)],[W,H]);poly(pts,gradient(465,315,p.water));
c.save();c.clip();c.translate(0,465);reflectedLight(c,W,H-465,colors,v,sunX/W,.49,'lake');c.restore();
waterMarks(c,ctx.tx,colors,{width:W,top:488,bottom:H,sun:sunX});
// Glints and broken ink strokes narrow toward the far bank.
rnd=rng(night?331:813);
for(let i=0;i<7600;i++){const x=rnd()*W,y=474+rnd()*306;if(y<shore(x))continue;const d=(y-470)/310,w=(1+rnd()*17)*(d+.18);c.globalAlpha=(.06+rnd()*.27)*(ctx.tx.key==='quiet'?.21:.62);line(x,y,x+w,y+(rnd()-.5)*.7,i%4?p.light:p.ink,.4+d*.9)}
for(let i=0;i<730;i++){const d=rnd(),y=481+d*289,spread=(night?10:25)+d*59,x=sunX+(rnd()+rnd()+rnd()-1.5)*spread;c.globalAlpha=.13+rnd()*.48;line(x,y,x+2+d*rnd()*14,y,p.disc,.65+rnd()*1.2)}c.globalAlpha=1;
function pine(x,y,s,seed){let r=rng(seed);line(x,y-2,x,y-s,p.tree,Math.max(1,s*.025));for(let j=0;j<10;j++){const frac=(j+1)/11,cy=y-s+s*frac*.84,w=s*.27*frac*(.82+r()*.22);poly([[x,cy-s*.19],[x+w*.52,cy-s*.05],[x+w,cy+s*(r()*.04)],[x+w*.2,cy+s*.012],[x,cy+s*.035],[x-w*.58,cy+s*.02],[x-w,cy+s*.008],[x-w*.35,cy-s*.075]],p.tree)}}
function island(x,l,y,height,seed){let r=rng(seed);const yy=t=>y-Math.pow(Math.sin(Math.PI*t),.8)*height*(.58+.52*noise(t*11,seed));let ps=[];for(let j=0;j<=100;j++)ps.push([x+l*j/100,yy(j/100)]);ps.push([x+l,y+1],[x,y+1]);poly(ps,p.tree);for(let i=0;i<Math.floor(l/3.5);i++){const t=r(),sz=(10+r()*36)*Math.pow(Math.sin(Math.PI*t),.8);pine(x+t*l,yy(t)+1,sz,i+seed)}for(let i=0;i<130;i++){let t=r(),dy=r()*Math.sin(Math.PI*t)*14;c.globalAlpha=.24*(1-dy/22);line(x+t*l,y+4+dy,x+t*l+2+r()*11,y+4+dy,p.tree,1)}c.globalAlpha=1}
island(-85,430,508,20,139);island(642,440,530,29,142);island(389,102,484,5,255);
if(type===0){
 ctx.subject(303,155,48);
 const light=mix(p.ink,p.light,.60);
 for(const [x,y,span,bank,lift] of [[272,160,13,.08,1.25],[310,145,9,-.16,1.55],[340,154,7,-.07,.64]]){
  flyingBird(c,x,y,span,bank,lift,p.ink,light);
 }
}
if(type===1){let x=bet(430,680),y=bet(575,652);ctx.subject(x,y,27);poly([[x-22,y],[x+26,y-1],[x+16,y+5],[x-15,y+6]],p.ink);line(x+3,y-2,x+3,y-47,p.ink,1.4);poly([[x+1,y-44],[x-18,y-6],[x+1,y-7]],colors.petal[1]);for(let i=0;i<8;i++){c.globalAlpha=.3;line(x-17+i*2,y+9+i*2,x+19-i,y+9+i*2,p.tree,1)}c.globalAlpha=1}
// A foreground reed plate can be switched independently from the mountain block.
rnd=rng(seed+867);const side=night?1:-1;const ox=night?970:44; if(type===2)ctx.subject(ox,H,106); c.save();c.translate(ox,H+6);c.scale(side,1);
// Keep the stem layout tied to the original seed; leaf cuts have their own stream.
const leafRandom=rng(seed^0x4da3),wind=side*(leafRandom()-.35);
for(let j=0;j<42;j++){
 const bx=rnd()*170-105,by=rnd()*20,tx=bx+(rnd()-.46)*134,ty=-55-rnd()*145;
 c.strokeStyle=p.near;c.lineWidth=1+rnd()*2;
 const bend=wind*18+(leafRandom()-.5)*31;
 const cx=bx+bend,cy=ty*.60;
 c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(cx,cy,tx,ty);if(j%3===0)c.stroke();
 if(j%3===0){
   const length=19+leafRandom()*16;
   const lean=(tx-cx)*.28+wind*10+(leafRandom()-.5)*23;
   const spread=4+leafRandom()*4, count=5+Math.floor(leafRandom()*5);
   c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+lean*.30,ty-length*.54,tx+lean,ty-length);
   c.lineWidth=1.1;c.stroke();
   for(let i=0;i<count*2;i++){
    const t=(i+.35+leafRandom()*.45)/(count*2);
    const x=tx+lean*(.6*t+.4*t*t),y=ty-length*(1.08*t-.08*t*t);
    const sign=i%2?1:-1;
    const reach=spread*(.25+.75*Math.sin(Math.PI*t))*(.67+.57*leafRandom());
    const rise=(2+reach)*(.6+.75*leafRandom());
    c.fillStyle=p.near;c.beginPath();c.moveTo(x,y);
    c.quadraticCurveTo(x+sign*reach*.80,y-rise*.15,x+sign*reach,y-rise);
    c.quadraticCurveTo(x+sign*reach*.18,y-rise*.71,x,y);c.fill();
   }

 }else{
  const bladeWidth=3+leafRandom()*9;
  const bow=(tx-bx)*.33+wind*24+(leafRandom()-.5)*46;
  c.fillStyle=p.near;c.beginPath();c.moveTo(bx,by);
  c.quadraticCurveTo(bx+bow+bladeWidth/2,ty*.56,tx,ty);
  c.quadraticCurveTo(bx+bow-bladeWidth/2,ty*.58,bx,by);c.fill();
  if(j%4===1){
   // Root each side leaf on the curved stem, with the blade opening away from it.
   const t=.30+leafRandom()*.29, u=1-t;
   const x=u*u*bx+2*u*t*(bx+bow)+t*t*tx,y=u*u*by+2*u*t*(ty*.57)+t*t*ty;
   const dir=leafRandom()<.5?-1:1,dx=dir*(13+leafRandom()*22)+wind*8,dy=-(17+leafRandom()*32);
   const width=2+leafRandom()*3,arch=.55+leafRandom()*.28;
   c.beginPath();c.moveTo(x,y);
   c.quadraticCurveTo(x+dx*.51+dir*width,y+dy*arch,x+dx,y+dy);
   c.quadraticCurveTo(x+dx*.35-dir*width,y+dy*arch,x,y);c.fill();
  }
 }
}
c.restore();
c.restore()}

// Texture seeds are independent of the scene seed. The same objects can be printed on different stocks.
const stocks=['Fine fiber paper','Relief-print paper'];
const treatments=[
 [['dry','Dry-brushed pads',0],['glints','Broken water',1],['silk','Silk-veined petals',0],['wax','Waxed pads',0]],
 [['grain','Bamboo fibers',0],['bloom','Powdered bamboo',1]],
 [['strata','Fine sand & layered stone',0],['moss','Plain sand & moss',1]],
 [['glints','Broken surf',1],['strata','Stone & fine sand',0]],
 [['quiet','Still water',0],['glints','Broken lake light',1]]
];
function defaultFinish(scene,seed=83742,index=0){
 return {seed,index,stock:treatments[scene][index][2]}
}
function freshFinish(scene,old){
 const n=treatments[scene].length;
 const i=old===undefined?choice(n):(old+1+choice(n-1))%n;
 const f=defaultFinish(scene,choice(0x7fffffff),i);
 if(Math.random()<.25)f.stock=1-f.stock;
 return f
}
function materialInk(g,seed,stock){
 const r=random(seed^0x54F19);
 g.save();
 if(stock===0){
  const direction=r()*2.7;
  for(let i=0;i<3700;i++){
   let x=r()*W,y=r()*H,len=1+r()*r()*12,a=direction+(r()-.5)*2.1;
   g.strokeStyle=i%5?'#f6eac82c':'#403a3024';g.lineWidth=.42+r()*.63;g.beginPath();g.moveTo(x,y);
   g.quadraticCurveTo(x+Math.cos(a+.23)*len*.62,y+Math.sin(a+.23)*len*.62,x+Math.cos(a)*len,y+Math.sin(a)*len);g.stroke()
  }
 }else{
  // A thin cream ink dropout is most visible over the darkest printed regions.
  for(let i=0;i<24000;i++){
   const x=r()*W,y=r()*H,grain=r();g.fillStyle=grain>.84?'#fff2cc72':'#fff3d337';
   g.fillRect(x,y,.5+r()*r()*3.1,.55+r()*1.3)
  }
 }
 g.restore()
}
function waterMarks(g,tx,p,{width=W,top=0,bottom=H,shore=null,sun=null}={}){
 if(tx.key!=='glints')return;
 const r=tx.r,ink=mix(p.water[2],'#fff7db',.46);
 g.save();g.lineCap='round';
 const count=shore?14:11;
 for(let i=0;i<count;i++){
  const cy=top+(bottom-top)*(.09+r()*.85),off=45+430*r();
  const cx=sun==null?r()*width:sun+(r()-.5)*width*.52;
  const wide=35+r()*92;
  for(let j=0;j<52;j++){
   const y=cy+(r()+r()-1)*29;
   const x=shore?shore(y)+off+(r()+r()-1)*wide:cx+(r()+r()-1)*wide;
   const len=3+r()**2*29,dy=shore?len/(1+Math.abs((shore(y+2)-shore(y-2))/4)):0;
   const dx=shore?shore(y+dy)-shore(y):len;
   g.strokeStyle=ink;g.globalAlpha=.12+r()*.39;g.lineWidth=.6+r()*1.35;
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*.55,y+dy*.5-1.5,x+dx,y+dy);g.stroke()
  }
 }
 g.restore()
}
function padFinish(g,tx,p,s){
 const r=tx.r;g.save();
 if(tx.key==='dry'){
  const origin=r()*TAU;
  for(let j=0;j<920;j++){
   const a=origin+(r()+r()-1)*2.8,len=s*(.025+r()*.14),d=s*(.13+r()*.81),x=d*Math.cos(a),y=d*Math.sin(a);
   g.strokeStyle=j%4?p.vein:p.water[0];g.globalAlpha=.15+r()*.35;g.lineWidth=.45+r()*1.5;
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+len*.55*Math.cos(a-.04),y+len*.55*Math.sin(a-.04),x+len*Math.cos(a),y+len*Math.sin(a));g.stroke()
  }
 }else{
  const x=s*(r()*.34-.38),y=s*(r()*.24-.37);
  g.translate(x,y);g.rotate(r()*.8-.4);g.scale(1,.56);
  const sheen=g.createRadialGradient(0,0,0,0,0,s*.8);sheen.addColorStop(0,p.vein+'78');sheen.addColorStop(.55,p.vein+'29');sheen.addColorStop(1,p.vein+'00');
  g.fillStyle=sheen;g.fillRect(-s,-s,2*s,2*s)
 }
 g.restore()
}
function culmFinish(g,tx,p,x1,y1,x2,y2,w){
 const r=tx.r;g.save();const onto=(t,u)=>[x1+(x2-x1)*t+u,y1+(y2-y1)*t];
 if(tx.key==='grain'){
  for(let i=0;i<12;i++){
   let t=r()*.75,dt=.09+r()*(.96-t-.09),u=(r()-.5)*w*.67;
   const [ax,ay]=onto(t,u),[bx,by]=onto(t+dt,u+(r()-.5)*.7);
   g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.strokeStyle=i%3?p.vein+'68':p.water[0]+'65';g.lineWidth=.5+r()*.9;g.stroke()
  }
 }else if(r()<.5){
  const t=.22+r()*.56,u=(r()-.5)*w*.28;
  for(let i=0;i<60;i++){const [x,y]=onto(t+(r()+r()-1)*.15,u+(r()+r()-1)*w*.19);
   g.fillStyle=i%3?'#e8e6cd63':p.vein+'6d';g.fillRect(x,y,.9+r()*2.8,.8+r()*2)}
 }
 g.restore()
}
function sandFinish(g,tx,p){
 if(tx.key!=='strata')return;
 const r=tx.r;g.save();
 for(let i=0;i<15500;i++){
  g.fillStyle=i%3?p.water[0]+'36':'#fff4d8ad';let x=r()*W,y=r()*H;
  g.fillRect(x,y,.7+r()*1.9,.6+r()*1.3)
 }
 g.restore()
}
function rockFinish(g,tx,p,w,h){
 const r=tx.r;g.save();
 if(tx.key==='strata'){
  const dir=r()>.5?1:-1,phase=r()*6;
  for(let j=-4;j<=5;j++){
   let off=j*h*.23+r()*h*.11;
   for(let k=0;k<3;k++){
    let left=(-1.05+k*.71+r()*.1)*w;
    g.beginPath();for(let n=0;n<=13;n++){
     let x=left+w*.61*n/13, y=off+dir*x*.15+Math.sin(x/w*3.7+phase)*h*.105+Math.max(0,x-w*.13)*.24;
     if(n)g.lineTo(x,y);else g.moveTo(x,y)
    }
    g.strokeStyle=j%3?p.vein+'80':p.water[0]+'80';g.lineWidth=.8+r()*1.75;g.stroke()
   }
  }
 }else if(tx.key==='moss'){
  const side=r()>.5?1:-1,spore=mix(p.leaves[2],'#98a963',.49);
  for(let k=0;k<4;k++){
   const cx=w*side*(.22+r()*.63),cy=h*(-.68+r()*.8);
   for(let i=0;i<130;i++){let x=cx+(r()+r()-1)*w*.36,y=cy+(r()+r()-1)*h*.28;
    g.fillStyle=i%3?spore:p.vein;g.globalAlpha=.25+r()*.64;g.beginPath();g.ellipse(x,y,1+r()*3,.65+r()*1.65,0,0,TAU);g.fill()}
  }
 }
 g.restore()
}

const painters=[pond,bamboo,garden,coast,lake];
// Choose among legal camera positions after laying down the subject blocks.
function portraitFrame(subject,width,seed){
 const safe=Math.min(30,width*.07);
 const min=Math.max(0,subject.right+safe-width);
 const max=Math.min(W-width,subject.left-safe);
 const offset=min<=max? min+(max-min)*random(seed^0x273b41)()
   :(subject.left+subject.right-width)/2;
 return Math.max(0,Math.min(W-width,offset));
}
function render(canvas,p,v,card,finish=defaultFinish(card.scene)){
 const g=canvas.getContext('2d');
 const scale=Math.max(canvas.width/W,canvas.height/H);
 const visibleWidth=canvas.width/scale, visibleHeight=canvas.height/scale;
 function paint(context,subject) {
  scene(context,card.seed,ctx=>{
   ctx.subject=subject;
   ctx.tx={key:treatments[card.scene][finish.index][0],r:random(finish.seed)};
   context.save();
   if(card.flip){context.translate(W,0);context.scale(-1,1)}
   const light=card.flip?{...v,angle:(540-v.angle)%360}:v;
   painters[card.scene](ctx,p,light,card.type);
   context.restore();
  });
 }
 let left=0;
 if(visibleWidth<W-.01) {
  // Locate the print's subjects in scene coordinates before drawing at device resolution.
  const probe=createCanvas(1,1).getContext('2d'),bounds={left:W,right:0};
  paint(probe,(x,y,radius)=>{
   const m=probe.getTransform(),center=m.a*x+m.c*y+m.e,span=radius*Math.hypot(m.a,m.c);
   bounds.left=Math.min(bounds.left,Math.max(0,center-span));
   bounds.right=Math.max(bounds.right,Math.min(W,center+span));
  });
  left=portraitFrame(bounds,visibleWidth,card.seed);
 }
 g.save();
 g.scale(scale,scale);
 g.translate(-left,-(H-visibleHeight)*.46);
 paint(g,()=>{});
 materialInk(g,finish.seed,finish.stock);
 g.restore();
}
// All three impressions are drawn in the same 400 x 560 print space.
function tidalFrame(canvas,view){
 const scale=Math.max(canvas.height/560,canvas.width/400);
 const w=canvas.width/scale,h=canvas.height/scale;
 const left=Math.max(0,Math.min(400-w,[199,131,161][view]-w/2));
 const top=Math.max(0,Math.min(560-h,245-h/2));
 return {scale,left,top};
}
const originalCoastPalette=palettes.find(p=>p.name==='Indigo Saffron');
function coastPalette(name){
 return palettes.find(p=>p.name===name)||originalCoastPalette;
}
window.drawCoastPalette=seed=>palettes[Math.floor(random(seed^0x752814)()*palettes.length)].name;
function drawTidalView(canvas, view, seed, p, dryShore=false) {
  const c = canvas.getContext('2d');
  const rng = random(seed), between = (a,b) => a + (b-a)*rng();
  const [ink, blue, mist] = p.water;
  const gold = p.leaves[1], light = p.petal[1], sand = p.vein;
  const slate = mix(blue, gold, .25), silver = mix(mist, light, .65);
  const phase = between(0, 7);
  function wash(y0, y1, colors) {
    const grad = c.createLinearGradient(0, y0, 0, y1);
    colors.forEach(([stop, color]) => grad.addColorStop(stop, color));
    return grad;
  }
  function box(x,y,w,h,color) { c.fillStyle=color; c.fillRect(x,y,w,h); }
  function shape(points, color) {
    c.beginPath(); c.moveTo(...points[0]);
    for(const pt of points.slice(1)) c.lineTo(...pt);
    c.closePath(); c.fillStyle=color; c.fill();
  }
  function mark(x,y,dx,dy,color,width=1) {
    c.beginPath(); c.moveTo(x,y); c.lineTo(x+dx,y+dy);
    c.strokeStyle=color; c.lineWidth=width; c.stroke();
  }
  function oval(x,y,a,b,color,tilt=0) {
    c.beginPath(); c.ellipse(x,y,a,b,tilt,0,2*Math.PI);
    c.fillStyle=color; c.fill();
  }
  function contour(fn) {
    const pts=[];
    for(let x=-4;x<=404;x+=2) pts.push([x,fn(x)]);
    return pts;
  }
  function uneven(x,scale) { return noise(x/scale,seed)*2-1; }
  function surface(top,bottom,count,color) {
    for(let i=0;i<count;i++) {
      const y=between(top,bottom), depth=(y-top)/(bottom-top), x=between(-18,403);
      const width=between(2,6+22*depth);
      shape([[x,y],[x+width*.8,y-between(.25,1.1)],[x+width,y],[x+width*.17,y+.4+depth*.55]],color);
    }
  }
  function lowTide() {
    box(0,0,400,560,wash(100,560,[[0,slate],[.44,mix(gold,slate,.24)],[1,sand]]));
    for(let i=0;i<5100;i++) {
      const x=between(0,400),y=between(30,560);
      mark(x,y,between(.45,2.7),-.44,rng()<.46?ink+'38':light+'86',between(.35,.85));
    }
    // Re-ink the existing shell blocks at a consistent overhead scale.
    for(const [index,x0,y0,width,angle] of [[0,137,389,42,-.64],[1,268,316,46,.26],[2,275,457,22,1.1]]) {
      const x=x0+between(-29,28), y=y0+between(-23,23);
      const plate=printedShell(index,p), h=width*plate.height/plate.width;
      c.save(); c.translate(x,y); c.rotate(angle+between(-.2,.2));
      oval(1.7,2.6,width*.45,h*.42,mix(gold,ink,.52)+'95');
      c.drawImage(plate,-width/2,-h/2,width,h);
      // A few sand strokes obscure the lip of the foreground valve.
      if(index===0) for(let k=0;k<65;k++){
        const xx=between(-width*.45,width*.44), yy=h*(.33+.1*Math.sin(xx/8))+between(0,4);
        mark(xx,yy,between(.6,3),-.2,mix(gold,sand,.54),.8);
      }
      c.restore();
    }
    for(let i=0;i<28;i++) {
      const x=between(0,400), y=between(250,560), a=between(.7,2.6);
      oval(x+1,y+.8,a,a*.54,slate+'77'); oval(x,y,a,a*.52,rng()>.5?gold:silver);
    }
  }
  function dusk() {
    const shore=between(191,222);
    box(0,0,400,shore+1,wash(0,shore,[[0,mix(ink,blue,.42)],[.57,mist],[1,silver]]));
    box(0,shore,400,560-shore,wash(shore,540,[[0,mix(mist,blue,.42)],[.4,blue],[1,ink]]));
    for(const [base,amp,col] of [[shore-19,17,mix(mist,blue,.35)],[shore-5,11,slate]]) {
      shape([...contour(x=>base+amp*Math.sin(x/93+phase)+uneven(x,32)*3),[405,shore+1],[-5,shore+1]],col);
    }
    // Low roofs, clusters of coastal pines and a pair of harbour lamps.
    const bank=x=>shore-3+uneven(x,38)*2;
    for(let i=0;i<23;i++) {
      const x=between(-5,402), y=bank(x), h=between(3,11);
      mark(x,y,0,-h,ink,1);
      for(let j=0;j<4;j++) oval(x+between(-4,4),y-h+between(-2,2),between(2,6),between(1,3.5),ink);
    }
    for(let i=0;i<5;i++){
      const x=between(12,368),y=bank(x),w=between(9,21);
      shape([[x,y],[x,y-4],[x+w*.32,y-8],[x+w*.79,y-8],[x+w,y-4],[x+w,y]],ink);
    }
    shape([...contour(bank),[405,shore+1],[-5,shore+1]],ink);
    surface(shore+1,560,430,mist+'42');
    const lights=[between(89,125),between(202,231)];
    lights.forEach((x,j)=>{
      mark(x,shore,0,-8,ink,.9); oval(x,shore-8,1.7,1.3,light);
      const length=j?84:52;
      for(let i=0;i<length;i+=2){
        const fade=1-i/length, w=between(1.4,3+i*.105);
        mark(x+between(-2-i*.035,2+i*.035)-w/2,shore+2+i,w,0,'rgba(248,209,112,'+(.64*fade+.04)+')',between(.45,1.45));
      }
    });
    // Timber planks converge on the angler; tall pilings interrupt the horizon.
    const pierY=between(342,364),tip=between(98,117);
    shape([[-3,pierY+76],[tip+3,pierY], [tip-12,pierY-2],[-3,pierY+36]],slate);
    for(let i=1;i<17;i++){
      const t=(i/17)**1.65, x=tip*(1-t);
      mark(x-12*t,pierY+37*t,14*t,36*t,mix(ink,slate,.4),.4+t);
    }
    for(const t of [.24,.62,.95]){
      const x=tip*(1-t),foot=pierY+72*t;
      shape([[x-1-t*2,foot-9-16*t],[x+2+t*2,foot-10-16*t],[x+2+t*2,foot+6*t],[x-1-t*2,foot+8*t]],ink);
    }
    shape([[-5,pierY+2],[tip,pierY-2],[tip+6,pierY],[tip,pierY+3],[-5,pierY+8]],ink);
    for(let x=9;x<tip;x+=32) mark(x,pierY+3,0,9,ink,2);
    const x=tip-9,y=pierY-2;
    oval(x-1.4,y-15,2.3,2.5,ink);
    shape([[x-3,y-13],[x+1,y-13],[x+3,y-6],[x+1,y-5],[x+2,y],[x,y],[x-2,y-5],[x-3,y],[x-5,y],[x-4,y-7]],ink);
    mark(x,y-11,5,2,ink,1.7); mark(x+5,y-9,20,-22,ink,.8);
    c.beginPath(); c.moveTo(x+25,y-31);c.quadraticCurveTo(x+34,y-23,x+38,y+4);c.lineWidth=.45;c.strokeStyle=mist;c.stroke();
  }
  function rain() {
    const horizon=between(190,223), gap=between(184,244);
    box(0,0,400,horizon,wash(0,horizon,[[0,slate],[.64,mist],[1,silver]]));
    // The sky opening and its diffuse reflection share one axis.
    const cloudEdge=x=>82+19*Math.sin(x/95+phase)+uneven(x,65)*12+uneven(x,20)*2-45*Math.exp(-((x-gap)**2)/4300);
    shape([[-5,-5],[405,-5],...contour(cloudEdge).reverse()],wash(0,123,[[0,ink],[1,mix(blue,mist,.37)]]));
    box(0,horizon,400,560-horizon,wash(horizon,520,[[0,mix(mist,silver,.36)],[.72,mix(blue,mist,.43)],[1,blue]]));
    c.save(); c.translate(gap,horizon+20); c.scale(1,1.65);
    let glow=c.createRadialGradient(0,0,0,0,0,106);
    glow.addColorStop(0,light+'ae');glow.addColorStop(.39,sand+'61');glow.addColorStop(1,light+'00');
    box(-108,-12,216,200,glow);c.restore();
    shape([...contour(x=>horizon-5-13*Math.sin(x/120+1)+uneven(x,36)*3),[405,horizon+1],[-5,horizon+1]],mix(blue,mist,.67));
    surface(horizon+3,551,610,silver+'85');
    // Surf bends around exposed ledges and breaks into short runs of foam.
    for(let band=0;band<5;band++){
      const base=279+band*30, start=between(49,145);
      for(let x=start;x<409;x+=1.8){
        const y=base+17*Math.sin(x/62+band*.6)+uneven(x,19)*3;
        if(rng()>.15) mark(x,y,between(1.5,4),-.55,silver+'aa',between(.4,1.5));
      }
    }
    for(let i=0;i<78;i++){
      const x=between(-10,405),y=between(0,horizon-15);
      if(Math.abs(x-gap)>65) mark(x,y,-5,13,mist+'57',.5);
    }
    const coast=x=>362+.64*x+uneven(x,41)*12+uneven(x,11)*3;
    const rock=[...contour(coast),[406,562],[-5,562]];
    shape(rock,ink); c.save();c.clip();
    for(let i=0;i<18;i++){
      const y=307+i*18+between(-6,6), slope=between(.17,.34), offset=between(-10,10);
      const seam=x=>y+x*slope+uneven(x+offset,50)*6+uneven(x,14)*1.4;
      const line=contour(seam),bottom=contour(x=>seam(x)+3+6*(1+Math.sin(x/60+i)));
      shape([...line,...bottom.reverse()],i%3?mix(ink,slate,.34):slate);
    }
    c.restore();
    // A shorebird stands precisely on the sloping outer lip of the crag.
    // Rock pools and fissures turn the near cliff into a tidal shelf.
    for(let i=0;i<12;i++){
      const x=between(38,237),y=coast(x)+between(14,68),wide=between(6,26);
      const pts=[[x-wide,y+2],[x-wide*.5,y-2],[x+wide*.4,y-4],[x+wide,y-1],[x+wide*.6,y+1],[x-wide*.3,y+3]];
      shape(pts,mix(slate,mist,.52));mark(x-wide*.4,y+1,wide*.72,-1.4,silver+'9a',.8);
    }
    const x=between(87,130),y=coast(x)+1;
    c.save();c.translate(x,y);c.rotate(.04);
    mark(-1,-9,-2,10,ink,1.1);mark(3,-10,3,15,ink,1.05);
    oval(-1,-12,8.7,3.9,ink,-.16);oval(5,-16,2.9,4.2,ink,.45);
    oval(7,-19,2.6,2.2,ink);shape([[8,-20],[17,-19.4],[8,-18.3]],ink);
    shape([[-7,-12],[-14,-13],[-7,-9]],ink);mark(-6,-12,6,-1,slate,1);c.restore();
  }
  c.save(); const frame=tidalFrame(canvas,view); c.scale(frame.scale,frame.scale);
  c.translate(-frame.left,-frame.top);
  [lowTide,dusk,rain][view]();
  c.fillStyle=c.createPattern(paper,'repeat'); c.fillRect(0,0,400,560);
  c.restore();
  if(view===0&&!dryShore)surfPainter(canvas,seed,p)(0,1);
}
// Reuse the same ink plates for the live shoreline and the saved print.
function surfPainter(canvas, seed, p) {
  const ctx=canvas.getContext('2d'), frame=tidalFrame(canvas,0), scale=frame.scale;
  const left=frame.left-3, right=left+canvas.width/scale+6;
  const [,blue,mist]=p.water, cream=mix(mist,p.petal[1],.65);
  const mixColor=mix(mist,blue,.43);
  const wet=mix(p.leaves[1],mist,.43), pale=mix(blue,cream,.68);
  const randomShore=random(seed), phase=randomShore()*7, offset=-36+randomShore()*64;
  const rest=x=>224+offset-x*.44+36*Math.sin(x/105+phase*.45)
    +(noise(x/16,seed)*2-1)*3+(noise(x/4,seed)*2-1)*1.3;
  const xValues=[];
  for(let x=left;x<right+1.25;x+=1.25)xValues.push(x);
  const edges=xValues.map(rest), grain=ctx.createPattern(paper,'repeat');
  const rolls=random(seed^0x9e3779b9);
  // Each carved stroke keeps its length, taper and place within its wave.
  const strokes=[];
  for(const distance of [3,6,10,16,25,39,59,87,126,178]) {
    let x=left-65+rolls()*24;
    while(x<right+20) {
      const length=4+rolls()**1.7*(28+distance*.2);
      strokes.push({x,length,d:distance+(rolls()-.5)*Math.min(distance*.2,4),
        phase:rolls()*6.28, width:(.45+rolls()*.7)/(1+distance/190)});
      x+=length+2+rolls()*(6+distance*.35);
    }
  }
  function band(edge,margin,fill) {
    ctx.beginPath();ctx.moveTo(left,-2);
    for(let i=0;i<xValues.length;i++)ctx.lineTo(xValues[i],edge[i]+margin(xValues[i]));
    ctx.lineTo(right+2,-2);ctx.closePath();ctx.fillStyle=fill;ctx.fill();
  }
  return function paint(time,speed) {
    ctx.save();ctx.setTransform(scale,0,0,scale,-frame.left*scale,-frame.top*scale);
    const energy=(speed-.5)/1.3, amplitude=9+energy*15, run=Math.sin(time);
    const foam=(2+energy*9)*(1+.55*(.5+.5*run));
    const sway=x=>amplitude*(.69*run+.31*Math.sin(time-x/48))+1.6*Math.sin(x/9+time*.82);
    const edge=xValues.map((x,i)=>edges[i]+sway(x));
    const wash=ctx.createLinearGradient(0,0,0,260);
    wash.addColorStop(0,blue);wash.addColorStop(.65,mixColor);wash.addColorStop(1,mist);
    band(edge,x=>16+energy*7+3*Math.sin(x/16-time*.55),wet);
    band(edge,x=>foam*(1+.42*Math.sin(x/7+time*.55)),cream);
    band(edge,()=>0,wash);
    ctx.save();ctx.clip(); // Last band is the water silhouette.
    for(const s of strokes){
      const drift=Math.sin(time*.7+s.phase)*Math.min(4,1+s.d/30);
      const px=s.x+drift, travel=1/(1+s.d/25);
      const height=x=>rest(x)+sway(x)*travel-s.d+(1-travel)*2.8*Math.sin(x/26+time*.52+s.phase);
      ctx.beginPath();ctx.moveTo(px,height(px));
      const steps=Math.max(3,Math.ceil(s.length/2));
      for(let j=1;j<=steps;j++){
        const t=j/steps,x=px+s.length*t;
        ctx.lineTo(x,height(x)-s.width*Math.sin(t*Math.PI));
      }
      for(let j=steps-1;j>=0;j--){
        const t=j/steps,x=px+s.length*t;ctx.lineTo(x,height(x)+s.width*.32*Math.sin(t*Math.PI));
      }
      ctx.closePath();ctx.globalAlpha=.85/(1+s.d/82);
      ctx.fillStyle=s.d<18?cream:pale;ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle=wet;
    for(let i=0;i<xValues.length;i+=3){
      const x=xValues[i],t=.5+.5*Math.sin(x*.96+phase+time*.48);
      if(t>.47){ctx.beginPath();ctx.ellipse(x,edge[i]+foam*.55,1.3+t,.35+t*.62,0,0,Math.PI*2);ctx.fill()}
    }
    ctx.beginPath();ctx.moveTo(left,-2);
    xValues.forEach((x,i)=>ctx.lineTo(x,edge[i]+16+energy*7+3*Math.sin(x/16-time*.55)));
    ctx.lineTo(right+2,-2);ctx.closePath();ctx.clip();
    ctx.fillStyle=grain;ctx.fillRect(left,-2,right-left+2,562);ctx.restore();
  };
}
function shoreMotion(canvas, seed, onState, paletteName) {
  const p=coastPalette(paletteName);
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const rect=canvas.getBoundingClientRect(), density=window.devicePixelRatio||1;
  canvas.width=Math.min(1440,Math.max(560,Math.ceil(Math.max(rect.width,rect.height/2)*density)));
  canvas.height=canvas.width*2;
  const dry=createCanvas(canvas.width,canvas.height);
  drawTidalView(dry,0,seed,p,true);
  const ctx=canvas.getContext('2d'), water=surfPainter(canvas,seed,p);
  let speed=1,time=0,visible=true,paused=media.matches,frame=0,last=0,disposed=false;
  function paint(){
    ctx.drawImage(dry,0,0);
    water(time,speed);
  }
  function tick(now){
    frame=0;
    if(last===0||now-last>=40){
      if(last) time+=Math.min(.12,(now-last)/1000)*speed*1.65;
      last=now;paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);last=0;
    if(!disposed&&!paused&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
    onState?.(paused);
  }
  function preference(){paused=media.matches;sync()}
  const watcher=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()});
  paint();watcher.observe(canvas);media.addEventListener('change',preference);
  document.addEventListener('visibilitychange',sync);sync();
  return {
    setSpeed(value){speed=Math.max(.5,Math.min(1.8,Number(value)));paint()},
    toggle(){paused=!paused;sync()},
    destroy(){disposed=true;cancelAnimationFrame(frame);watcher.disconnect();media.removeEventListener('change',preference);document.removeEventListener('visibilitychange',sync)}
  };
}
// Original fixed composition, in 540 × 1080 print coordinates.
// Geometry and ink are drawn locally. The far bank is printed twice, once in reflection.
function makeParkPrint(width=1080) {
  const height=2*width, w=540, h=1080, shore=791;
  const canvas=createCanvas(width,height), bank=createCanvas(width,Math.ceil(shore*width/w));
  const scale=width/w, c=canvas.getContext('2d'), bankInk=bank.getContext('2d');
  const rng=random(781049), range=(lo,hi)=>lo+(hi-lo)*rng();
  let g=c;
  c.scale(scale,scale); bankInk.scale(scale,scale);
  const fill=(color,x=0,y=0,dx=w,dy=h)=>{g.fillStyle=color;g.fillRect(x,y,dx,dy)};
  function path(d,color){g.fillStyle=color;g.fill(new Path2D(d))}
  function stroke(d,color,weight=1){g.strokeStyle=color;g.lineWidth=weight;g.stroke(new Path2D(d))}
  function oval(x,y,rx,ry,col,angle=0){g.beginPath();g.ellipse(x,y,rx,ry,angle,0,Math.PI*2);g.fillStyle=col;g.fill()}
  function wash(y0,y1,stops){const grad=g.createLinearGradient(0,y0,0,y1);for(const [t,col] of stops)grad.addColorStop(t,col);return grad}
  function field(x,y,cell,s){
    const iy=Math.floor(y/cell),t=y/cell-iy,f=t*t*(3-2*t);
    return noise(x/cell,s+iy)*(1-f)+noise(x/cell,s+iy+1)*f;
  }
  // Broken cloud ink: connected where the pigment is dense, lost into the sky at its fringe.
  function veil(cx,cy,rx,ry,tilt,opacity){
    const ww=Math.ceil(2*rx),hh=Math.ceil(2*ry), tile=createCanvas(ww,hh), tc=tile.getContext('2d');
    const pixels=tc.createImageData(ww,hh);
    for(let x=0;x<ww;x++){
      const u=(x-rx)/rx, belly=Math.max(0,1-u*u);
      const center=ry+tilt*u+ry*(.37*Math.sin(3*u+.4)+.19*Math.sin(u*9+2));
      for(let y=0;y<hh;y++){
        const k=4*(y*ww+x),v=(y-center)/(ry*(.07+.56*belly));
        const f=field(x,y,27,170)*.65+field(x,y,9,17)*.35;
        const ink=Math.max(0,Math.min(1,(1-v*v)*belly*1.3+f*1.5-1.08));
        pixels.data[k]=125;pixels.data[k+1]=172;pixels.data[k+2]=153;
        pixels.data[k+3]=opacity*ink*(.5+f*.5);
      }
    }
    tc.putImageData(pixels,0,0);g.drawImage(tile,cx-rx,cy-ry);
  }
  fill(wash(0,815,[[0,'#0c2042'],[.24,'#103952'],[.53,'#1c646e'],[.78,'#39827e'],[1,'#55918a']]));
  veil(436,499,235,19,-12,98);veil(251,522,96,10,-2,52);veil(141,565,115,11,4,34);
  const moonX=368,moonY=243;
  oval(moonX,moonY,22,22,'#f6c264');
  path('M316 252 Q335 249 348 249 L357 248 Q369 245 377 247 Q390 244 410 244 Q392 247 384 247 Q376 251 366 249 Q351 252 342 251 Z','#758f83');

  // One scalloped leaf mass with interrupted edges, with small spurs belonging to its contour.
  function leaves(x,y,rx,ry,color,tilt=0){
    g.save();g.translate(x,y);g.rotate(tilt);
    const seed=range(5,8500),count=Math.max(32,Math.ceil(rx*2));
    g.beginPath();
    for(let i=0;i<=count;i++){
      const a=i/count*2*Math.PI, cs=Math.cos(a),sn=Math.sin(a);
      const form=.85+.26*field(cs*46,sn*31,12,seed)+.11*field(cs*rx,sn*ry,3.7,seed+7);
      const px=cs*rx*form,py=sn*ry*form;
      if(i===0)g.moveTo(px,py);else g.lineTo(px,py);
    }
    g.closePath();g.fillStyle=color;g.fill();
    for(let i=0;i<rx*.55;i++){
      const a=range(0,Math.PI*2),cs=Math.cos(a),sn=Math.sin(a);
      const rr=.85+.26*field(cs*46,sn*31,12,seed);
      oval(cs*rx*rr,sn*ry*rr,range(.9,2.8),range(.5,1.35),color,range(-.7,.4));
    }
    g.restore();
  }
  function farOak(x,y,s,ink){
    g.save();g.translate(x,y);g.scale(s,s);
    path('M-4 0 Q0 -18 -6 -33 L-19 -43 -30 -47 Q-17 -46 -6 -39 L-11 -53 -6 -48 0 -34 Q12 -39 18 -52 L17 -43 35 -51 Q20 -44 15 -35 L5 -24 Q1 -15 3 0 Z',ink);
    for(const [dx,dy,rx,ry] of [[-24,-48,23,10],[-8,-55,25,14],[14,-52,28,15],[30,-45,21,10],[-35,-41,16,8],[6,-43,23,10]])leaves(dx,dy,rx,ry,ink,range(-.14,.14));
    g.restore();
  }
  g=bankInk;
  // Kyle Field seen low beyond the live oaks. The open bays and light masts carry its scale.
  path('M325 718 L540 703 542 752 325 753Z','#31576a');
  for(let i=0;i<3;i++)path('M325 '+(718+i*9)+' L540 '+(703+i*9)+' v3 L325 '+(721+i*9)+'Z','#587982');
  for(let x=340;x<540;x+=21)stroke('M'+x+' 749 l3 -17','#294953',2.6);
  for(const [x,y] of [[409,694],[489,684]]){
    fill('#263f50',x,y,1.4,31);
    for(let i=0;i<12;i++)fill('#243e50',x-6+(i%6)*2.1,y-5+Math.floor(i/6)*2.5,1.7,2);
  }
  path('M0 772 Q23 764 45 770 T99 768 Q130 755 162 764 T236 768 Q275 770 296 762 Q329 757 350 769 Q380 777 396 766 Q435 753 469 764 T540 763 L540 788 0 788Z','#24535a');
  for(let x=-22;x<w+30;x+=range(32,61)){
    leaves(x,range(759,773),range(19,46),range(6,15),'#25535a',range(-.19,.2));
  }
  for(const [x,s] of [[6,.84],[67,.98],[179,1.27],[232,.72],[321,.67],[431,1.08],[511,.99]])farOak(x,shore-2,s,'#103a46');
  path('M0 787 Q83 781 138 787 T281 786 Q336 782 381 787 T540 783 L540 793 0 793Z','#183944');
  fill('#797e70',0,shore-1,w,1);
  // One student walking their bicycle and one low lamp, in the same bank plate.
  g.save();g.translate(302,shore-4);g.strokeStyle='#102c39';g.lineWidth=.82;
  for(const x of [-4,5]){g.beginPath();g.arc(x,-2.55,2.6,0,Math.PI*2);g.stroke()}
  stroke('M-4 -2.5 L-1 -7 2 -2.5 -4 -2.5 M2 -2.5 L4 -7 5 -2.5 M3 -8 h3','#102c39',.7);
  oval(-5,-12.6,1.45,1.55,'#102c39');
  path('M-6 -11 Q-4 -12 -3.4 -9 L.5 -7.4 0 -6.8 -3.4 -7.5 -4 -5.5 -3 .1 -4.3 .1 -5.8 -4.3 -7 .1 -8 .1 -6.7 -6Z','#102c39');g.restore();
  const lampX=118;
  fill('#24424a',lampX,shore-18,1,17);fill('#d4a565',lampX-1.7,shore-19,4.2,4);
  g=c;
  g.drawImage(bank,0,0,bank.width,bank.height,0,0,w,shore);
  fill(wash(shore,h,[[0,'#346a74'],[.35,'#22586a'],[.8,'#164153'],[1,'#123846']]),0,shore,w,h-shore);
  // Reflect the actual bank plate, row by row. Small horizontal offsets break up its contours.
  const depth=110;
  for(let row=0;row<depth;row+=.8){
    const displacement=range(-1.2,1.2)*(1+row*.085);
    g.globalAlpha=.78-row/depth*.35;
    g.drawImage(bank,0,Math.max(0,(shore-1-row/.90)*scale),bank.width,Math.max(1,scale),displacement,shore+row,w,.95);
  }
  g.globalAlpha=1;
  for(let i=0;i<2100;i++){
    const y=range(shore+1,h),d=(y-shore)/(h-shore),x=range(-15,w+1);
    const len=range(.9,2+d*d*19);
    const glint=Math.abs(x-moonX)<16+21*d && rng()<.38;
    g.globalAlpha=range(.09,glint?.34:.23);
    oval(x,y,len,range(.12,.26+d*.36),glint?'#a2bfad':rng()<.55?'#658e8e':'#092f44');
  }
  g.globalAlpha=1;
  for(let i=0;i<8;i++)oval(lampX+range(-1,1),shore+3+i*2.8,range(.5,2.3),.29,'#b59760');

  // Foreground live oak: hand-shaped, tapering scaffold limbs. Coordinates steer branches around the moon.
  const wood='#102936',cut='#25404a';
  function limb(start, segments, weight){
    let prev=start;
    for(const [a,b,x,y,endWeight] of segments){
      const [sx,sy]=prev, dx=x-sx,dy=y-sy, norm=Math.hypot(dx,dy);
      const nx=-dy/norm,ny=dx/norm;
      g.beginPath();g.moveTo(sx+nx*weight,sy+ny*weight);
      g.quadraticCurveTo(a+nx*(weight+endWeight)*.5,b+ny*(weight+endWeight)*.5,x+nx*endWeight,y+ny*endWeight);
      g.lineTo(x-nx*endWeight,y-ny*endWeight);
      g.quadraticCurveTo(a-nx*(weight+endWeight)*.5,b-ny*(weight+endWeight)*.5,sx-nx*weight,sy-ny*weight);
      g.closePath();g.fillStyle=wood;g.fill();oval(x,y,endWeight,endWeight,wood);
      weight=endWeight;prev=[x,y];
    }
  }
  path('M-22 799 Q3 664 8 537 Q13 402 53 304 Q83 219 135 179 Q171 144 196 78 L209 30 208 90 Q197 142 169 184 Q141 225 113 253 Q70 312 60 382 Q38 459 25 535 Q11 647 1 800Z',wood);
  limb([78,280],[[116,218,179,191,11],[226,171,270,155,7],[313,147,345,99,3],[362,81,388,74,.9]],17);
  limb([185,188],[[226,171,261,190,5],[294,190,326,162,1.3]],7);
  limb([47,388],[[82,327,131,318,12],[166,308,202,328,7],[260,350,299,325,3.8],[348,293,398,302,1]],19);
  limb([127,319],[[163,281,202,273,4],[229,273,248,249,1]],8);
  limb([20,548],[[47,496,85,481,7],[125,471,159,477,3],[179,477,203,458,1]],13);
  limb([115,213],[[100,180,73,162,7],[53,145,57,114,2]],13);
  for(let i=0;i<13;i++){
    let off=i*1.7;
    g.save();g.globalAlpha=.6;stroke('M'+(-6+off*.28)+' '+(605-off)+' Q'+(15+off*.35)+' 432 '+(48+off*.72)+' '+(363-off)+' Q'+(60+off)+' 289 '+(101+off)+' '+(241-off*.4),i%3?cut:'#344951',range(.3,.8));g.restore();
  }
  // Crown plates overlap the joints; forked twig silhouettes keep the oak open near the moon.
  const crowns=[
    [8,34,93,47,-.32],[93,17,75,28,-.18],[167,4,64,23,.12],
    [53,98,45,21,-.51],[135,71,49,21,-.42],[202,46,45,16,-.04],
    [276,29,62,26,-.39],[319,11,54,17,.07],[287,72,38,12,-.31],
    [328,109,51,17,-.24],[386,82,57,19,.12],[446,96,53,17,.17],
    [472,111,35,14,.26],[253,179,33,12,.12],[321,159,49,16,-.19],
    [97,204,31,14,-.4],[203,267,34,15,-.24],[255,253,39,12,-.14],
    [156,309,42,18,-.14],[209,333,46,17,.22],[263,335,39,14,-.19],
    [333,318,49,18,-.29],[387,301,52,16,-.15],[432,314,40,14,.24],
    [31,472,34,15,-.44],[102,456,38,15,-.44],[137,462,33,12,-.08],
    [170,476,43,14,-.12],[219,458,31,10,-.12]
  ];
  for(const [x,y,rx,ry,tilt] of crowns){
    leaves(x,y,rx,ry,'#112c39',tilt);
    for(let j=0;j<18;j++){
      const t=range(-1,1), yy=y+ry*range(-.65,.6)*Math.sqrt(1-t*t)+t*rx*tilt;
      leaves(x+t*rx,yy,range(3,8),range(1.3,3.2),j%5===0?'#1b3843':'#102a37',range(-.6,.1));
    }
  }
  // Each bough has small terminal forks and flattened, overlapping sprays of leaves.
  function spray(x,y,len,angle,count){
    const dx=Math.cos(angle),dy=Math.sin(angle);
    for(let j=0;j<count;j++){
      const t=(j+1)/count, bx=x+dx*len*t, by=y+dy*len*t-5*Math.sin(t*3);
      const reach=range(.11,.25)*len;
      const ex=bx+dx*reach*.8,ey=by-reach*range(.35,.9);
      stroke('M'+x+' '+y+' Q'+(x+dx*len*t*.55)+' '+(y+dy*len*t*.2)+' '+bx+' '+by+' Q'+(ex-3)+' '+(by-1)+' '+ex+' '+ey,wood,1.2+(1-t)*1.2);
      const span=range(8,17)*(1+.23*(1-t));
      leaves(ex,ey,span,span*range(.38,.66),j%4===0?'#173744':'#0d2937',angle*.35);
      leaves(bx,by,span*.82,span*.4,'#122e3b',angle*.24);
    }
  }
  for(const args of [[54,143,-60,-.4,7],[57,113,89,-.48,9],[76,160,70,-1.8,5],[204,87,123,-.43,10],[202,76,74,-2.2,7],[209,49,121,-.75,8],[201,90,46,-2.8,5],[275,152,91,-.45,8],[343,103,113,-.13,9],[361,86,69,-.47,6],[385,76,63,.12,6],[445,83,48,.26,4],[258,187,74,.15,7],[324,164,67,-.06,7],[196,275,61,-.63,6],[237,257,47,-.23,4],[157,315,52,-.4,6],[200,328,67,.17,5],[291,328,88,-.18,8],[334,311,105,.09,7],[388,302,49,-.3,5],[83,485,69,-.58,7],[153,478,81,-.24,8],[196,461,51,-.05,5],[52,313,-68,.13,5]])spray(...args);
  for(const [x,y,a,b] of [[8,18,62,43],[72,5,63,22],[141,13,35,18],[6,66,55,32],[120,40,38,18],[12,111,30,22]])leaves(x,y,a,b,'#102e3d',-.25);

  // Rounded limestone shelf, thin submerged ledge, reeds rooted in one fissure.
  path('M-8 1020 Q15 1015 35 1023 T66 1032 Q83 1036 96 1033 Q118 1034 121 1038 Q143 1042 158 1039 Q147 1049 116 1050 Q67 1052 32 1064 L0 1070Z','#416569');
  path('M-5 982 Q12 975 33 980 Q43 982 55 980 Q65 982 77 986 L84 992 Q74 1000 72 1009 Q51 1013 46 1024 L-5 1039Z','#374d50');
  path('M-5 981 Q11 975 33 979 Q46 982 56 980 Q64 980 76 986 L83 989 Q66 991 57 993 Q36 990 24 994 Q3 995 -5 997Z','#899082');
  path('M-7 1030 Q18 1022 31 1029 Q43 1034 62 1032 L86 1042 111 1047 Q94 1050 91 1056 L73 1064 58 1081 -8 1081Z','#566563');
  stroke('M-3 1005 Q19 1001 31 1002 T58 998 M3 1033 Q23 1027 41 1034 M52 1039 L67 1042 85 1042','#97a397',.86);
  path('M67 986 Q80 986 83 992 Q86 1001 91 1008 L94 1010 Q90 1010 87 1008 Q82 1001 80 995 Q78 990 67 989Z','#8fb2ad');
  stroke('M68 987 Q80 987 82 994 T90 1008','#c2ccc0',.68);
  for(const [dx,dy] of [[7,1.1],[13,2.1],[22,3.8],[33,5.2]]){
    g.beginPath();g.ellipse(93,1011,dx,dy,-.04,.16,4.2);g.strokeStyle='#709a99';g.lineWidth=.58;g.stroke();
  }
  for(const [x,y,ex,ey] of [[33,981,23,950],[34,981,37,935],[36,982,53,946],[38,981,60,964],[32,981,22,961]]){
    path('M'+x+' '+y+' Q'+(x+1)+' '+(ey+9)+' '+ex+' '+ey+' Q'+(x+5)+' '+(ey+11)+' '+(x+1)+' '+y+'Z','#243e42');
  }
  stroke('M36 980 Q44 946 58 940','#425550',.9);oval(60,939.5,4,.85,'#6c7260',-.13);
  // A fine, fixed paper impression, shared with the other Stillwater prints.
  g.save();g.globalAlpha=.46;g.fillStyle=g.createPattern(paper,'repeat');g.fillRect(0,0,w,h);g.restore();
  return canvas;
}

function studioRecipe(scene,seed){
 const r=random(seed),pick=n=>Math.floor(r()*n);
 const palette=pick(palettes.length),mode=pick(lights.length),angle=pick(360),mid=.30+r()*.40;
 const type=pick(scenes[scene].variants.length),flip=r()<.5,texture=pick(treatments[scene].length);
 return {palette,mode,angle,mid,type,flip,texture};
}
function studioPrint(scene,seed,width,height=width*2,settings=studioRecipe(scene,seed)){
 const {palette,mode,angle,mid,type,flip,texture}=settings;
 const canvas=createCanvas(width,height);
 render(canvas,palettes[palette],{mode,angle,mid},{scene,type,seed,flip},defaultFinish(scene,seed^0x2386,texture));
 return canvas;
}
window.makeStudioPrint=studioPrint;
window.printCatalogue={scenes,lights,treatments,stocks,palettes:palettes.map(p=>p.name),studioRecipe};
window.makeParkPrint=makeParkPrint;
window.shoreMotion=shoreMotion;
window.makeCoastPrint=function(view,seed,width=1080,height=width*2,paletteName){
 const canvas=createCanvas(width,height);drawTidalView(canvas,view,seed,coastPalette(paletteName));return canvas;
};
})();
