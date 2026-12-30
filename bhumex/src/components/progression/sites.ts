import original from './site.json'
export type Point=[number,number]
export type Parcel={id:number;name:string;acres?:number;outline:Point[];kind:'build'|'private'|'water'|'reserve'}
export type Site={name:string;description:string;concept:string;area:string;reference?:string;plots:Parcel[];roads:Point[][];roadWidth:number;proposed:Point[][];bounds:[number,number,number,number];imageSize:[number,number]}
const parcel=(id:number,name:string,outline:Point[],acres?:number,kind:Parcel['kind']='build'):Parcel=>({id,name,outline,acres,kind})
const val:Parcel[]=[
parcel(1,'Academic north-west',[[166,478],[214,478],[242,483],[241,491],[256,492],[258,485],[272,492],[289,492],[290,489],[308,493],[313,485],[348,499],[383,497],[394,493],[394,574],[137,574],[136,560],[157,535]],11.5),
parcel(2,'Academic north-east',[[407,449],[500,511],[510,539],[505,545],[512,590],[407,590]],6),
parcel(3,'Research and learning',[[137,575],[394,575],[394,651],[144,651],[145,634],[137,631]],10.4),
parcel(4,'Sports and student life',[[144,652],[394,652],[394,727],[174,727],[176,708],[158,710],[157,696],[143,694],[144,688],[139,685]],10),
parcel(5,'Teaching and administration',[[407,591],[512,591],[529,588],[533,610],[546,611],[543,676],[548,709],[543,720],[407,720]],10),
parcel(6,'Residential campus',[[407,721],[543,721],[546,737],[553,746],[554,785],[558,792],[560,817],[556,826],[565,826],[588,835],[582,860],[548,854],[537,864],[542,876],[536,881],[538,900],[528,922],[523,923],[524,940],[505,936],[477,926],[449,914],[432,907],[422,909],[414,905],[415,894],[387,885],[381,876],[394,834],[407,833]],17),
parcel(7,'Innovation and athletic campus',[[103,732],[394,728],[394,833],[383,862],[368,858],[359,867],[297,868],[239,858],[234,861],[222,858],[221,846],[168,844],[159,848],[88,855],[97,748]],21.5),
parcel(8,'Private land — excluded',[[169,425],[298,417],[370,421],[394,441],[394,493],[383,498],[348,499],[313,485],[308,493],[290,489],[289,492],[272,492],[258,485],[256,492],[241,491],[242,483],[214,478],[166,478]],8.4,'private'),
parcel(9,'Water body — protected',[[203,578],[236,575],[228,604],[192,607],[196,584]],undefined,'water')]
const west:Point[]=[[230,183],[276,180],[302,181],[304,175],[314,168],[326,169],[345,177],[378,199],[397,203],[414,213],[424,226],[427,234],[422,234],[421,247],[427,257],[438,262],[439,271],[484,264],[521,252],[527,244],[544,248],[559,248],[569,305],[562,306],[575,374],[577,418],[585,476],[589,554],[588,575],[593,626],[575,622],[567,629],[535,629],[520,623],[494,626],[480,591],[478,574],[515,570],[516,551],[512,534],[477,539],[440,537],[435,465],[398,468],[397,487],[381,491],[383,505],[401,503],[405,540],[369,543],[366,512],[360,497],[341,479],[337,483],[316,481],[287,462],[281,432],[281,401],[242,407],[238,380],[276,374],[269,308],[266,198],[229,201]]
const east:Point[]=[[575,308],[681,298],[700,295],[714,296],[750,291],[789,289],[785,273],[796,271],[791,266],[798,264],[801,273],[818,270],[821,275],[844,267],[851,258],[864,255],[864,245],[890,242],[893,255],[903,263],[905,275],[897,279],[900,308],[906,372],[907,385],[926,385],[927,393],[920,400],[934,400],[935,419],[930,455],[945,457],[938,477],[932,493],[921,504],[938,526],[947,539],[956,537],[966,564],[972,578],[972,591],[920,576],[811,551],[737,554],[598,558],[597,526]]
const reserves:Parcel[]=[
parcel(3,'Marked blue parcel',[[471,484],[496,481],[497,490],[472,494]],.28,'reserve'),
parcel(4,'Marked green parcel',[[609,379],[647,375],[649,384],[609,391]],undefined,'reserve'),
parcel(5,'Marked green parcel',[[617,446],[653,444],[654,451],[617,453]],undefined,'reserve'),
parcel(6,'Marked green parcel',[[693,482],[730,479],[731,488],[694,490]],undefined,'reserve'),
parcel(7,'Marked green parcel',[[749,355],[774,351],[778,361],[749,365]],undefined,'reserve'),
parcel(8,'Marked green parcel',[[807,307],[813,306],[814,315],[808,316]],undefined,'reserve'),
parcel(9,'Marked yellow parcel',[[863,315],[890,314],[891,332],[866,335]],undefined,'reserve'),
parcel(10,'Marked yellow parcel',[[593,517],[624,515],[626,543],[596,545]],undefined,'reserve'),
parcel(11,'Marked yellow parcel',[[659,522],[694,516],[698,536],[661,542]],undefined,'reserve'),
parcel(12,'Marked yellow parcel',[[698,534],[735,530],[736,549],[700,553]],undefined,'reserve'),
parcel(13,'Marked green parcel',[[807,505],[834,501],[837,512],[809,516]],undefined,'reserve'),
parcel(14,'Marked green parcel',[[845,521],[861,519],[864,538],[845,540]],undefined,'reserve'),
parcel(15,'Marked green parcel',[[877,461],[892,461],[893,502],[881,505]],undefined,'reserve'),
parcel(16,'Marked yellow parcel',[[883,553],[918,553],[921,564],[885,563]],undefined,'reserve')]
// Pixel coordinates on the supplied Melnallathur plan, including the stepped
// setbacks. The six parcel labels add to 64.11 acres, plus 3.7 for roads.
const melnallathur:Parcel[]=[
 parcel(1,'Plot 01',[[252,402],[294,404],[294,385],[312,387],[315,351],[303,334],[312,282],[320,251],[352,276],[403,295],[450,291],[566,319],[568,565],[268,568.5]],9.87),
 parcel(2,'Plot 02',[[566,319],[577,339],[740,371],[752,407],[803,396],[838,396],[838,415],[866,422],[866,568],[864,564],[860,561.5],[568,565]],7.07),
 parcel(3,'Plot 03',[[866,422],[914,435],[1050,432],[1156,433],[1259,463],[1241,566.5],[1213,562],[1206,603],[1172,687],[1094,672],[1088,702],[1106,707],[1101,751],[866,751]],13.03),
 parcel(4,'Plot 04',[[352,592.5],[834,587],[838,588],[841,592],[841,823],[528,823],[530,778],[572,780],[571,743],[531,742],[481,744],[484.5,817.5],[336,819],[345,800],[360,714],[362,684],[376,682],[376,665],[400,668],[401,638],[396,600],[354,606]],13.05),
 parcel(5,'Plot 05',[[528,823],[841,823],[841,1181],[781,1195],[726.5,1188.5],[742,1066],[735,1035],[682,1035],[678,1055.5],[606,1047.5],[516,1045],[520,1015]],10.75),
 parcel(6,'Plot 06',[[866,751],[1101,751],[1236,768],[1245,779],[1215,847],[1202,901],[1022,887],[1027,931],[968,939.5],[976.5,974],[970,1075],[956,1195],[866,1184]],10.34)
]
const melnallathurRoads:Point[][]=[
 [[257,581],[853.5,574],[853.5,1182.5]],
 [[231,82],[231,195],[239.5,402],[257,581],[277.5,772],[284,926],[283.5,1059],[295,1241],[295,1352]],
 [[291,1178.5],[330,1178.5],[490,1183],[650,1212.5],[714,1239.5],[755,1247],[772,1256],[916,1268.5],[1337,1368]]
]
export const sites:Site[]=[
{name:'Mannur',description:'Sriperumbudur Taluk · Kancheepuram',concept:'Industrial & logistics park',area:'137.26 acres',reference:`${import.meta.env.BASE_URL}progression/mannur.webp`,plots:original.plots.map(p=>parcel(p.id,'Plot '+String(p.id).padStart(2,'0'),p.outline as Point[],p.acres)),roads:original.roads as Point[][],roadWidth:16.5,proposed:[],bounds:[552,296,1054,715],imageSize:[1600,1131]},
{name:'Valasaivettikadu',description:'Thiruvallur Taluk · Thiruvallur',concept:'Integrated educational campus',area:'98 acres (plan title)',plots:val,roads:[[[400,833],[400,449],[412,392],[370,384],[370,198],[346,187],[230,123]],[[215,196],[370,196],[483,217]],[[193,335],[370,335]],[[262,199],[263,419]]],roadWidth:12,proposed:[],bounds:[70,115,535,840],imageSize:[711,1000]},
{name:'Varanavasi & Kunnavakkam',description:'Walajabad Taluk · Kanchipuram',concept:'Industrial & commercial campus',area:'Area unverified',plots:[parcel(1,'West development zone',west),parcel(2,'East development zone',east),...reserves],roads:[[[1000,744],[1022,653],[1021,607],[1164,604],[1218,570]],[[1021,607],[1026,558],[1068,405]],[[1000,744],[1218,570]]],roadWidth:8,proposed:[[[284,306],[563,306]],[[292,414],[575,414]],[[392,205],[402,463]],[[581,352],[901,352]],[[583,432],[932,432]],[[581,515],[925,515]],[[672,301],[677,555]],[[790,291],[800,551]]],bounds:[210,155,1030,610],imageSize:[1417,1000]},
{name:'Melnallathur',description:'Thiruvallur',concept:'Industrial & technology campus',area:'68 acres',plots:melnallathur,roads:melnallathurRoads,roadWidth:25,proposed:[],bounds:[197,63,1162,1330],imageSize:[1930,1476]}
]

