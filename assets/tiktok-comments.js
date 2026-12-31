// Doubao-generated Japanese readings; the screenshot remains untouched.
(() => {
  const audioBase = './assets/audio/tiktok-comments/';
  const W = (key, text, reading, romaji, meaning, note = '', rubyParts) => ({key, text, reading, romaji, meaning, note, audio:`${audioBase}words/${key}.mp3?v=20261230-1`, audioSource:'doubao', ...(rubyParts ? {rubyParts} : {})});
  const words = [
    W('kono','この','この','kono','这；这个','放在名词前，指离说话人较近的人或东西。'),
    W('oyofuku','お洋服','おようふく','oyoufuku','衣服；这身衣服','「お」让说法更柔和；这里是在夸对方穿的衣服。',[{text:'お'},{text:'洋服',reading:'ようふく'}]),
    W('ga','が','が','ga','标记主语或喜欢的对象','「お洋服が好き」表示喜欢这身衣服。'),
    W('tondemonaku','とんでもなく','とんでもなく','tondemonaku','非常；特别；喜欢得不得了','原本也可表示离谱、意想不到；这里加强「喜欢」的程度。'),
    W('suki','すき','すき','suki','喜欢','通常写作「好き」。这里用平假名表达喜欢。'),
    W('dee','でぇ','でぇ','dee','「で…」拖长的口语写法','本句「すきでぇ」相当于把「好きで…」的尾音拖长，语气亲昵、随意；不作为标准书面词形。'),
    W('ore','おれ','おれ','ore','我','也写作「俺」，比较随意，多见于男性的口语表达。'),
    W('mo','も','も','mo','也','「おれも」就是「我也一样／我也喜欢」。后面的长横线表示拖长语气。'),
    W('konoko','このこ','このこ','kono ko','这个女孩；这个人','通常写作「この子」。这里亲切地指视频中的女孩，不一定指儿童。'),
    W('no','の','の','no','的','连接前后名词：「このこの服装」就是「这个女孩的穿搭」。'),
    W('fukuso','服装','ふくそう','fukusou','穿搭；服装'),
    W('daissuki','だいっすき','だいっすき','daissuki','超喜欢；特别喜欢','「大好き（だいすき）」的夸张口语写法；加「っ」强调强烈的喜欢。'),
    W('doga','動画','どうが','douga','视频'),
    W('de','で','で','de','通过；在……时','「この動画で」表示通过这个视频；「ウォーミングアップで」表示在热身时。'),
    W('himarichan','ひまりちゃん','ひまりちゃん','Himari-chan','Himari（亲昵称呼）','「ひまり」是人名；「ちゃん」表达亲近、可爱。'),
    W('nokoto','のこと','のこと','no koto','关于……；……这个人','「ひまりちゃんのこと知りました」表示认识／了解到 Himari 这个人；口语省略了「を」。'),
    W('shirimasita','知りました','しりました','shirimashita','知道了；认识了；了解到','「知る」的礼貌过去式；这里指通过视频认识了这个人。',[{text:'知',reading:'し'},{text:'りました'}]),
    W('himarisan','ひまりさん','ひまりさん','Himari-san','Himari（礼貌称呼）','「さん」是常见的礼貌称呼，相比「ちゃん」更客气。'),
    W('ikinari','いきなり','いきなり','ikinari','突然；一上来就'),
    W('warmup','ウォーミングアップ','うぉーみんぐあっぷ','woomingu appu','热身；准备活动','来自英语 warming up；此处指跳舞前的热身。'),
    W('julius','ジュリアスステップ','じゅりあすすてっぷ','Juriasu suteppu','「ジュリアスステップ」舞步','按评论中的舞步名称保留；原图换行把「ジュリ」与「アスステップ」分开，两处点击都显示完整词条。'),
    W('kimeru','決める','きめる','kimeru','漂亮地完成；做出帅气的动作','本义是决定；在舞蹈语境中表示把动作做得很到位。',[{text:'決',reading:'き'},{text:'める'}]),
    W('yatte','やってやって','やってやって','yatte yatte','做吧，做吧；来一个，来一个','「やる」的て形重复，作为催促或请求；截图中的视频字幕也可点。')
  ];
  // Coordinates relative to the untouched 1080 × 2345 image.
  const line = (y, items, h=.019) => items.map(([key,x,w]) => ({key,x,y,w,h}));
  const hotspots = [
    ...line(.2975,[['yatte',.3784,.192]],.0213),
    ...line(.3968,[['kono',.1356,.067],['oyofuku',.203,.107],['ga',.31,.041],['tondemonaku',.351,.208],['suki',.559,.076],['dee',.636,.065]]),
    ...line(.4855,[['ore',.2082,.074],['mo',.2822,.034]],.016),
    ...line(.6032,[['konoko',.1356,.103],['no',.239,.035],['fukuso',.274,.071],['daissuki',.346,.183]]),
    ...line(.7195,[['kono',.1356,.067],['doga',.203,.076],['de',.279,.031],['himarichan',.31,.214],['nokoto',.524,.107],['shirimasita',.631,.183]]),
    ...line(.8401,[['himarisan',.1356,.176],['ikinari',.359,.15],['warmup',.509,.321],['de',.83,.034],['julius',.864,.095]],.016),
    ...line(.8691,[['julius',.1325,.21],['kimeru',.343,.108]])
  ];
  const comments = [
    ['このお洋服がとんでもなくすきでぇ','我真的超级喜欢这身衣服呀……'],
    ['おれもーーーーー','我也一样——！'],
    ['このこの服装だいっすき！','超喜欢这个女孩的穿搭！'],
    ['この動画でひまりちゃんのこと知りました😁','我通过这个视频认识了 Himari。'],
    ['ひまりさん🤣いきなりウォーミングアップでジュリアスステップ決める👏👏👏','Himari 一上来就在热身时漂亮地跳出了「ジュリアスステップ」这个舞步。']
  ];
  const commentAudios = comments.map((_, index) => `${audioBase}sentences/c${String(index + 1).padStart(2, '0')}.mp3?v=20261230-1`);
  window.tiktokCommentLesson = {words,hotspots,comments,commentAudios,image:'./assets/images/tiktok-comments-01.png'};
})();
