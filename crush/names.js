// Common men's first names. A name from this list gets a man; any other name can get anyone.
// Names that are as often a woman's (Alex, Sam, Sasha, Jordan) are left out on purpose.
export const MEN = new Set(`aaron abdul abraham adam adrian ahmed aidan alan albert alejandro alexander alexey ali allen alvaro amir
anatoly andre andrei andrew andrey andy angel anthony anton antonio arjun arman arthur artem artur arturo austin
barry ben benjamin bernard bill billy bob bobby boris brad bradley brandon brendan brett brian bruce bruno bryan
caleb calvin cameron carl carlos cesar chad charles charlie chris christian christopher chuck clarence clifford cody colin connor
conor craig cristian cristiano curtis
dale damian damon dan daniel danil danny darren dave david dean declan denis dennis derek diego dima dmitriy dmitry dominic don
donald douglas dustin dwayne dylan
earl eddie edgar eduardo edward edwin egor elias elijah eliot elliot emil emmanuel eric erik ernest ethan eugene evan evgeny
fabian felipe felix fernando finn francisco frank fred frederick
gabriel gareth garrett gary gavin george gerald german giorgio giovanni glen gordon graham grant greg gregory grigory guillermo gustavo
hamza harold harry hassan hector henry herbert howard hugh hugo hunter
ian ibrahim igor ilya imran isaac isaiah ismael ivan
jack jacob jaime jake james jamie jared jason javier jay jeff jeffrey jeremy jerome jerry jesse jesus jim jimmy joe joel joey john
johnny jon jonathan jorge jose joseph josh joshua juan julian julio justin
karim karl keith ken kenneth kevin kirill konstantin kurt kyle
lance larry lars laurence lawrence lee leo leon leonard leonardo leroy lev liam lloyd logan lorenzo louis lucas luigi luis luke
maksim malcolm manuel marc marcel marco marcus mario mark martin marvin mason mateo matt matthew matvey mauricio max maxim maximilian
melvin michael michel miguel mike mikhail miles mitchell mohamed mohammad mohammed muhammad mustafa
nate nathan nathaniel neil nelson nicholas nick nicolas niels nikita nikolai nikolay noah norman
oleg oliver olivier omar oscar owen
pablo patrick paul pavel pedro peter philip phillip pierre
rafael rahul raj ralph ramon randy raul raymond reginald ricardo richard rick ricky rob robert roberto rodney rodrigo roger roland
roman ron ronald ross roy ruben rudolf ruslan russell ryan
samuel santiago scott sean sebastian sergei sergey sergio seth shane shaun shawn simon spencer stan stanislav stanley stefan
stephen steve steven stuart
tanner ted terrence terry theo theodore thomas tim timofey timothy tobias todd tom tommy tony travis trevor tristan troy tyler
vadim valentin vasily victor vincent vitaly vlad vladimir vladislav vyacheslav
wade wallace walter warren wayne wesley will william willie wyatt
xavier yakov yaroslav yegor yuri yury yusuf
zach zachary
александр алексей анатолий андрей антон аркадий арсений артем артур богдан борис вадим валентин валерий василий виктор виталий
владимир владислав всеволод вячеслав геннадий георгий герман глеб григорий даниил данил данила денис дмитрий дима егор евгений
захар иван игорь илья кирилл константин лев леонид макар макс максим марат марк матвей михаил миша никита николай олег павел петр
родион роман ростислав руслан савелий саня семен сергей серж станислав степан тарас тимофей тимур федор филипп эдуард юрий яков ярослав`
  .split(/\s+/));

// The first word of what was typed, without accents and in small letters.
export const isMan = (typed) => {
  const first = typed.trim().toLowerCase().replace(/ё/g, "е").split(/[\s\-_.,0-9]+/).find(Boolean) || "";
  return MEN.has(first) || MEN.has(first.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC"));
};
