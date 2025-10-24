const glasses= [
{id:'112131',model:'Hola',inventory: 2,desc:'משקף טורקיז יפיפה בעיצוב חדשני עם ידיות מנומרו ',color:'turquoise',price:650,img:"../img/catalogImg/112131.png",type:'general'},
{id:'151743',model:'Nola',inventory: 3,desc:'משקף כחול יפה נותן לילד צבע ומוסיף חיות לפרצוף מיחוד במינו!!! ',color:'blue',price:770,img:"../img/catalogImg/151743.png",type:'BOYS'},
{id:'179652',model:'Nush',inventory: 3,desc:'משקף ורוד יפה מחמיא לפנים דגם חדשני',color:'pink',price:580,img:"../img/catalogImg/179652.png",type:'GIRLS'},
{id:'254783',model:'Toyo',inventory: 3,desc:'משקף מתוק לבנות בצבע ורוד שובה לבבות',color:'pink',price:640,img:"../img/catalogImg/254783.png",type:'GIRLS'},
{id:'352741',model:'Tannana',inventory: 3,desc:'משקף טורקיז יפיפה בעיצוב חדשני עם ידיות חזזקקות ',color:'light-blue',price:870,img:"../img/catalogImg/352741.png",type:'BOYS'},
{id:'456123',model:'Tannana',inventory: 3,desc:'משקף יפיפה נוח ומתאים לילדים צבעו מתמזג עם הפנים הצעירות באופן יוצא מן הכלל',color:'silver-black',price:650,img:"../img/catalogImg/456123.png",type:'general'},
{id:'145825',model:'Tannana',inventory: 3,desc:'משקף יפיפה נוח ומתאים לילדים צבעו מתמזג עם הפנים הצעירות באופן יוצא מן הכלל',color:'mottled',price:490,img:"../img/catalogImg/145825.png",type:'general'},
{id:'251763',model:'Tannana',inventory: 3,desc:'משקף צבעוני יפה מוסיף צבע לפנים מעוצב ביד אומן',color:'orange',price:670,img:"../img/catalogImg/251763.png",type:'general'},
{id:'147258',model:'Tannana',inventory: 3,desc:'משקף מיוחד מתאים בדיוק בשבילך דגם נוסטלגי בשילוב חדשני',color:'orange',price:750,img:"../img/catalogImg/147258.png",type:'general'},
{id:'258369',model:'Tannana',inventory: 3,desc:'משקף אפור נותן טעם אך משאיר בפנים של הילד את הצבע הטבעי בשילוב צבעים עדין ומחמיא',color:'gray',price:480,img:"../img/catalogImg/258369.png",type:'general'},
{id:'369147',model:'Tannana',inventory: 3,desc:'משקף מתוק וורוד לילדות שיבליט את החן והיופי של הילדה דגם חדשני',color:'pink',price:650,img:"../img/catalogImg/369147.png",type:'GIRLS'},
{id:'147369',model:'Tannana',inventory: 3,desc:'משקף יפיפה מעוצב ברמה מעל יש בו עדינות ומשווה לילד מראה אצילי במיוחד',color:'blue-silver',price:710,img:"../img/catalogImg/147369.png",type:'BOYS'},
{id:'258147',model:'Tannana',inventory: 3,desc:'משקף כחול יפה נותן לילד צבע ומוסיף חיות לפרצוף מיחוד במינו!!!',color:'blue',price:450,img:"../img/catalogImg/258147.png",type:'BOYS'},
{id:'369258',model:'Tannana',inventory: 3,desc:'משקף שחור נוח מעוצב בעיצוב חדשני ומאיר',color:'black',price:720,img:"../img/catalogImg/369258.png",type:'general'},
{id:'147259',model:'Tannana',inventory: 3,desc:'משקף טורקיז יפיפה בעיצוב חדשני עם ידיות מנומרו ',color:'light-blue',price:600,img:"../img/catalogImg/147259.png",type:'general'},
{id:'258753',model:'Tannana',inventory: 3,desc:'משקף סגול יפיפה בעיצוב חדשני עם ידיות נוחות ואיכותיות ',color:'purple',price:530,img:"../img/catalogImg/258753.png",type:'general'},
{id:'785923',model:'Tannana',inventory: 3,desc:'משקף חום יפיפה איכותי ונשמר לאורך זמן מתאים לילדים בגלל חוזקו ',color:'brown',price:800,img:"../img/catalogImg/785923.png",type:'SUNGLASSES'},
]

let glassesJSON=JSON.stringify(glasses)
localStorage.setItem('glasses',glassesJSON)
