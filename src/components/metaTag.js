import React, { useEffect } from "react";
import { useStaticQuery, graphql, Script } from "gatsby";

const MetaTag = ({ data }) => {
  const { site } = useStaticQuery(query);
  const { siteUrl } = site?.siteMetadata;
  const { title, description, keywords, slug, preview } = data;

  useEffect(() => {
    const html = document.querySelector("html");

    html.setAttribute("lang", "ru");
  });

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="image" content={`${siteUrl}${preview}`} />
      <meta name="keywords" content={keywords} />
      <meta name="theme-color" content="#ffffff" />
      <meta property="og:url" content={`${siteUrl}${slug}`} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteUrl}${preview}`} />

      <meta name="twitter:card" content="summary_large_image" />

      <script type="text/javascript">
        {`
          (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
            (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

            ym(100514548, "init", {
                 clickmap:true,
                 trackLinks:true,
                 accurateTrackBounce:true,
                 webvisor:true
            });
        `}
      </script>
      <script type="text/javascript">
        {`(function(w, d, s, h, id) {    w.roistatProjectId = id; w.roistatHost = h;    var p = d.location.protocol == "https:" ? "https://" : "http://";    var u = /^.*roistat_visit=[^;]+(.*)?$/.test(d.cookie) ? "/dist/module.js" : "/api/site/1.0/"+id+"/init?referrer="+encodeURIComponent(d.location.href);    var js = d.createElement(s); js.charset="UTF-8"; js.async = 1; js.src = p+h+u; var js2 = d.getElementsByTagName(s)[0]; js2.parentNode.insertBefore(js, js2);})(window, document, 'script', 'cloud.roistat.com', '923b1a97611a819b2c2f803915df3ca5');`}
      </script>
      <Script src="https://app.uiscom.ru/static/cs.min.js?k=e7CKl12B4B0Vb0QKfNnu8mqiwgzUzlE7" />
      <noscript>
        {`<div><img src="https://mc.yandex.ru/watch/100514548" style="position:absolute; left:-9999px;" alt="" /></div>`}
      </noscript>
    </>
  );
};

export default MetaTag;

const query = graphql`
  query SEO {
    site {
      siteMetadata {
        siteUrl
      }
    }
  }
`;
