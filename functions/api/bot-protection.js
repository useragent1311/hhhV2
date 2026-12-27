const STATIC_EXTENSIONS = [
    '.css', '.js', '.mjs', '.png', '.jpg', '.jpeg', '.gif',
    '.svg', '.webp', '.ico', '.woff', '.woff2', '.ttf', '.eot',
    '.otf', '.map', '.json', '.xml',
];

const KNOWN_BOTS = [
    /googlebot\//i, /googlebot-image\//i, /googlebot-mobile\//i,
    /google-inspectiontool\//i, /google-read-aloud\//i, /google-extended\//i,
    /mediapartners-google/i, /bingbot\//i, /bingpreview\//i, /msnbot\//i,
    /yahoo!\s*slurp/i, /yandexbot\//i, /yandex\//i, /baiduspider\//i,
    /baiduspider-image\//i, /duckduckbot\//i, /sogou\s+spider/i,
    /sogou\s+web\s+spider/i, /exabot\//i, /ia_archiver/i, /facebot/i,
    /facebookexternalhit\//i, /twitterbot\//i, /linkedinbot\//i,
    /whatsapp\//i, /telegrambot/i, /discordbot\//i, /slackbot/i,
    /skypeuripreview/i, /pinterest\//i, /applebot\//i, /daumoa\//i,
    /naver/i, /yeti\//i, /yacybot\//i, /seznambot\//i, /coccocbot\//i,
    /semrushbot\//i, /ahrefsbot\//i, /mj12bot\//i, /dotbot\//i,
    /rogerbot\//i, /blexbot\//i, /opensiteexplorer\//i, /lipperhey\//i,
    /seokicks-robot\//i, /seoscannerbot/i, /linkdexbot\//i, /brandverity\//i,
    /proximic\//i, /woobot\//i, /archive\.org_bot/i, /wayback\s+save\s+page/i,
    /httrack\//i, /teleport\s+pro/i, /webcopier\//i, /webzip\//i,
    /offline\s+explorer/i, /siteripper/i, /black\s+widow\//i, /webdevil/i,
    /websucker\//i, /website\s+ripper/i, /sitesucker\//i, /webstripper\//i,
    /webwhacker\//i, /uptimerobot\//i, /pingdom\.com_bot/i, /statuscake\//i,
    /site24x7\//i, /freshpingbot\//i, /hetrixtools\//i, /monitis\//i,
    /newrelic\s+synthetics/i, /datadog\s+synthetics/i,
    /12soso\//i, /1noonbot\//i, /1on1searchbot\//i, /abachobot\//i,
    /abonti\//i, /aboutusbot\//i, /acoonbot\//i, /acquia-crawler/i,
    /adbeat_bot/i, /aipbot\//i, /almaden\//i, /amfibi\//i, /appie\//i,
    /arabot\//i, /asterias\//i, /autoemailspider/i, /becomebot\//i,
    /bigbrother\//i, /biglotron\//i, /birubot\//i, /boitho\.com-bot/i,
    /bruinbot\//i, /btbot\//i, /bulkdabot/i, /bubing\//i, /cfetch\//i,
    /charlotte\//i, /clshttp\//i, /combine\//i, /convera\//i, /covariobot/i,
    /crayfish\//i, /cuasarbot\//i, /dataprovider\.com/i, /deepindex\//i,
    /deusu\//i, /diig\//i, /dittospyder\//i, /dnsgroup\//i, /domaintools/i,
    /dotnetdotcom\//i, /dumbot\//i, /duppies\//i, /ecxi\//i, /edisterbot\//i,
    /egothor\//i, /elfinbot\//i, /envolk\//i, /esribot\//i, /eventmachine/i,
    /evrinid\//i, /exactseek\.com/i, /feedfetcher-google/i, /fireball\//i,
    /followsite\.com/i, /foobot\//i, /gaisbot\//i, /galaxybot\//i,
    /gigabot\//i, /girafabot\//i, /grub\//i, /hamahakki\//i, /hatena\//i,
    /iltrovatore-setaccio/i, /imrbot\//i, /inktomi\s+slurp/i,
    /intelliagent\//i, /internetseer\.com/i, /istellabot\//i, /jbot\//i,
    /jumpbot\//i, /jumpstation\//i, /jyxobot\//i, /k2spider\//i,
    /kazimagesearch/i, /kmbot\//i, /koelewijnbot\//i, /larbin\//i,
    /lecobot\//i, /lexibot\//i, /linkcheck\//i, /lssbot\//i, /ltx71\.com/i,
    /mail\.ru_bot/i, /masscan\//i, /maxamine\//i, /megaindex\//i,
    /metager\//i, /mindjet\//i, /misterbot\//i, /mozdex\//i,
    /msiecrawler\//i, /nutch\//i, /nworm\//i, /nymesis\//i,
    /objectssearch\//i, /ocelli\//i, /omgilibot\//i, /openbot\//i,
    /openindexspider/i, /panubot\//i, /pars\.rs\//i, /picmole\//i,
    /picsearch\//i, /plingbot\//i, /plukkie\//i, /pmbot\//i, /postrank\//i,
    /psbot\//i, /rankivabot\//i, /robofox\//i, /robozilla\//i,
    /safetynet\//i, /sbider\//i, /scanalert\//i, /searchpreview\//i,
    /semanticdiscovery\//i, /seokicks-robot/i, /setoozbot\//i,
    /skimwords\//i, /slySearch\//i, /snoopy\//i, /snappy\//i,
    /sosospider\//i, /spbot\//i, /spinn3r\//i, /sqworm\//i,
    /strikeiron\//i, /surveybot\//i, /synapticwalker\//i, /szukacz\//i,
    /tagoobot\//i, /tapuzbot\//i, /terrawizbot\//i, /thumbnail\.cz/i,
    /trendiction-bot/i, /turnitin\//i, /twiceler\//i, /tygobot\//i,
    /ultraseek\//i, /vagabondo\//i, /vedma\//i, /verifylink\//i,
    /vigilbot\//i, /vikspider\//i, /vivisionbot\//i, /voilabot\//i,
    /vuhuvbot\//i, /wasalive\//i, /watchmouse\//i, /webaltbot\//i,
    /webcorp\//i, /webgatherer\//i, /webinator\//i, /webreaper\//i,
    /webrobots\//i, /webthumb\//i, /webtrace\//i, /webtracker\//i,
    /wired-earth/i, /wonderbot\//i, /wotbox\//i, /x-crawler\//i,
    /xaldon_webspider/i, /xenu('s)?\s+link\s+sleuth/i, /xerka\//i,
    /xqrobot\//i, /y!j-bri/i, /yanga\s+worldsearch\s+bot/i, /yebolbot\//i,
    /yellowjacket\//i, /yesupbot\//i, /yioobot\//i, /yolinkbot\//i,
    /yooglifetchagent/i, /yoono\//i, /yottacars_bot/i, /zedzo\//i,
    /zermelo\//i, /zing-bottabot\//i, /zipppbot\//i, /zoomspider\//i,
    /zuibot\//i, /zumbot\//i, /zyborg\//i, /zyte\//i,
];

const AUTOMATED_TOOLS = [
    /^curl\//i, /^wget\//i, /^libcurl\//i, /^httpie\//i, /^lynx\//i,
    /^links\s/i, /^elinks\//i, /^w3m\//i, /^python-requests\//i,
    /^python-urllib\//i, /^python-httplib\//i, /^python-httpx\//i,
    /^aiohttp\//i, /^pycurl\//i, /^urllib3\//i, /^go-http-client\//i,
    /^java\//i, /^apache-httpclient\//i, /^okhttp\//i, /^reactor-netty\//i,
    /^libwww-perl\//i, /^lwp-request\//i, /^lwp-simple\//i, /^lwp-useragent\//i,
    /^guzzlehttp\//i, /^guzzle\//i, /^node-fetch\//i, /^node-http\//i,
    /^axios\//i, /^undici\//i, /^got\//i, /^superagent\//i, /^cross-fetch\//i,
    /^node-superagent\//i, /^ruby\//i, /^faraday\//i, /^httparty\//i,
    /^mechanize\//i, /^perl\//i, /^php\//i, /^unirest-java\//i,
    /^unirest-python\//i, /^unirest-ruby\//i, /^unirest-php\//i,
    /^unirest-node\//i, /^http-kit\//i, /^clj-http\//i, /^restsharp\//i,
    /^resttemplate\//i, /headlesschrome/i, /phantomjs\//i, /slimerjs\//i,
    /casperjs\//i, /\bselenium\b/i, /\bwebdriver\b/i, /\bpuppeteer\b/i,
    /\bplaywright\b/i, /\bcypress\b/i, /nightwatch\//i, /\btestcafe\b/i,
    /htmlunit\//i, /\bwatir\b/i, /nikto\//i, /sqlmap\//i, /dirbuster\//i,
    /masscan\//i, /\bzap\//i, /burp\s+suite/i, /\bw3af\b/i, /acunetix\//i,
    /\bnessus\b/i, /\bqualys\b/i, /skipfish\//i, /openvas\//i, /scrapy\//i,
    /heritrix\//i, /dataminer\//i, /webscraper\//i, /diffbot\//i,
    /import\.io\//i, /80legs\//i,
];

function checkBot(ua) {
    if (KNOWN_BOTS.some((p) => p.test(ua))) return true;
    if (AUTOMATED_TOOLS.some((p) => p.test(ua))) return true;
    return false;
}

export async function onRequest(context) {
    const url = new URL(context.request.url);
    const path = url.pathname.toLowerCase();

    if (STATIC_EXTENSIONS.some((ext) => path.endsWith(ext))) {
        return context.next();
    }

    const rawUA = context.request.headers.get('user-agent') || '';
    if (checkBot(rawUA)) {
        return new Response('403 Forbidden — Accès refusé.', {
            status: 403,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
    }

    return context.next();
}