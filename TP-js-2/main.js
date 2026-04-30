const usuarios = [
{"id":1,"first_name":"Enrica","last_name":"Knowling","email":"eknowling0@diigo.com","gender":"Polygender","ip_address":"0.49.129.82"},
{"id":2,"first_name":"Clemmie","last_name":"Pert","email":"cpert1@tumblr.com","gender":"Male","ip_address":"55.78.120.94"},
{"id":3,"first_name":"Jamey","last_name":"Lisamore","email":"jlisamore2@blogger.com","gender":"Genderfluid","ip_address":"60.22.212.189"},
{"id":4,"first_name":"Peta","last_name":"Elsley","email":"pelsley3@zimbio.com","gender":"Female","ip_address":"223.31.82.188"},
{"id":5,"first_name":"Sherlock","last_name":"Greatham","email":"sgreatham4@blogspot.com","gender":"Male","ip_address":"105.221.246.113"},
{"id":6,"first_name":"Warren","last_name":"McWhirter","email":"wmcwhirter5@china.com.cn","gender":"Male","ip_address":"201.155.203.164"},
{"id":7,"first_name":"Sansone","last_name":"Stallebrass","email":"sstallebrass6@latimes.com","gender":"Male","ip_address":"64.73.9.56"},
{"id":8,"first_name":"Angelo","last_name":"Gidman","email":"agidman7@slate.com","gender":"Male","ip_address":"87.69.13.115"},
{"id":9,"first_name":"Vanni","last_name":"Fishwick","email":"vfishwick8@sogou.com","gender":"Genderfluid","ip_address":"66.172.205.253"},
{"id":10,"first_name":"Lona","last_name":"Rosencwaig","email":"lrosencwaig9@mlb.com","gender":"Female","ip_address":"216.169.62.137"},
{"id":11,"first_name":"Ulla","last_name":"Wagerfield","email":"uwagerfielda@bluehost.com","gender":"Female","ip_address":"75.23.163.131"},
{"id":12,"first_name":"Roobbie","last_name":"Weerdenburg","email":"rweerdenburgb@cnbc.com","gender":"Female","ip_address":"242.34.95.101"},
{"id":13,"first_name":"Madel","last_name":"Coltart","email":"mcoltartc@nasa.gov","gender":"Female","ip_address":"86.244.82.229"},
{"id":14,"first_name":"Connor","last_name":"Dillingstone","email":"cdillingstoned@indiegogo.com","gender":"Male","ip_address":"191.27.87.214"},
{"id":15,"first_name":"Henrieta","last_name":"McPhillimey","email":"hmcphillimeye@homestead.com","gender":"Female","ip_address":"59.20.148.74"},
{"id":16,"first_name":"Katti","last_name":"Zarb","email":"kzarbf@networkadvertising.org","gender":"Female","ip_address":"103.92.106.164"},
{"id":17,"first_name":"Sim","last_name":"Dwane","email":"sdwaneg@usda.gov","gender":"Male","ip_address":"90.72.155.78"},
{"id":18,"first_name":"Layla","last_name":"Langhor","email":"llanghorh@cornell.edu","gender":"Female","ip_address":"170.253.215.237"},
{"id":19,"first_name":"Alidia","last_name":"Lamberteschi","email":"alamberteschii@yale.edu","gender":"Female","ip_address":"130.177.80.218"},
{"id":20,"first_name":"Lyell","last_name":"Byron","email":"lbyronj@youtube.com","gender":"Agender","ip_address":"54.54.138.236"},
{"id":21,"first_name":"Merna","last_name":"Jeenes","email":"mjeenesk@house.gov","gender":"Female","ip_address":"216.64.187.129"},
{"id":22,"first_name":"Constantina","last_name":"Featherbie","email":"cfeatherbiel@pinterest.com","gender":"Female","ip_address":"161.228.252.83"},
{"id":23,"first_name":"Pincas","last_name":"Broadwell","email":"pbroadwellm@nbcnews.com","gender":"Male","ip_address":"206.28.86.64"},
{"id":24,"first_name":"Rori","last_name":"Davidowsky","email":"rdavidowskyn@phoca.cz","gender":"Polygender","ip_address":"248.59.91.190"},
{"id":25,"first_name":"Coretta","last_name":"Gantzman","email":"cgantzmano@amazonaws.com","gender":"Female","ip_address":"102.80.103.11"},
{"id":26,"first_name":"Kliment","last_name":"Outibridge","email":"koutibridgep@soundcloud.com","gender":"Male","ip_address":"190.26.187.26"},
{"id":27,"first_name":"Mireille","last_name":"Woolaston","email":"mwoolastonq@yellowbook.com","gender":"Female","ip_address":"80.245.170.25"},
{"id":28,"first_name":"Alan","last_name":"Croyser","email":"acroyserr@nbcnews.com","gender":"Male","ip_address":"110.181.122.14"},
{"id":29,"first_name":"Elie","last_name":"Wallhead","email":"ewallheads@so-net.ne.jp","gender":"Female","ip_address":"187.13.206.67"},
{"id":30,"first_name":"Enrichetta","last_name":"Jenny","email":"ejennyt@youtu.be","gender":"Female","ip_address":"250.114.139.167"},
{"id":31,"first_name":"Ethan","last_name":"Hocking","email":"ehockingu@goodreads.com","gender":"Non-binary","ip_address":"47.16.15.168"},
{"id":32,"first_name":"Tersina","last_name":"Dowty","email":"tdowtyv@businessweek.com","gender":"Female","ip_address":"87.91.116.169"},
{"id":33,"first_name":"Meridel","last_name":"Bendare","email":"mbendarew@imdb.com","gender":"Female","ip_address":"223.164.18.252"},
{"id":34,"first_name":"Kenton","last_name":"Cotterel","email":"kcotterelx@devhub.com","gender":"Male","ip_address":"125.9.182.99"},
{"id":35,"first_name":"Adham","last_name":"Astill","email":"aastilly@reference.com","gender":"Male","ip_address":"125.186.46.145"},
{"id":36,"first_name":"Starlene","last_name":"Hardan","email":"shardanz@weather.com","gender":"Female","ip_address":"79.7.194.149"},
{"id":37,"first_name":"Junia","last_name":"Cresar","email":"jcresar10@cloudflare.com","gender":"Genderfluid","ip_address":"196.16.80.250"},
{"id":38,"first_name":"Paulie","last_name":"MacDonogh","email":"pmacdonogh11@yandex.ru","gender":"Male","ip_address":"123.211.187.104"},
{"id":39,"first_name":"Mandel","last_name":"Armit","email":"marmit12@meetup.com","gender":"Male","ip_address":"110.128.31.208"},
{"id":40,"first_name":"Teriann","last_name":"Cuseck","email":"tcuseck13@sakura.ne.jp","gender":"Female","ip_address":"204.238.79.136"},
{"id":41,"first_name":"Chad","last_name":"Luto","email":"cluto14@utexas.edu","gender":"Male","ip_address":"51.206.80.98"},
{"id":42,"first_name":"Andreas","last_name":"Maine","email":"amaine15@xing.com","gender":"Male","ip_address":"140.35.22.49"},
{"id":43,"first_name":"Phillipe","last_name":"Linnard","email":"plinnard16@bandcamp.com","gender":"Male","ip_address":"106.25.243.251"},
{"id":44,"first_name":"Gerard","last_name":"Treswell","email":"gtreswell17@slashdot.org","gender":"Male","ip_address":"116.136.253.17"},
{"id":45,"first_name":"Earvin","last_name":"Osgar","email":"eosgar18@fotki.com","gender":"Male","ip_address":"76.84.177.70"},
{"id":46,"first_name":"Corliss","last_name":"Doody","email":"cdoody19@vimeo.com","gender":"Female","ip_address":"61.50.23.204"},
{"id":47,"first_name":"Renado","last_name":"Duesberry","email":"rduesberry1a@bluehost.com","gender":"Male","ip_address":"129.14.211.124"},
{"id":48,"first_name":"Milli","last_name":"Havoc","email":"mhavoc1b@cnbc.com","gender":"Female","ip_address":"102.141.174.88"},
{"id":49,"first_name":"Roi","last_name":"Aiskrigg","email":"raiskrigg1c@spotify.com","gender":"Male","ip_address":"175.58.81.230"},
{"id":50,"first_name":"Reinhold","last_name":"Bazek","email":"rbazek1d@ocn.ne.jp","gender":"Male","ip_address":"166.19.86.231"}
];


const idBuscado = parseInt(prompt("Ingrese el ID del usuario a buscar:"));

const usuarioEncontrado = usuarios.find((user) => {
    return user.id === idBuscado;
});

if (usuarioEncontrado) {
    console.log("Usuario encontrado:");
    console.log(usuarioEncontrado);
} else {
    alert("Usuario no encontrado");
}

const conteoGeneros = usuarios.reduce((acc, user) => {
    const genero = user.gender;

    if (acc[genero]) {
        acc[genero]++;
    } else {
        acc[genero] = 1;
    }

    return acc;
}, {});

console.log("Conteo de usuarios por género:");
console.log(conteoGeneros);