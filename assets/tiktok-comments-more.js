// Keep each supplied screenshot intact; overlay vocabulary hotspots only.
(() => {
  const word=(key,text,reading,romaji,meaning,note='')=>({key,text,reading,romaji,meaning,note});
  const line=(y,items,h=38)=>items.map(([key,x,w])=>({key,x:x/942,y:y/2048,w:w/942,h:h/2048}));
  const p5={number:5,title:'洗发水与美容院',imageWidth:1080,imageHeight:2345,
    caption:'原图保持不变。「いち髪」和「YORU」是洗发护发品牌；点击词语查看本句中的意思。',
    words:[
      word('kami','髪','かみ','kami','头发'),
      word('sarasara','さらさら','さらさら','sarasara','柔顺；顺滑','这里形容头发顺滑、不打结的感觉。'),
      word('shampu','シャンプー','しゃんぷー','shanpuu','洗发水'),
      word('nani','何','なに','nani','什么','这里是在问用什么洗发水。'),
      word('tsukatteru','使ってる','つかってる','tsukatteru','正在用；平时用','「使っている」省略「い」的口语形式。'),
      word('noo','のー','のー','noo','……呀？；……呢？','句末提问，长音让语气显得亲近、随意。'),
      word('ima','今','いま','ima','现在'),
      word('wa','は','わ','wa','说到……；标出话题','作助词时写「は」，读「わ」。这里谈的是现在用的洗发水。'),
      word('ichikami','いち髪','いちかみ','Ichikami','Ichikami（洗发护发品牌）','这是品牌名，不是指一根头发。'),
      word('yakedo','やけど','やけど','yakedo','虽然……，不过……（方言）','这里相当于标准日语「だけど」，不是「火伤」的意思。'),
      word('yoru','YORU','よる','YORU','YORU（洗发护发品牌）','按日语品牌读音「ヨル」朗读。'),
      word('noga','のが','のが','no ga','……那个更……','「YORUのが好き」省略了「ほう」等成分，意思是更喜欢 YORU。'),
      word('suki','好き','すき','suki','喜欢'),
      word('yatta','やった','やった','yatta','是……；曾经……（方言）','「好きやった」相当于「好きだった」。这里不是欢呼的「太好了」。'),
      word('kara','から','から','kara','因为……','解释下次要换回 YORU 的理由。'),
      word('tsugi','次','つぎ','tsugi','下次；下一回'),
      word('mata','また','また','mata','再；又'),
      word('ni','に','に','ni','标出换回的目标','「YORUに戻す」就是换回 YORU。'),
      word('modosu','戻す','もどす','modosu','换回；恢复成原来的','这里指把洗发水换回之前用的品牌。'),
      word('dokono','どこの','どこの','doko no','哪里的；哪家的','「どこの美容室」是在问哪家美发店。'),
      word('biyoshitsu','美容室','びようしつ','biyoushitsu','美发店；美容院','这里指剪发、做发型的店。'),
      word('kayotteMasuka','通ってますか','かよってますか','kayotte masu ka','平时去哪家？；在固定去吗？','「通っていますか」的口语省略，询问经常去的店。'),
      word('koko','ここ','ここ','koko','这里','配合回复中的照片，意思是这家店。'),
      word('desu','です','です','desu','是……（礼貌说法）')
    ],
    comments:[
      ['髪さらさら！！！ シャンプー何使ってるのー(>ω<)','头发好柔顺！你用什么洗发水呀？'],
      ['今はいち髪やけどYORUのが好きやったから次またYORUに戻す！！','现在用的是 Ichikami，不过我之前更喜欢 YORU，所以下次再换回 YORU！'],
      ['どこの美容室通ってますか？','你平时去哪家美发店呀？'],
      ['ここです✨','就是这家。']
    ],
    readings:['かみさらさら！しゃんぷー、なにつかってるのー？','いまはいちかみやけど、よるのがすきやったから、つぎまたよるにもどす！','どこのびようしつかよってますか？','ここです。'],
    hotspots:[
      ...line(824,[['kami',125,34],['sarasara',159,137],['shampu',396,164],['nani',560,34],['tsukatteru',594,136],['noo',730,66]]),
      ...line(1003,[['ima',198,34],['wa',232,33],['ichikami',265,101],['yakedo',366,100],['yoru',466,90],['noga',556,67],['suki',623,66],['yatta',689,102],['kara',791,68],['tsugi',859,34]]),
      ...line(1068,[['mata',198,68],['yoru',266,92],['ni',358,34],['modosu',392,68]]),
      ...line(1310,[['dokono',125,103],['biyoshitsu',228,102],['kayotteMasuka',330,202]]),
      ...line(1487,[['koko',198,68],['desu',266,68]])
    ]};
  const p6={number:6,title:'背部护理与穿搭',imageWidth:1080,imageHeight:2345,
    caption:'原图保持不变。跨行的「おすすめ」两处都能点；护理内容只解释截图评论，不表示疗效判断。',
    words:[
      word('senaka','背中','せなか','senaka','背部；后背'),
      word('kireisugiru','綺麗すぎる','きれいすぎる','kirei sugiru','太好看了；太漂亮了','「すぎる」在这句夸赞中加强程度。'),
      word('nanika','何か','なにか','nanika','什么；某种','这里问有没有做某种护理。'),
      word('kea','ケア','けあ','kea','护理；保养'),
      word('toka','とか','とか','toka','……之类','给出护理这个例子，语气较随意。'),
      word('shitetari','してたり','してたり','shitetari','有在做……之类的事','「していたり」的口语省略，与后面的「しますか」组成提问。'),
      word('shimasuka','しますか','しますか','shimasu ka','会做吗？；有做吗？'),
      word('meccha','めっちゃ','めっちゃ','meccha','很；特别；超级','常见的随意口语。'),
      word('nikibi','ニキビ','にきび','nikibi','痘痘；粉刺'),
      word('dekiyasukute','できやすくて','できやすくて','deki yasukute','容易长……，所以……','「背中ニキビできやすくて」省略了一些助词，意思是背上很容易长痘。'),
      word('senakyua','セナキュア','せなきゅあ','Senakyua','Senacure（评论提到的护理产品名）','保留评论者的产品名与推荐说法，不据此作疗效判断。'),
      word('osusume','おすすめ','おすすめ','osusume','推荐；值得试试的','原图分成行末的「お」与下一行「すすめ」，两处对应完整词。'),
      word('miochan','みおちゃん','みおちゃん','Mio-chan','Mio（亲切称呼）','「ちゃん」是熟悉、亲近的称呼后缀。'),
      word('toppusu','トップス','とっぷす','toppusu','上衣'),
      word('dokono','どこの','どこの','doko no','哪家的；哪个品牌的','这里在问上衣在哪里买的、是哪个品牌。'),
      word('desuka','ですか','ですか','desu ka','是……吗？（礼貌提问）'),
      word('shein','SHEIN','しーいん','SHEIN','SHEIN（服装购物品牌）','按日语常用品牌读音「シーイン」朗读。'),
      word('kyo','今日','きょう','kyou','今天'),
      word('youtube','YouTube','ゆーちゅーぶ','YouTube','YouTube（视频平台）'),
      word('de','で','で','de','在……平台上','这里表示视频会在 YouTube 上发布。'),
      word('agaru','あがる','あがる','agaru','上传；发布出来','口语中谈视频「上がる」，通常指视频上线、发布。'),
      word('chodo','ちょうど','ちょうど','choudo','刚好；正好'),
      word('ima','今','いま','ima','现在'),
      word('kami','髪','かみ','kami','头发'),
      word('kurippu','クリップ','くりっぷ','kurippu','发夹；夹子','这里指夹住头发用的夹子。'),
      word('tomeyoto','止めようと','とめようと','tomeyou to','正打算固定住……','「ようとする」表示正要、打算做某事。这里指用发夹夹住头发。'),
      word('shiteta','してた','してた','shiteta','当时正在做；刚才在做','「していた」省略「い」的口语形式。')
    ],
    comments:[
      ['背中綺麗すぎる何かケアとかしてたりしますか😭','后背也太漂亮了！你有做什么护理吗？'],
      ['めっちゃ背中ニキビできやすくてセナキュアおすすめ！','我背上特别容易长痘，推荐 Senacure！（这是评论者的推荐。）'],
      ['みおちゃん！トップスどこのですか😭','Mio！上衣是哪家的呀？'],
      ['SHEIN! 今日YouTubeであがる！','SHEIN！今天会在 YouTube 上发出来！'],
      ['ちょうど今髪クリップで止めようとしてた!!','我刚好正打算用发夹把头发夹起来！']
    ],
    readings:['せなかきれいすぎる。なにかけあとかしてたりしますか？','めっちゃせなかにきびできやすくて、せなきゅあおすすめ！','みおちゃん！とっぷすどこのですか？','しーいん！きょうゆーちゅーぶであがる！','ちょうどいまかみくりっぷでとめようとしてた！'],
    hotspots:[
      ...line(823,[['senaka',125,66],['kireisugiru',191,164],['nanika',355,68],['kea',423,67],['toka',490,68],['shitetari',558,132],['shimasuka',690,135]]),
      ...line(1002,[['meccha',198,133],['senaka',331,68],['nikibi',399,101],['dekiyasukute',500,198],['senakyua',698,169],['osusume',867,33]]),
      ...line(1067,[['osusume',198,100]]),
      ...line(1307,[['miochan',125,165],['toppusu',330,132],['dokono',462,101],['desuka',563,99]]),
      ...line(1488,[['shein',198,108],['kyo',332,66],['youtube',398,143],['de',541,33],['agaru',574,100]]),
      ...line(1731,[['chodo',125,132],['ima',257,34],['kami',291,33],['kurippu',324,133],['de',457,33],['tomeyoto',490,163],['shiteta',653,100]])
    ]};
  const p7={number:7,title:'发夹品番与练习评论',imageWidth:1080,imageHeight:2345,
    caption:'原图保持不变。跨行的「探したら」两处都能点；「笑」表示网络文字中的笑意，整句不逐字朗读笑声标记。',
    words:[
      word('shein','SHEIN','しーいん','SHEIN','SHEIN（服装购物品牌）'),
      word('no','の','の','no','的；连接两个名词','这里说明是 SHEIN 的发夹。'),
      word('kurippu','クリップ','くりっぷ','kurippu','发夹；夹子'),
      word('hinban','品番','ひんばん','hinban','货号；商品编号'),
      word('oshiete','教えて','おしえて','oshiete','告诉我；请教我','「教える」的て形，这里请求对方告诉商品编号。'),
      word('hoshii','欲しい','ほしい','hoshii','想要；希望……','「教えて欲しい」表示希望对方告诉自己。'),
      word('desu','です','です','desu','……（礼貌结尾）'),
      word('miushinatta','みうしなった','みうしなった','miushinatta','找不到了；看丢了','通常写作「見失った」。这里说暂时找不到之前那件商品。'),
      word('demo','でも','でも','demo','但是；不过'),
      word('kore','これ','これ','kore','这个'),
      word('ninkina','人気な','にんきな','ninki na','很受欢迎的','口语中这样修饰后面的「やつ」；较规范的说法常用「人気の」。'),
      word('yatsu','やつ','やつ','yatsu','那个东西；那款','随意口语，这里指那款发夹。'),
      word('yakara','やから','やから','yakara','因为是……（方言）','相当于标准日语「だから」。'),
      word('sagashitara','探したら','さがしたら','sagashitara','如果找找；去搜一下的话','原图跨行分成「探」和「したら」，两处对应完整表达。'),
      word('sugu','すぐ','すぐ','sugu','很快；马上'),
      word('mitsukaru','見つかる','みつかる','mitsukaru','找到；能被找到'),
      word('hazu','はず','はず','hazu','应该……；按理会……','表达有理由的推测，不是保证一定能找到。'),
      word('mite','見て','みて','mite','看了；看着','这里指看了这个示范。'),
      word('renshu','練習','れんしゅう','renshuu','练习'),
      word('shiteta','してた','してた','shiteta','当时在做；之前在做','「練習してた」就是之前在练习。'),
      word('kara','から','から','kara','因为……'),
      word('doga','動画','どうが','douga','视频'),
      word('dashitekurete','出してくれて','だしてくれて','dashite kurete','发出来给我们看；谢谢你发布','「くれる」表示对方的行动让说话人受益，这里带感谢的心情。'),
      word('ureshii','嬉しい','うれしい','ureshii','开心；高兴'),
      word('wara','笑','わら','wara','笑；哈哈（网络文字）','评论里表示带着笑意；作为文字用语可读「わら」，聊天或整句朗读通常不逐个读出。')
    ],
    comments:[
      ['SHEINのクリップ品番教えて欲しいです🥺','想请你告诉我 SHEIN 那个发夹的货号。'],
      ['みうしなった！！でもこれ人気なやつやから探したらすぐ見つかるはず！','我找不到了！不过这款很热门，去搜一下应该很快就能找到！'],
      ['これ見て練習してたから動画出してくれて嬉しい笑笑笑','我之前看着这个练习，所以你发出视频来我很开心，哈哈哈。']
    ],
    readings:['しーいんのくりっぷ、ひんばんおしえてほしいです。','みうしなった！でもこれにんきなやつやから、さがしたらすぐみつかるはず！','これみてれんしゅうしてたから、どうがだしてくれてうれしい。'],
    hotspots:[
      ...line(808,[['shein',125,105],['no',230,33],['kurippu',263,132],['hinban',395,67],['oshiete',462,100],['hoshii',562,100],['desu',662,67]]),
      ...line(989,[['miushinatta',198,198],['demo',465,66],['kore',531,66],['ninkina',597,99],['yatsu',696,66],['yakara',762,100],['sagashitara',862,33]]),
      ...line(1054,[['sagashitara',198,100],['sugu',298,66],['mitsukaru',364,132],['hazu',496,66]]),
      ...line(1293,[['kore',125,66],['mite',191,66],['renshu',257,66],['shiteta',323,100],['kara',423,66],['doga',489,66],['dashitekurete',555,197],['ureshii',752,100],['wara',852,34]]),
      ...line(1358,[['wara',125,34],['wara',159,34]])
    ]};
  const readings={髪:'かみ',何:'なに',好:'す',次:'つぎ',戻:'もど',美容室:'びようしつ',通:'かよ',背中:'せなか',綺麗:'きれい',今日:'きょう',止:'と',品番:'ひんばん',教:'おし',欲:'ほ',人気:'にんき',探:'さが',見:'み',練習:'れんしゅう',動画:'どうが',出:'だ',嬉:'うれ',笑:'わら'};
  const rubyParts=text=>(text.match(/[一-龯]+|[ァ-ヺ]|[^一-龯ァ-ヺ]+/gu)||[]).map(text=>{
    if(readings[text])return {text,reading:readings[text]};
    if(/^[ァ-ヺ]$/u.test(text))return {text,reading:String.fromCodePoint(text.codePointAt(0)-0x60)};
    return {text};
  });
  const sources=[p5,p6,p7].map(source=>{
    const code=String(source.number).padStart(2,'0'),base=`./assets/audio/tiktok-comments-${code}/`;
    source.image=`./assets/images/tiktok-comments-${code}.png`;
    source.words=source.words.map(w=>({...w,rubyParts:rubyParts(w.text),audio:`${base}words/${w.key}.mp3?v=20261230-4`,audioSource:'doubao'}));
    source.commentAudios=source.comments.map((_,i)=>`${base}sentences/c${String(i+1).padStart(2,'0')}.mp3?v=20261230-4`);
    return source;
  });
  window.tiktokCommentExtraLessons.push(...sources);
})();
