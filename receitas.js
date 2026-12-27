/* Para incluir uma receita, copie um bloco { ... } e troque os textos. "min" cria o botão do timer. */
var RECEITAS=[
{nome:'Arroz branco',tempo:'25 min',rende:'4 pessoas',
 ingredientes:['2 xícaras de arroz','4 xícaras de água quente','2 colheres (sopa) de óleo','2 dentes de alho picados','1 colher (chá) de sal'],
 passos:['Lave o arroz e deixe escorrer.','Aqueça o óleo e doure o alho em fogo médio.','Junte o arroz e refogue por 2 minutos, mexendo.','Coloque a água quente e o sal e espere ferver.',{t:'Abaixe o fogo, tampe deixando uma fresta e cozinhe até a água secar.',min:15},{t:'Desligue e deixe tampado antes de soltar com um garfo.',min:5}]},
{nome:'Omelete de queijo',tempo:'10 min',rende:'1 pessoa',
 ingredientes:['3 ovos','1/2 xícara de queijo ralado ou picado','1 colher (sopa) de manteiga','Sal e pimenta a gosto'],
 passos:['Bata os ovos com um garfo e tempere com sal e pimenta.','Derreta a manteiga na frigideira em fogo médio-baixo.','Despeje os ovos e puxe as bordas para o centro até firmar.',{t:'Espalhe o queijo em uma metade, dobre e deixe derreter.',min:2}]},
{nome:'Panqueca de carne',tempo:'45 min',rende:'4 pessoas',
 ingredientes:['1 xícara de farinha de trigo','1 xícara de leite','2 ovos','1 colher (sopa) de óleo','Sal a gosto','500 g de carne moída','1 cebola picada','2 dentes de alho picados','2 xícaras de molho de tomate'],
 passos:['Bata no liquidificador a farinha, o leite, os ovos, o óleo e uma pitada de sal.','Refogue a cebola e o alho, junte a carne e cozinhe até secar a água e dourar.','Tempere a carne e misture meia xícara do molho.','Em uma frigideira untada, faça discos finos de massa, dourando os dois lados.','Recheie, enrole e arrume em uma travessa com o resto do molho por cima.',{t:'Leve ao forno a 200 °C para aquecer.',min:15}]},
{nome:'Estrogonofe de frango',tempo:'35 min',rende:'4 pessoas',
 ingredientes:['600 g de peito de frango em cubos','1 cebola picada','2 dentes de alho picados','2 colheres (sopa) de óleo','1/2 xícara de molho de tomate','1 colher (sopa) de mostarda','1 xícara de cogumelos (opcional)','1 caixinha de creme de leite','Sal e pimenta a gosto'],
 passos:['Tempere o frango com sal e pimenta.','Aqueça o óleo e doure o frango aos poucos, sem encher a panela.','Junte a cebola e o alho e refogue até murchar.',{t:'Acrescente o molho, a mostarda e os cogumelos e cozinhe em fogo baixo.',min:10},'Confira se o frango está cozido por dentro.','Abaixe bem o fogo, misture o creme de leite e desligue antes de ferver.']},
{nome:'Bolo de cenoura',tempo:'1 h',rende:'12 pedaços',
 ingredientes:['3 cenouras médias picadas (250 g)','3 ovos','3/4 de xícara de óleo','1 e 1/2 xícara de açúcar','2 xícaras de farinha de trigo','1 colher (sopa) de fermento em pó','Cobertura: 4 colheres (sopa) de chocolate em pó','Cobertura: 4 colheres (sopa) de açúcar','Cobertura: 2 colheres (sopa) de manteiga','Cobertura: 4 colheres (sopa) de leite'],
 passos:['Aqueça o forno a 180 °C e unte uma forma com manteiga e farinha.','Bata no liquidificador a cenoura, os ovos e o óleo até ficar liso.','Em uma tigela, misture esse creme com o açúcar e a farinha. Por último, junte o fermento.',{t:'Asse até um palito sair limpo do centro.',min:40},'Ferva os ingredientes da cobertura, mexendo, até engrossar um pouco. Despeje sobre o bolo.']},
{nome:'Brigadeiro',tempo:'20 min',rende:'25 unidades',
 ingredientes:['1 lata de leite condensado','3 colheres (sopa) de chocolate em pó','1 colher (sopa) de manteiga','Chocolate granulado'],
 passos:['Misture o leite condensado, o chocolate e a manteiga na panela, ainda com o fogo desligado.',{t:'Cozinhe em fogo baixo, sem parar de mexer, até desgrudar do fundo.',min:10},'Passe para um prato untado e espere esfriar.','Unte as mãos, enrole e passe no granulado.']}
];
