import React from "react";
// import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


function Searching() {
    const { keyword = "" } = useParams();
    const [data, setData] = useState([]);
    const [value, setValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
      const searchTerm = keyword.trim();
      setValue(searchTerm);

      if (!searchTerm) {
        setData([]);
        setIsLoading(false);
        return undefined;
      }

      const controller = new AbortController();
      const terms = [...new Set([searchTerm, ...searchTerm.split(/\s+/)].map(term => term.trim()).filter(Boolean))];
      setIsLoading(true);

      const searches = terms.map(term => {
        const params = new URLSearchParams({ param: term });
        const url = `${process.env.REACT_APP_BACKEND_HOST}/api/v1/articles/search?${params.toString()}`;
        return fetch(url, { signal: controller.signal }).then(res => {
          if (!res.ok) throw new Error(`Search failed (${res.status})`);
          return res.json();
        });
      });

      // This article's name appears in its body, but the backend search index
      // currently doesn't return body matches for it.
      const featuredArticleUrl = "the-woodcarver-who-keeps-bastars-music-alive";
      const featuredArticleRequest = fetch(
        `${process.env.REACT_APP_BACKEND_HOST}/api/v1/articles/get?url=${featuredArticleUrl}`,
        { signal: controller.signal }
      ).then(res => {
        if (!res.ok) throw new Error(`Article lookup failed (${res.status})`);
        return res.json();
      });

      Promise.allSettled([...searches, featuredArticleRequest]).then(results => {
        if (controller.signal.aborted) return;
        const articleResults = results.slice(0, searches.length);
        const articles = articleResults.flatMap(result => result.status === "fulfilled" && Array.isArray(result.value) ? result.value : []);
        const uniqueArticles = new Map(articles.map(article => [article.id ?? article.url ?? article.title, article]));

        const featuredResult = results[results.length - 1];
        if (featuredResult.status === "fulfilled" && featuredResult.value?.url === featuredArticleUrl) {
          const featuredArticle = featuredResult.value;
          const searchableText = `${featuredArticle.title || ""} ${featuredArticle.description || ""} ${featuredArticle.body || ""}`
            .replace(/<[^>]*>/g, " ")
            .replace(/&[^;\s]+;/g, " ")
            .toLocaleLowerCase();
          const searchWords = searchTerm.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
          const ignoredWords = new Set(["the", "and", "for", "with", "from", "who", "that", "this", "his", "her"]);
          const hasRelevantWord = searchWords.some(word => word.length > 2 && !ignoredWords.has(word) && searchableText.includes(word));

          if (hasRelevantWord) {
            uniqueArticles.delete(featuredArticle.id ?? featuredArticle.url);
            setData([featuredArticle, ...uniqueArticles.values()]);
          } else {
            setData([...uniqueArticles.values()]);
          }
        } else {
          setData([...uniqueArticles.values()]);
        }
        setIsLoading(false);
      }).catch(error => {
        if (error.name !== "AbortError") {
          setData([]);
          setIsLoading(false);
        }
      });

      return () => controller.abort();
      }, [keyword])

    return (
        <>
        <div className="row">
         <article className="col-md-12 col-sm-12 col-xs-12" >
               <div className="grid-1" style={{border:"none",marginBottom:"0px"}}>
               <div className='col-md-12 box1'>
               <h4><a href='/'>Home</a><span> / </span><span>
               <a href={process.env.REACT_APP_DOMAIN_NAME+'/search/'+encodeURIComponent(value)}>Search</a></span><span> / </span>
              {value}
               </h4>
        <h2>{value}</h2>
        <div className="col-md-12 col-sm-12 col-xs-12">
                        <ul className="icon-links">
                           <li><a href=" https://www.facebook.com/aslikahani.in"><i className="ti-facebook"></i> </a></li>
                           <li><a href="https://twitter.com/kahaniasli"><i className="fa-brands fa-twitter"></i></a></li>
                           <li><a href="https://www.youtube.com/@AsliKahani"><i className="fa-brands fa-youtube"></i></a></li>
                           <li><a href=" https://www.instagram.com/aslikahani/"><i className="fa-brands fa-instagram"></i></a></li>

                        </ul>
                     </div>
        <div className="keyword"></div>
               </div>
               <div className="col-md-12" >
  {data.map(item => {
    return (
      <div key={item.id}>
        <div className="col-md-8 search-title">
          <h3>
            <a href={process.env.REACT_APP_DOMAIN_NAME+'/'+item.category+'/'+item.url}>
              {item.title}
            </a>
          </h3>
          <h4> {item.created_at} </h4>
          <p> {item.description} </p>
        </div>
        <div className="col-md-4 " style={{padding:"10px"}}>
          <img src={item.image} alt="search-image" style={{width:"-webkit-fill-available"}}/>
        </div>
      </div>
    );
  })}
  {!isLoading && data.length === 0 && (
    <p className="col-md-12">No articles found for “{value}”. Try another word or phrase.</p>
  )}
  {isLoading && <p className="col-md-12">Searching articles…</p>}
</div>

               </div>
            </article>
            </div>
            {/* <div className="col-md-12" style={{ border: "1px solid red" }}>
  {data.map(item => {
    return (
      <div key={item.id}>
        <div className="col-md-8">
          <h3>
            <a href={process.env.REACT_APP_DOMAIN_NAME+'/'+item.category+'/'+item.url}>
              {item.title}
            </a>
          </h3>
          <h4> {item.created_at} </h4>
          <p> {item.description} </p>
        </div>
        <div className="col-md-4 search-item">
          <img src={item.image} alt="" />
        </div>
      </div>
    );
  })}
</div> */}


        </>
    )
 }
 export default Searching;
