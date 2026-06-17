function copaApp() {
    return {
        activeTab: 'countries',
        modalOpen: false,
        selectedCountry: {},

        // AS SELEÇÕES DA COPA (MANTIDAS EXATAMENTE COMO ESTAVAM)
        countries: [
            // GRUPO A
            { id: "bra", name: "Brasil", flag: "public/assets/bandeirasturmachallange/brasil.png", group: "Grupo A", titles: "5 (1958, 1962, 1970, 1994, 2002)", starPlayer: "Neymar Junior", description: "Os pentacampeões chegam com um ataque rápido e muita habilidade para buscar o tão sonhado hexa campeonato mundial." },
            { id: "fra", name: "França", flag: "public/assets/bandeirasturmachallange/frança.png", group: "Grupo A", titles: "2 (1998, 2018)", starPlayer: "Kylian Mbappé", description: "Uma das seleções mais físicas e letais do world, sempre favorita a chegar nas fases finais." },
            { id: "usa", name: "Estados Unidos", flag: "public/assets/bandeirasturmachallange/estados unidos.png", group: "Grupo A", titles: "Nenhum", starPlayer: "Christian Pulisic", description: "Jogando com o apoio da torcida continental, a jovem equipe americana tenta surpreender os gigantes." },
            { id: "mar", name: "Marrocos", flag: "public/assets/bandeirasturmachallange/marrocos.png", group: "Grupo A", titles: "Nenhum", starPlayer: "Achraf Hakimi", description: "Uma das defesas mais solids do futebol mundial, famosa por transições ofensivas ultra rápidas." },

            // GRUPO B
            { id: "arg", name: "Argentina", flag: "public/assets/bandeirasturmachallange/argentina.png", group: "Grupo B", titles: "3 (1978, 1986, 2022)", starPlayer: "Lionel Messi", description: "Com um style de jogo muito competitivo e técnico, a Albiceleste defende sua tradição pesada em Copas." },
            { id: "mex", name: "México", flag: "public/assets/bandeirasturmachallange/mexico.png", group: "Grupo B", titles: "Nenhum", starPlayer: "Santiago Giménez", description: "A seleção mexicana conta com muita raça e o apoio de uma das torcidas mais fanáticas do mundo." },
            { id: "nzl", name: "Nova Zelândia", flag: "public/assets/bandeirasturmachallange/nova zelandia.png", group: "Grupo B", titles: "Nenhum", starPlayer: "Chris Wood", description: "Os All Whites dominam a Oceania e chegam focados em tentar arrancar pontos dos favoritos do grupo." },
            { id: "por", name: "Portugal", flag: "public/assets/bandeirasturmachallange/portugal.png", group: "Grupo B", titles: "Nenhum", starPlayer: "Cristiano Ronaldo", description: "Misturando jovens craques com a lenda CR7, os portugueses buscam o título inédito da sua história." },

            // GRUPO C
            { id: "ned", name: "Holanda", flag: "public/assets/bandeirasturmachallange/holanda.png", group: "Grupo C", titles: "Nenhum", starPlayer: "Virgil van Dijk", description: "A Laranja Mecânica aposta em um system tático muito sólido e em sua defesa experiente." },
            { id: "col", name: "Colômbia", flag: "public/assets/bandeirasturmachallange/colombia.png", group: "Grupo C", titles: "Nenhum", starPlayer: "Luis Díaz", description: "Com futebol alegre e de muita intensidade pelos lados do campo, os colombianos são adversários perigosos." },
            { id: "kor", name: "Coreia do Sul", flag: "public/assets/bandeirasturmachallange/coreia do sul.png", group: "Grupo C", titles: "Nenhum", starPlayer: "Heung-min Son", description: "Uma equipe conhecida pela disciplina tática impecável e velocidade absurda nos contra-ataques." },
            { id: "eng", name: "Inglaterra", flag: "public/assets/bandeirasturmachallange/inglaterra.png", group: "Grupo C", titles: "1 (1966)", starPlayer: "Jude Bellingham", description: "O English Team tem um dos elencos mais valiosos e talentosos do mundo em busca do topo." },

            // GRUPO D
            { id: "uru", name: "Uruguai", flag: "public/assets/bandeirasturmachallange/uruguai.png", group: "Grupo D", titles: "2 (1930, 1950)", starPlayer: "Federico Valverde", description: "A Celeste Olímpica traz a famosa garra charrúa combinada com uma transição ofensiva muito intensa." },
            { id: "aus", name: "Austrália", flag: "public/assets/bandeirasturmachallange/australia.png", group: "Grupo D", titles: "Nenhum", starPlayer: "Harry Souttar", description: "Os Socceroos jogam um futebol de muita força física e bola aérea para surpreender no grupo." },
            { id: "esp", name: "Espanha", flag: "public/assets/bandeirasturmachallange/espanha.png", group: "Grupo D", titles: "1 (2010)", starPlayer: "Lamine Yamal", description: "Futebol baseado na posse de bola, passes rápidos e uma nova geração cheia de pura magia." },

            // GRUPO E
            { id: "sen", name: "Senegal", flag: "public/assets/bandeirasturmachallange/senegal.png", group: "Grupo E", titles: "Nenhum", starPlayer: "Nicolas Jackson", description: "Uma das maiores potências do futebol africano, com elenco forte fisicamente e muito rápido." },
            { id: "can", name: "Canadá", flag: "public/assets/bandeirasturmachallange/canada.jpeg", group: "Grupo E", titles: "Nenhum", starPlayer: "Alphonso Davies", description: "Os canadenses contam com a velocidade absurda de suas alas para quebrar as linhas defensivas." },
            { id: "ksa", name: "Arábia Saudita", flag: "public/assets/bandeirasturmachallange/arabia saudita.png", group: "Grupo E", titles: "Nenhum", starPlayer: "Salem Al-Dawsari", description: "Equipe de muita imposição e que costuma complicar a vida dos favoritos em torneios curtos." },

            // GRUPO F
            { id: "cro", name: "Croácia", flag: "public/assets/bandeirasturmachallange/croacia.png", group: "Grupo F", titles: "Nenhum", starPlayer: "Luka Modrić", description: "Uma equipe experiente, resiliente e que sabe ditar o ritmo de jogo no meio de campo." },
            { id: "jpn", name: "Japão", flag: "public/assets/bandeirasturmachallange/japão.png", group: "Grupo F", titles: "Nenhum", starPlayer: "Kaoru Mitoma", description: "Os Samurais Azuis destacam-se pela velocidade extrema, organization defensiva e transições limpas." },
            { id: "ecu", name: "Equador", flag: "public/assets/bandeirasturmachallange/equador.png", group: "Grupo F", titles: "Nenhum", starPlayer: "Piero Hincapié", description: "Uma seleção jovem, com vigor físico invejável e muita força jogando pelas pontas." },
            { id: "ger", name: "Alemanha", flag: "public/assets/bandeirasturmachallange/alemanha.png", group: "Grupo F", titles: "4 (1954, 1974, 1990, 2014)", starPlayer: "Jamal Musiala", description: "A Nationalelf combina a precisão alemã clássica com o talento individual de suas jovens promessas." },

            // GRUPO G
            { id: "sui", name: "Suíça", flag: "public/assets/bandeirasturmachallange/suiça.png", group: "Grupo G", titles: "Nenhum", starPlayer: "Granit Xhaka", description: "Uma equipe extremamente organizada que raramente comete erros bobos na defense." },
            { id: "egy", name: "Egito", flag: "public/assets/bandeirasturmachallange/egito.png", group: "Grupo G", titles: "Nenhum", starPlayer: "Mohamed Salah", description: "Os Faraós jogam em função da genialidade de seu ponta para decidir jogos difíceis." },
            { id: "pan", name: "Panamá", flag: "public/assets/bandeirasturmachallange/panama.png", group: "Grupo G", titles: "Nenhum", starPlayer: "Adalberto Carrasquilla", description: "A equipe da briga na Concacaf tenta usar a velocidade e contra-ataques para somar pontos." },
            { id: "bel", name: "Bélgica", flag: "public/assets/bandeirasturmachallange/belgica.png", group: "Grupo G", titles: "Nenhum", starPlayer: "Kevin De Bruyne", description: "Os Diabos Vermelhos contam com a genialidade do seu meio-campo para criar chances claras de gol." },

            // GRUPO H
            { id: "gha", name: "Gana", flag: "public/assets/bandeirasturmachallange/gana.png", group: "Grupo H", titles: "Nenhum", starPlayer: "Mohammed Kudus", description: "Os Estrelas Negras trazem criatividade, drible e muita verticalidade ao torneio." },
            { id: "par", name: "Paraguai", flag: "public/assets/bandeirasturmachallange/paraguai.png", group: "Grupo H", titles: "Nenhum", starPlayer: "Julio Enciso", description: "Famosos por sua marcação agressiva e jogo de muita garra e contato físico na defesa." },
            { id: "aut", name: "Áustria", flag: "public/assets/bandeirasturmachallange/austria.png", group: "Grupo H", titles: "Nenhum", starPlayer: "David Alaba", description: "Futebol dinâmico focado em forte pressão e transição rápida para pegar defesas desarmadas." },

            // GRUPO I
            { id: "swe", name: "Suécia", flag: "public/assets/bandeirasturmachallange/suecia.png", group: "Grupo I", titles: "Nenhum", starPlayer: "Viktor Gyökeres", description: "Os suecos contam com um centroavante letal e muita disciplina tática no setor defensivo." },
            { id: "alg", name: "Argélia", flag: "public/assets/bandeirasturmachallange/argelia.png", group: "Grupo I", titles: "Nenhum", starPlayer: "Riyad Mahrez", description: "Habilidade técnica refinada e toque de bola rápido marcam o estilo da seleção argelina." },
            { id: "civ", name: "Costa do Marfim", flag: "public/assets/bandeirasturmachallange/costa do marfim.png", group: "Grupo I", titles: "Nenhum", starPlayer: "Franck Kessié", description: "Os Elefantes trazem uma força física absurda no meio-campo aliada a transições ofensivas rápidas." },
            { id: "uzb", name: "Uzbequistão", flag: "public/assets/bandeirasturmachallange/uzubequistao.png", group: "Grupo I", titles: "Nenhum", starPlayer: "Eldor Shomurodov", description: "A grande surpresa asiática foca em contra-ataques cirúrgicos e muita compactação defensiva." },

            // GRUPO J
            { id: "tun", name: "Tunísia", flag: "public/assets/bandeirasturmachallange/tunisia.png", group: "Grupo J", titles: "Nenhum", starPlayer: "Ellyes Skhiri", description: "Equipe focada em fechar bem os espaços na defesa e usar bolas longas nas costas da zaga." },
            { id: "rsa", name: "África do Sul", flag: "public/assets/bandeirasturmachallange/africa do sul.png", group: "Grupo J", titles: "Nenhum", starPlayer: "Percy Tau", description: "Os Bafana Bafana contam com transições rápidas e jogo apoiado para surpreender as potências." },
            { id: "bih", name: "Bósnia", flag: "public/assets/bandeirasturmachallange/bosnia.png", group: "Grupo J", titles: "Nenhum", starPlayer: "Edin Džeko", description: "Uma equipe com forte jogo de pivô aéreo e marcação extremamente física dentro da grande área." },
            { id: "tur", name: "Turquia", flag: "public/assets/bandeirasturmachallange/turquia.png", group: "Grupo J", titles: "Nenhum", starPlayer: "Hakan Çalhanoğlu", description: "Destaque para o meio-campo técnico e excelente precisão em cobranças de falta e escanteio." },

            // GRUPO K
            { id: "cuw", name: "Curaçau", flag: "public/assets/bandeirasturmachallange/curaçao.png", group: "Grupo K", titles: "Nenhum", starPlayer: "Juninho Bacuna", description: "Com jogadores velozes e muito dinâmicos nas pontas, a seleção caribenha busca fazer história." },
            { id: "ira", name: "Irã", flag: "public/assets/bandeirasturmachallange/ira.png", group: "Grupo K", titles: "Nenhum", starPlayer: "Mehdi Taremi", description: "Consistência na zaga e um atacante de área experiente para definir as poucas chances criadas." },
            { id: "irq", name: "Iraque", flag: "public/assets/bandeirasturmachallange/iraque.jpg", group: "Grupo K", titles: "Nenhum", starPlayer: "Aymen Hussein", description: "A seleção iraquiana impõe um futebol aguerrido e muito forte fisicamente na proteção da zaga." },

            // GRUPO L
            { id: "qat", name: "Catar", flag: "public/assets/bandeirasturmachallange/catar.jpg", group: "Grupo L", titles: "Nenhum", starPlayer: "Akram Afif", description: "A equipe asiática foca no entrosamento de anos e toques rápidos para romper las linhas adversárias." },
            { id: "cze", name: "República Tcheca", flag: "public/assets/bandeirasturmachallange/tcheca.png", group: "Grupo L", titles: "Nenhum", starPlayer: "Tomáš Souček", description: "Uma seleção de muita cookiesistência europeia, forte na bola parada e combatividade constante." }
        ],

        // LISTA DO TOP 10 COM AS EXTENSÕES DO HAALAND E DO VINI JÚNIOR EM .WEBP
        players: [
            { rank: 1, name: "Lamine Yamal", country: "Espanha", overall: 91, role: "Atacante", img: "public/assets/jogadores/yamal.jpg" },
            { rank: 2, name: "Raphinha", country: "Brasil", overall: 90, role: "Atacante", img: "public/assets/jogadores/raphinha.jpg" },
            { rank: 3, name: "Kylian Mbappé", country: "França", overall: 92, role: "Atacante", img: "public/assets/jogadores/mbappe.jpg" },
            { rank: 4, name: "Ousmane Dembélé", country: "França", overall: 86, role: "Atacante", img: "public/assets/jogadores/dembele.jpg" },
            { rank: 5, name: "Harry Kane", country: "Inglaterra", overall: 90, role: "Centroavante", img: "public/assets/jogadores/kane.jpg" },
            { rank: 6, name: "Erling Haaland", country: "Noruega", overall: 91, role: "Centroavante", img: "public/assets/jogadores/haaland.webp" },
            { rank: 7, name: "Michael Olise", country: "França", overall: 85, role: "Meio-Campista", img: "public/assets/jogadores/olise.jpg" },
            { rank: 8, name: "Vitinha", country: "Portugal", overall: 86, role: "Meio-Campista", img: "public/assets/jogadores/vitinha.jpg" },
            { rank: 9, name: "Vinicius Jr.", country: "Brasil", overall: 92, role: "Atacante", img: "public/assets/jogadores/vini jr.webp" },
            { rank: 10, name: "Bukayo Saka", country: "Inglaterra", overall: 87, role: "Atacante", img: "public/assets/jogadores/saka.jpg" }
        ],

        openModal(country) {
            this.selectedCountry = country;
            this.modalOpen = true;
        }
    }
}