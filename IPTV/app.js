// 3-Digit Keyboard Channel Engine Storage State Context Variables
let channelInputBuffer = "";
let channelInputTimeout = null;

const channels = [
    { name: "BTV", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1735561595482.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1709/output/index.m3u8" },
    { name: "FIFA Plus USA", logo: "https://i.ibb.co.com/vnbkF0r/fifa-world-cup-2026-logo-png-seeklogo-665644.png", url: "https://d2w9q46ikgrcwx.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-of5cbk3sav3w5/v1/sysdata_s_p_a_fifa_7/samsungheadend_us/latest/main/hls/playlist.m3u8" },
    { name: "Jamuna TV Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1735560213832.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1701/output/index.m3u8" },
    { name: "DBC News Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1770186306600.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1728/output/index.m3u8" },
    { name: "Independent Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1739964387847.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1704/output/index.m3u8" },
    { name: "Ekattor Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1739963327549.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1705/output/index.m3u8" },
    { name: "Channel 24 Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1735556516924.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1703/output/index.m3u8" },
    { name: "News 24 Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1770186895850.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1708/output/index.m3u8" },
    { name: "ATN News Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1739962961772.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1706/output/index.m3u8" },
    { name: "Al Jazeera", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1735547218986.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1721/output/index.m3u8" },
    { name: "Star News", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1770189826301.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1710/output/index.m3u8" },
    { name: "Deepto Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1742713000749.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1711/output/index.m3u8" },
    { name: "SATV Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1770187361105.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1720/output/index.m3u8" },
    { name: "Channel 9 Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1770188008067.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1729/output/index.m3u8" },
    { name: "Ekhon Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1770189283848.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1713/output/index.m3u8" },
    { name: "Channel I Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1740567626692.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1723/output/index.m3u8" },
    { name: "ATN Bangla Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1740553740665.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1722/output/index.m3u8" },
    { name: "Bangla Vision Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1735561344354.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1715/output/index.m3u8" },
    { name: "NTV Premium", logo: "https://tstatic.akash-go.com/cms-ui/images/custom-content/1735560841094.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1716/output/index.m3u8" },
    { name: "Bein Sports", logo: "https://s3.aynaott.com/storage/04a56bc13c4c486ad4a4d82a1e00fd73", url: "http://fl1.moveonjoy.com/BEIN_SPORTS/index.m3u8" },
    { name: "KTV Sport Plus", logo: "https://s3.aynaott.com/storage/b54495ee3cdd53ddaa19d1f98120f488", url: "https://kwtsplta.cdn.mangomolo.com/spl/smil:spl.stream.smil/chunklist.m3u8" },
    { name: "SPORTS FIRST TV", logo: "https://s3.aynaott.com/storage/748d28752dcf95740561f1ac39e15fc3", url: "https://d4ddgdmj1cvnm.cloudfront.net/scheduler/scheduleMaster/409.m3u8" },
    { name: "Xtream Sports", logo: "https://s3.aynaott.com/storage/e1749cf3040f11c63e722c941f213927", url: "https://streams2.sofast.tv/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/e0b81a5c-6ab5-48cd-aaa9-f82de4ab5bf9/manifest.m3u8" },
    { name: "Bahrain Sports 1", logo: "https://s3.aynaott.com/storage/f55bea3263be1af187fe1122e4f44142", url: "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8" },
    { name: "DD Sports", logo: "https://s3.aynaott.com/storage/188500190395c4de0e506d518925dcc4", url: "https://cdn-6.pishow.tv/live/13/master.m3u8" },
    { name: "NBC Sports", logo: "https://s3.aynaott.com/storage/0a241a80bf51d2c3b3722531706ce086", url: "https://xumo-xumoent-vc-122-sjv70.fast.nbcuni.com/live/master.m3u8" },
    { name: "WOF 1", logo: "https://s3.aynaott.com/storage/1a580ee2636a0c4761e623bc131ba7a6", url: "https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/hls/amagi_hls_data_rakutenAA-mainstreammediafreesportsintl-rakuten/CDN/master.m3u8" },
    { name: "speed sports 1", logo: "https://s3.aynaott.com/storage/06f5b193bfa4d31310ee934eb3c2222e", url: "https://linear-599.frequency.stream/dist/stirr/599/hls/master/playlist.m3u8" },
    { name: "MORE THEN SPORTS TV", logo: "https://s3.aynaott.com/storage/39174e32d4f8d29a95c881637fe1ecdb", url: "https://mts1.iptv-playoutcenter.de/mts/mts-web/playlist.m3u8" },
    { name: "Oman Sports TV", logo: "https://s3.aynaott.com/storage/33f87783637fc95fdb8837ba9344c9e9", url: "https://partneta.cdn.make.mgmlcdn.com/omsport/smil:omsport.stream.smil/chunklist.m3u8" },
    { name: "R Plus", logo: "https://s3.aynaott.com/storage/9531f970bb7abf30ac2a48f40838c3a1", url: "https://thelegitpro.in/pntv/rplusnews24x7/index.m3u8" },
    { name: "Sangeet Bangla", logo: "https://s3.aynaott.com/storage/80424ce0682e14e7d51e28de33d5f380", url: "https://cdn-4.pishow.tv/live/1143/master.m3u8" },
    { name: "TBS", logo: "https://s3.aynaott.com/storage/45a768728c7514ba59d1a0ccf806e222", url: "https://cdntv.tbs.seoul.kr/tbs/tbs_tv_web.smil/playlist.m3u8" },
    { name: "4k Travel TV", logo: "https://s3.aynaott.com/storage/6ccc7357c3d8d35770732126dd819596", url: "https://streams2.sofast.tv/sofastplayout/33c31ac4-51fa-46ae-afd0-0d1fe5e60a80_0_HLS/master.m3u8" },
    { name: "InTravel", logo: "https://s3.aynaott.com/storage/b35e9c1bcde3e6876892a22f91a9c4b5", url: "https://amg00861-amg00861c10-rakuten-uk-3152.playouts.now.amagi.tv/playlist.m3u8" },
    { name: "Persiana Travel", logo: "https://s3.aynaott.com/storage/be9b48d87dcd7711cac19c17d8e01b27", url: "https://ptravelhls.persiana.live/hls/stream.m3u8" },
    { name: "Travel XP", logo: "https://s3.aynaott.com/storage/a676d2f5ddf6e5f978b3d51876dceecf", url: "https://27c980761ff9437d929e64647afe183a.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RakutenTV-eu_TravelXP/playlist.m3u8" },
    { name: "Wild TV", logo: "https://s3.aynaott.com/storage/597c839e577e81813e44812cedc50892", url: "https://dfhsahpa45kk2.cloudfront.net/scheduler/scheduleMaster/476.m3u8" },
    { name: "Sports Fishing TV", logo: "", url: "https://streams2.sofast.tv/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/eea68b79-bfe2-451e-a227-d637a5b9548a/manifest.m3u8" },
    { name: "MovieSphere", logo: "https://s3.aynaott.com/storage/4d343b446b1e7164bb7239bbe822a570", url: "https://moviesphereuk-samsunguk.amagi.tv/playlist.m3u8" },
    { name: "Rakuten Movies", logo: "https://s3.aynaott.com/storage/22af43810a37af9a151f1e0a23adde63", url: "https://0145451975a64b35866170fd2e8fa486.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-5987/master.m3u8" },
    { name: "World War TV", logo: "https://s3.aynaott.com/storage/1e7dc35fdb26ce3aca17b41fae1aa56f", url: "https://aenetworks-worldwartv-rakuten.amagi.tv/playlist.m3u8" },
    { name: "Cowboy Movie Channel", logo: "https://s3.aynaott.com/storage/cb1ab052f5b733bbf600a7a8e3a1164b", url: "https://streams2.sofast.tv/sofastplayout/32eb332e-f644-46e5-ad91-e55ad80d14f7_0_HLS/master.m3u8" },
    { name: "CMAC TV", logo: "https://s3.aynaott.com/storage/14a329b450239b9a4beaa4953c33367b", url: "https://reflect-vod-cmac.cablecast.tv/live-11/live/stream-2/live.m3u8" },
    { name: "Fox 5", logo: "https://s3.aynaott.com/storage/4f6486854be670f7458ab60d0402ee42", url: "https://tvsen6.fox5/index.m3u8?e=1778976861&u=78be6644-0a65-48ec-81a4-089ac65a2619&token=2a7ad418a6a1541ae9fd81d09f580d95" },
    { name: "Animal Planet HD", logo: "https://s3.aynaott.com/storage/18d95033c5d53fc3b159141a842fdeac", url: "https://tiger-hub.vercel.app@vodzong.mjunoon.tv:8087/streamtest/Animal-Planet-158-3/playlist.m3u8" },
    { name: "Action Hollywood Movies", logo: "https://s3.aynaott.com/storage/baef6dd41c3ee6fabbb59bb8403cc1eb", url: "https://cdn-apse1-prod.tsv2.amagi.tv/linear/amg01076-lightningintern-actionhollywood-samsungnz/playlist.m3u8" },
    { name: "Court TV", logo: "https://s3.aynaott.com/storage/7deacf82c7f75cf7aaee5e0935c3d2c8", url: "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01438-ewscrippscompan-courttv-tablo/playlist.m3u8" },
    { name: "ShemarooTV", logo: "https://s3.aynaott.com/storage/c69d4851784c5fefa6d0117653d227c3", url: "https://cdn-3.pishow.tv/live/230/master.m3u8" },
    { name: "Music India", logo: "https://s3.aynaott.com/storage/20c3a2638df99ece9eb12aabfc03a8c3", url: "https://cdn-2.pishow.tv/live/226/master.m3u8" },
    { name: "Khushboo", logo: "https://s3.aynaott.com/storage/d90eb718a6674494d2dac28e1d96bf44", url: "https://cdn-4.pishow.tv/live/1473/master.m3u8" },
    { name: "Hindi Movie Classic 24", logo: "https://s3.aynaott.com/storage/3132515182ec50091b496fe515564084", url: "https://vods2.aynaott.com/hindimovies/index.m3u8" },
    { name: "Awaaz India", logo: "https://s3.aynaott.com/storage/6f17785db48e7b5fb68b7d441ad3ad10", url: "http://awaazindia.livebox.co.in/AwaazIndaTVhls/Live.m3u8" },
    { name: "DD Bangla", logo: "https://s3.aynaott.com/storage/e5117c508d18adf0a3f2475eb1fd5a9d", url: "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/7ff57cc9046b4c188b51a0d506f36e7f/index_3.m3u8" },
    { name: "Enter 10 Bangla", logo: "https://s3.aynaott.com/storage/2b00567c538d392c8050124f0064c4a1", url: "https://live-bangla.akamaized.net/liveabr/playlist.m3u8" },
    { name: "Dios Te Ve Kids", logo: "https://s3.aynaott.com/storage/6712a3c8a28689cfda4148faf095fa67", url: "https://s.emisoras.tv:8081/diostevekids/index.m3u8" },
    { name: "Kids Pang TV", logo: "https://s3.aynaott.com/storage/bc2a021f901e4d1de4948f314536c1bf", url: "https://newidco-kidspangtv-1-us.roku.wurl.tv/playlist.m3u8" },
    { name: "Saudia Radio", logo: "https://s3.aynaott.com/storage/76d7d7446ee57ec14ff67c1678725d19", url: "https://live.kwikmotion.com/sbrksasaudiaradiolive/srpksasaudiaradio/playlist.m3u8" },
    { name: "ABN", logo: "https://s3.aynaott.com/storage/9882913a8d68aa99c0501b64749d6320", url: "https://mediaserver.abnvideos.com/streams/abnurdu.m3u8" },
    { name: "RTV Islam", logo: "https://s3.aynaott.com/storage/f00eda9194eb13e8ef1d1387889173bf", url: "https://protokolldns.xyz/rtvislamweb554/index.m3u8" },
    { name: "Channel Win", logo: "https://s3.aynaott.com/storage/3458d0d9097a8283a94a13374bcbf5c7", url: "https://cdn-4.pishow.tv/live/229/master.m3u8" },
    { name: "Geo ENT", logo: "https://s3.aynaott.com/storage/e0d54d73e6b9cf211cd760650467e596", url: "https://jk3lz82elw79-hls-live.5centscdn.com/harPalGeo/955ad3298db330b5ee880c2c9e6f23a0.sdp/playlist.m3u8" },
    { name: "AccuWeather", logo: "https://s3.aynaott.com/storage/21992f5e8529a9d2a94b6edf917dbd8f", url: "https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg00684-accuweather-accuweather-plex/playlist.m3u8" },
    { name: "Fox Weather", logo: "https://s3.aynaott.com/storage/6dd20ecde19ea3f6b6cf6c040701973e", url: "https://247wlive.foxweather.com/stream/index.m3u8" },
    { name: "Sky News Weather", logo: "https://s3.aynaott.com/storage/78b7ab973209ec06346cf8acfd8544cd", url: "https://distro001-gb-hls1-prd.delivery.skycdp.com/easel_cdn/ngrp:weather_loop.stream_all/playlist.m3u8" },
    { name: "ATN Music (360p)", logo: "", url: "https://app.ncare.live/c3VydmVyX8RpbEU9Mi8xNy8yMDE0GIDU6RgzQ6NTAgdEoaeFzbF92YWxIZTO0U0ezN1IzMyfvcGVMZEJCTEFWeVN3PTOmdFsaWRtaW51aiPhnPTI/atnmusic.stream/playlist.m3u8" },
    { name: "Green TV (1080p)", logo: "", url: "https://app.ncare.live/c3VydmVyX8RpbEU9Mi8xNy8yMDE0GIDU6RgzQ6NTAgdEoaeFzbF92YWxIZTO0U0ezN1IzMyfvcGVMZEJCTEFWeVN3PTOmdFsaWRtaW51aiPhnPTI2/greentv.stream/live-orgin/greentv.stream/playlist.m3u8" },
    { name: "Desh TV (1080p)", logo: "", url: "https://bozztv.com/rongo/rongo-DeshTV/index.m3u8" },
    { name: "Boishakhi TV", logo: "", url: "https://boishakhi.sonarbanglatv.com/boishakhi/boishakhitv/index.m3u8" },
    { name: "Ekushey TV (480p)", logo: "", url: "https://ekusheyserver.com/etvlivesn.m3u8" },
    { name: "WAZ TV", logo: "", url: "https://tplay.live/originals/ilm-tv/index.m3u8" },
    { name: "Azan TV", logo: "", url: "https://dbcanada.sonarbanglatv.com/azantv/atv/index.m3u8" },
    { name: "Radio Bater BD", logo: "", url: "http://as31.digitalsynapsebd.com:8446/;stream.mp3" },
    { name: "Live Quran TV", logo: "", url: "https://live.kwikmotion.com/sharjahtvquranlive/shqurantv.smil/playlist.m3u8" },
    { name: "FM Radio", logo: "", url: "https://stream.spicefmbd.com/stream.m3u8" },
    { name: "Saudia Arabia", logo: "", url: "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-saudi-tv/2ad66056b51fd8c1b624854623112e43/index.m3u8" },
    { name: "Motor Vision", logo: "", url: "https://mvg-mv-xumo.otteravision.com/mvg/mv/mv.m3u8" },
    { name: "Desh TV", logo: "", url: "https://bozztv.com/rongo/rongo-DeshTV/tracks-v1a1/mono.m3u8" },
    { name: "Arabica TV", logo: "", url: "http://istream.binarywaves.com:8081/hls/arabica/playlist.m3u8" },
    { name: "Bein Sports 1", logo: "", url: "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg02873-kravemedia-mtrspt1-distrotv/playlist.m3u8" },
    { name: "QURAN", logo: "", url: "http://m.live.net.sa:1935/live/quran/playlist.m3u8" },
    { name: "Sunnah Tv", logo: "", url: "http://m.live.net.sa:1935/live/sunnah/chunklist.m3u8?v=1" },
    { name: "G Series Drama", logo: "", url: "https://vods2.aynaott.com/gseriesDrama/tracks-v1a1/mono.ts.m3u8" },
    { name: "BBC Cbeebies", logo: "", url: "https://live20.bozztv.com/giatvplayout7/giatv-209622/index.m3u8" },
    { name: "Cartoon Network", logo: "", url: "https://live20.bozztv.com/giatvplayout7/giatv-209624/index.m3u8" },
    { name: "Saudi Sunnah", logo: "", url: "https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8" },
    { name: "PBS Kids", logo: "", url: "https://2-fss-2.streamhoster.com/pl_140/amlst:200914-1298290/playlist.m3u8" },
    { name: "A SPOR", logo: "", url: "https://rnttwmjcin.turknet.ercdn.net/lcpmvefbyo/aspor/aspor_480p.m3u8" },
    { name: "QURAN RADIOTV SMC", logo: "", url: "https://live.kwikmotion.com/smcquranlive/quranradiolive/playlist.m3u8" },
    { name: "ALMASIRA MUBASHER", logo: "", url: "https://live2.cdnbridge.tv/AlmasirahMubasher/Mubasher_All/playlist.m3u8" },
    { name: "AL EKHBARIA", logo: "", url: "https://cdn-globecast.akamaized.net/live/eds/al_ekhbariya/hls_roku/index.m3u8" },
    { name: "Madani Tv", logo: "", url: "https://streaming.madanichannel.tv/static/streaming-playlists/hls/d3e49b76-ac06-4689-a641-9200445b647f/master.m3u8" },
    { name: "Travel XP English", logo: "", url: "https://travelxp-travelxp-1-eu.rakuten.wurl.tv/playlist.m3u8" },
    { name: "Travel XP English NZ", logo: "", url: "https://travelxp-travelxp-1-nz.samsung.wurl.tv/playlist.m3u8" },
    { name: "AL QAMAR", logo: "", url: "https://streamer3.premio.link/alqamar/playlist.m3u8" },
    { name: "AL EKHBARIA (Alternative)", logo: "", url: "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-al-ekhbaria/297b3ef1cd0633ad9cfba7473a686a06/index.m3u8" },
    { name: "ZB Cartoon", logo: "", url: "https://server.zillarbarta.com/zbcatun/video.m3u8" },
    { name: "Rongeen TV", logo: "", url: "https://server.thelegitpro.in/rongeentv/rongeentv/tracks-v1a1/mono.m3u8" },
    { name: "AL ISTIQAMA", logo: "", url: "https://jmc-live.ercdn.net/alistiqama/alistiqama.m3u8" },
    { name: "Channel 24", logo: "", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1703/output/1703-audio_113332_eng=113200-video=1692000.m3u8" },
    { name: "Ekattor HD 71", logo: "", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1705/output/1705-audio_113352_eng=113200-video=1692000.m3u8" },
    { name: "BAHRAIN QURAN", logo: "", url: "https://5c7b683162943.streamlock.net/live/ngrp:bahrainquran_all/playlist.m3u8" },
    { name: "Amazon SAT", logo: "", url: "https://amazonsat.brasilstream.com.br/hls/amazonsat/index.m3u8" },
    { name: "Sochi 24 HD", logo: "", url: "http://serv30.vintera.tv:8081/sochi/sochi24_tv/playlist.m3u8" },
    { name: "Colors Infinity SD", logo: "", url: "https://livecdn.live247stream.com/joomusic/tv/playlist.m3u8" },
    { name: "Independent TV", logo: "", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1704/output/1704-audio_113342_eng=113200-video=1692000.m3u8" },
    { name: "REAL WILD", logo: "", url: "https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg00426-littledotstudio-realwild-tcl/playlist.m3u8" },
    { name: "FASHION ONE", logo: "", url: "https://b01c02nl.mediatriple.net/videoonlylive/mtkgeuihrlfwlive/u_stream_5c9e2ee6997cb_1/playlist.m3u8" },
    { name: "FASHION ONE (Alt)", logo: "", url: "https://b01c02nl.mediatriple.net/videoonlylive/mtkgeuihrlfwlive/broadcast_5c9e2ee690051.smil/playlist.m3u8" },
    { name: "DW NEWS", logo: "", url: "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/stream02/streamPlaylist.m3u8" },
    { name: "Insight", logo: "", url: "https://insighttv-samsung-us.amagi.tv/playlist.m3u8" },
    { name: "DW English", logo: "", url: "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8?v=1" },
    { name: "Global News (US)", logo: "", url: "https://live.corusdigitaldev.com/groupb/live/3062d0e3-ed4c-4f47-8482-95648250f4b8/live.isml/.m3u8" },
    { name: "T Global News (Canada)", logo: "", url: "https://live.corusdigitaldev.com/groupd/live/49a91e7f-1023-430f-8d66-561055f3d0f7/live.isml/master.m3u8" },
    { name: "DW English _", logo: "", url: "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8" },
    { name: "Iran International(EN)", logo: "", url: "https://dev-live.livetvstream.co.uk/LS-63503-4/chunklist_b1196000.m3u8" },
    { name: "France News 24", logo: "", url: "https://live.france24.com/hls/live/2037179/F24_FR_HI_HLS/master_5000.m3u8" },
    { name: "France 24 English (720p)", logo: "", url: "https://live.france24.com/hls/live/2037218-b/F24_EN_HI_HLS/master_2300.m3u8" },
    { name: "Quran", logo: "", url: "https://download.quranicaudio.com/qdc/abdurrahmaan_as_sudais/murattal/96.mp3" },
    { name: "Al Quran Radio", logo: "", url: "http://66.45.232.131:9994/;stream.mp3" },
    { name: "News Max 2", logo: "", url: "https://nmxlive.akamaized.net/hls/live/529965/Live_1/index.m3u8" },
    { name: "CNN (US)", logo: "", url: "https://turnerlive.warnermediacdn.com/hls/live/586495/cnngo/cnn_slate/VIDEO_0_3564000.m3u8" },
    { name: "NDTV English", logo: "", url: "https://ndtv24x7elemarchana.akamaized.net/hls/live/2003678/ndtv24x7/master.m3u8" },
    { name: "AL Sunnah TV", logo: "", url: "http://m.live.net.sa:1935/live/sunnah/playlist.m3u8" },
    { name: "NDTV NEWS", logo: "", url: "https://ndtv24x7elemarchana.akamaized.net/hls/live/2003678-b/ndtv24x7/master.m3u8" },
    { name: "NDTV Hindi", logo: "", url: "https://ndtvindiaelemarchana.akamaized.net/hls/live/2003679/ndtvindia/master.m3u8" },
    { name: "RTNEWS GLOBAL", logo: "", url: "https://rt-rtd.rttv.com/dvr/rtdoc/playlist.m3u8?v=1" },
    { name: "Press TV Iran", logo: "", url: "https://live.presstv.ir/hls/presstv_5_482/index.m3u8" },
    { name: "EWTN TV", logo: "", url: "https://cdn3.wowza.com/1/ZVBYYXFLLzE0c3NC/Qk1FMURC/hls/qrpsvkxl/720/chunklist.m3u8" },
    { name: "Digital Fashion", logo: "", url: "http://115.187.41.216:8080/hls/digitalfashion/index.m3u8" },
    { name: "Arihant TV", logo: "", url: "https://aasthaott.akamaized.net/110923/smil:arihant.smil/chunklist_b1928000.m3u8" },
    { name: "NK", logo: "", url: "https://amg01218-republictvfast-amg01218c1-samsung-in-1918.playouts.now.amagi.tv/playlist/amg01218-republictvfast-rbangla-samsungin/playlist.m3u8" },
    { name: "Tom & Jarry", logo: "", url: "https://live20.bozztv.com/giatvplayout7/giatv-208314/playlist.m3u8" },
    { name: "RT NEWS USA", logo: "", url: "https://rt-glb.rttv.com/live/rtnews/playlist.m3u8?v=1" },
    { name: "RT News (EN)", logo: "", url: "https://rt-glb.rttv.com/live/rtnews/playlist.m3u8" },
    { name: "Zee Anmol TV", logo: "", url: "http://103.175.73.12:8080/live/256/256_0.m3u8" },
    { name: "Big Magic", logo: "", url: "http://103.175.73.12:8080/live/13/13_0.m3u8" },
    { name: "Zee Action", logo: "", url: "http://103.175.73.12:8080/live/270/270_0.m3u8" },
    { name: "Dhoom Music", logo: "", url: "http://103.175.73.12:8080/live/378/378_0.m3u8" },
    { name: "Goldmines Bollywood", logo: "", url: "http://103.175.73.12:8080/live/52/52_0.m3u8" },
    { name: "Times Of India", logo: "", url: "https://live.sli.ke/live/npnhm84gz9/master.m3u8" },
    { name: "Star Sports 1 HD", logo: "", url: "http://41.205.93.154/STARSPORTS1/index.m3u8" },
    { name: "Hindi Hits HD", logo: "", url: "http://146.59.253.52:8080/hindihitshd/index.m3u8" },
    { name: "AAKASH AATH", logo: "", url: "https://cdn-4.pishow.tv/live/969/master.m3u8" },
    { name: "R Plus Gold", logo: "", url: "https://cdn-4.pishow.tv/live/1231/1231_1.m3u8" },
    { name: "Sheemaroo Bollywood", logo: "", url: "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg00864-shemarooenterta-shemabollywood-ono/playlist.m3u8" },
    { name: "Food Food", logo: "", url: "http://103.175.73.12:8080/live/143/143_0.m3u8" },
    { name: "Action Hollywood Movies", logo: "", url: "https://amg01076-lightningintern-actionhollywood-samsungnz-82rry.amagi.tv/playlist/amg01076-lightningintern-actionhollywood-samsungnz/playlist.m3u8" },
    { name: "Goldmines Movies", logo: "", url: "https://cdn-2.pishow.tv/live/1461/master.m3u8" },
    { name: "Goldmines", logo: "", url: "https://cdn-2.pishow.tv/live/1459/master.m3u8" },
    { name: "YRF Music HD", logo: "", url: "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01412-xiaomiasia-yrfmusic-xiaomi/playlist.m3u8" },
    { name: "Surongo", logo: "", url: "https://pub-d8f5af7f053343ed8295b16a145f6c1c.r2.dev/siam/[FGBDVibes]Surongo.(2023).480p.mkv" },
    { name: "B4U Kadak", logo: "", url: "https://cdn-2.pishow.tv/live/227/master.m3u8" },
    { name: "R Plus News", logo: "", url: "https://thelegitpro.in/pntv/rplusnews24x7/tracks-v1a1/mono.m3u8" },
    { name: "E24", logo: "", url: "http://103.175.73.12:8080/live/159/159_0.m3u8" },
    { name: "9XM", logo: "", url: "http://103.175.73.12:8080/live/155/155_0.m3u8" },
    { name: "Music India", logo: "", url: "http://103.175.73.12:8080/live/158/158_0.m3u8" },
    { name: "Goldmines Movies 2", logo: "", url: "https://cdn-2.pishow.tv/live/1460/master.m3u8" },
    { name: "NHK World", logo: "", url: "http://103.175.73.12:8080/live/417/417_0.m3u8" },
    { name: "Greenland 2: Migration (2026) (Hindi)", logo: "", url: "http://premimum.online/movie/jen12345/jen54321/717746.mp4" },
    { name: "Baallee", logo: "", url: "https://mcncdndigital.com/balleballetv/tracks-v1a1/mono.ts.m3u8" },
    { name: "Antarjal", logo: "", url: "http://103.225.94.27/Infobase/hdd-2/Bangla/Antarjal%20(2023)%201080p%20WEBDL.mp4" },
    { name: "Music Mastii", logo: "", url: "https://live20.bozztv.com/giatvplayout7/giatv-209592/tracks-v1a1/mono.ts.m3u8" },
    { name: "Freelancer", logo: "", url: "http://premimum.online/movie/jen12345/jen54321/353751.mp4" },
    { name: "&Flix HD", logo: "", url: "http://212.102.34.8:9080/AndFlixHD/video.m3u8" },
    { name: "Mardaani 3", logo: "", url: "http://103.225.94.27/Infobase/hdd-3/hindi/Mardaani%203%20(2026)%201080p%20DVDRip.mp4" },
    { name: "MBC tv", logo: "", url: "http://93.184.10.248/MBCBollywood/index.m3u8" },
    { name: "Test", logo: "", url: "http://103.225.94.27/Infobase/hdd-3/Hindi%20Dub/Test%20(2025)%201080p%20WEBDL.mp4" },
    { name: "Jana Nayagan (2026) (Hindi)", logo: "", url: "http://premimum.online/movie/jen12345/jen54321/724489.mp4" },
    { name: "Cowboy tv", logo: "", url: "https://amg17292-amg17292c1-distrotv-us-4170.playouts.now.amagi.tv/playlist/amg17292-tetonridgellc-tetonridgefast-distrotvus/playlist.m3u8" },
    { name: "HBO", logo: "", url: "http://103.213.31.111/HBOHD/index.m3u8" },
    { name: "PTV Sports", logo: "", url: "http://119.156.228.231:9983/stream/channelid/679185749?ticket=DED82FB8AE85893524A1035AAE7CD187020FFA04&profile=pass" },
    { name: "R Plus Gould", logo: "", url: "https://cdn-4.pishow.tv/live/1231/1231_2.m3u8" },
    { name: "Kolkata TV", logo: "", url: "https://cdn.ottlive.co.in/kolkatatv/index.m3u8" },
    { name: "MK Six", logo: "", url: "https://cdn-3.pishow.tv/live/1253/master.m3u8" },
    { name: "ZB Cinema", logo: "", url: "https://server.zillarbarta.com/ZBCINEMA/tracks-v1a1/mono.ts.m3u8" },
    { name: "ZB Kartun", logo: "", url: "https://server.zillarbarta.com/zbcatun/tracks-v1a1/mono.ts.m3u8" },
    { name: "Star News", logo: "", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1710/output/1710-audio_113402_eng=113200-video=3224800.m3u8" },
    { name: "Star Sports-2", logo: "", url: "http://maxotts.maxdigitaltv.com/x-media/C250/master.m3u8" },
    { name: "Party Universe", logo: "", url: "https://nomawnoijl.gpcdn.net/akash/partyuniverse/playlist.m3u8" },
    { name: "Doraemon", logo: "", url: "https://live20.bozztv.com/giatvplayout7/giatv-209902/tracks-v1a1/mono.ts.m3u8" },
    { name: "South Movies", logo: "", url: "https://live20.bozztv.com/giatvplayout7/giatv-209593/tracks-v1a1/mono.ts.m3u8" },
    { name: "Motu Patlu", logo: "", url: "https://live20.bozztv.com/giatvplayout7/giatv-209622/tracks-v1a1/mono.ts.m3u8" },
    { name: "Gopal Bhar", logo: "", url: "https://live20.bozztv.com/giatvplayout7/giatv-209611/tracks-v1a1/mono.ts.m3u8" },
    { name: "Hindi Movies", logo: "", url: "https://live20.bozztv.com/giatvplayout7/giatv-209612/tracks-v1a1/mono.ts.m3u8" },
    { name: "Deepto TV (Alt)", logo: "https://upload.wikimedia.org/wikipedia/en/3/31/Deepto_TV_logo.png", url: "https://byphdgllyk.gpcdn.net/hls/deeptotv/0_1/index.m3u8" },
    { name: "INDEPENDENT TV (gpcdn)", logo: "https://dl.dropbox.com/s/7xwwb8hetz3w8rp/independent_tv.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1704/output/index.m3u8" },
    { name: "Ekattor TV (gpcdn)", logo: "https://s4.gifyu.com/images/imagea02f4314e761661d.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1705/output/index.m3u8" },
    { name: "JAMUNA TV (gpcdn)", logo: "https://dl.dropbox.com/s/k7z1dsec1jfjbkn/jamuna_tv_bd.png", url: "https://owrcovcrpy.gpcdn.net/bpk-tv/1701/output/index.m3u8" }
];

let currentIdx = 0;
const video = document.getElementById('video');
const audioOverlay = document.getElementById('audioOverlay');
const audioPromptBtn = document.getElementById('audioPromptBtn');
let hls = null;

function renderChannels() {
    const listContainer = document.getElementById('channelList');
    listContainer.innerHTML = "";
    channels.forEach((ch, idx) => {
        const card = document.createElement('div');
        card.className = "ch-card" + (idx === currentIdx ? " active" : "");
        card.tabIndex = 0;
        card.onclick = () => switchCh(idx);
        
        card.innerHTML = `
            <div class="ch-info-meta">
                <img class="ch-logo-img" src="${ch.logo}" onerror="this.src='https://via.placeholder.com/32?text=TV'">
                <span>${ch.name}</span>
            </div>
            <span class="ch-num">CH ${idx + 1}</span>
        `;
        listContainer.appendChild(card);
    });
}

function switchCh(idx) {
    if (idx < 0 || idx >= channels.length) return;
    currentIdx = idx;
    
    const cards = document.querySelectorAll('.ch-card');
    cards.forEach((c, i) => {
        if(i === idx) c.classList.add('active'); else c.classList.remove('active');
    });

    document.getElementById('playing-now').innerText = channels[idx].name;
    
    const targetUrl = channels[idx].url;
    if (Hls.isSupported()) {
        if (hls) hls.destroy();
        hls = new Hls({ maxMaxBufferLength: 10, liveSyncDurationCount: 2, capLevelToPlayerSize: true });
        hls.loadSource(targetUrl);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
            video.play().catch(() => { audioOverlay.style.display = "flex"; audioPromptBtn.focus(); });
        });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = targetUrl;
        video.play().catch(() => { audioOverlay.style.display = "flex"; audioPromptBtn.focus(); });
    }
    
    const activeCard = cards[idx];
    if (activeCard) activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function unlockAudio() {
    video.muted = false;
    audioOverlay.style.display = "none";
    video.play();
}

function toggleFullscreen() {
    const container = document.getElementById('videoContainer');
    if (!document.fullscreenElement) {
        container.requestFullscreen().catch(() => {});
    } else {
        document.exitFullscreen();
    }
}

function filterChannels() {
    const query = document.getElementById('chSearch').value.toLowerCase();
    const cards = document.querySelectorAll('.ch-card');
    cards.forEach(card => {
        const nameText = card.querySelector('.ch-info-meta span').textContent.toLowerCase();
        card.style.display = nameText.includes(query) ? 'flex' : 'none';
    });
}

window.addEventListener('keydown', (e) => {
    const key = e.key;
    const keyCode = e.keyCode;

    let parsedNumber = null;
    if (key >= '0' && key <= '9') { parsedNumber = parseInt(key, 10); }
    else if (keyCode >= 48 && keyCode <= 57) { parsedNumber = keyCode - 48; }
    else if (keyCode >= 96 && keyCode <= 105) { parsedNumber = keyCode - 96; }

    if (parsedNumber !== null) {
        channelInputBuffer += parsedNumber.toString();
        if (channelInputBuffer.length > 3) channelInputBuffer = channelInputBuffer.slice(-3);

        const titleElement = document.getElementById('playing-now');
        if (titleElement) titleElement.innerText = "Switching to: " + channelInputBuffer;

        if (channelInputTimeout) clearTimeout(channelInputTimeout);

        channelInputTimeout = setTimeout(() => {
            let targetChannelNum = parseInt(channelInputBuffer, 10);
            let targetIdx = targetChannelNum - 1;

            if (targetIdx >= 0 && targetIdx < channels.length) {
                audioOverlay.style.display = "none";
                switchCh(targetIdx);
            } else {
                if (titleElement && channels[currentIdx]) titleElement.innerText = channels[currentIdx].name;
            }
            channelInputBuffer = "";
            channelInputTimeout = null;
        }, 1000);
        return;
    }
    
    if (key === 'ArrowUp' || keyCode === 38 || keyCode === 427) { 
        e.preventDefault();
        let prevIdx = currentIdx - 1;
        if (prevIdx < 0) prevIdx = channels.length - 1;
        switchCh(prevIdx);
    }
    else if (key === 'ArrowDown' || keyCode === 40 || keyCode === 428) { 
        e.preventDefault();
        let nextIdx = currentIdx + 1;
        if (nextIdx >= channels.length) nextIdx = 0;
        switchCh(nextIdx);
    }
});

function shareMe() {
    const shareText = `Watch ${channels[currentIdx].name} Live on TV MAMA!`;
    if (navigator.share) {
        navigator.share({
            title: 'TV MAMA Live',
            text: shareText,
            url: window.location.href
        }).catch(() => {});
    } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('Stream link copied to clipboard!');
        }).catch(() => {});
    }
}

function initClock() {
    const liveClock = document.getElementById('liveClock');
    if (liveClock) {
        setInterval(() => {
            const now = new Date();
            liveClock.innerText = now.toLocaleTimeString();
        }, 1000);
    }
}

// Startup Init
document.addEventListener('DOMContentLoaded', () => {
    renderChannels();
    switchCh(0);
    initClock();
});
