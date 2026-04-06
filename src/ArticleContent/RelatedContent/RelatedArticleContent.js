import React, { useState } from "react";
import { useEffect } from "react";
import '../../css/animate.min.css';
import '../../css/megaMenu.css';
import '../../css/colors/amethyst.css';
import '../../css/colors/carrat.css';
import '../../css/colors/defualt.css';
import '../../css/colors/golden.css';
import '../../css/colors/java-color.css';
import '../../css/themify-icons.css';
import '../../css/royal-slider/royalslider.css';
import '../../css/tranparentmenu.css';
import '../../css/magnific-popup.css';
import '../../css/bootstrap-normal-container.min.css';
import '../../css/bootstrap.min.css';
import '../../css/owl.theme.default.css';
import '../../css/breakingNews.css';
import '../../css/font-awesome.min.css';
import '../../css/zerogrid.css';
import '../../css/royal-slider/rs-default.css';
import '../../css/owl.carousel.css';
// import ReactPlayer from "react-player/youtube";
// import ReactPlayer from 'react-player/lazy'

import { useLocation } from "react-router-dom";


function RelatedArticleContent() {
  const location = useLocation();

  const [data, setData] = useState([]);

  useEffect(() => {
    let tmp = "";
    if (location) {
      tmp = location.pathname.slice(location.pathname.lastIndexOf("/"), location.pathname.length);
      tmp = tmp.substring(1, tmp.length);
    }
    const url = `${process.env.REACT_APP_BACKEND_HOST}/api/v1/articles/get?url=${tmp}`
    fetch(url).then(res => res.json())
      .then(res => {
        setData(res)
      })
  }, [location])

  return (
    <>
      <div className="col-md-8 col-sm-7 col-xs-12 ">
        <div className="blog-dtsl text-center">
            <h1 className="article-detailed-title">{data.title}</h1>
            <div className="catname text-center">
            <p className="lead" style={{borderLeft:"none"}} dangerouslySetInnerHTML={{ __html: data.description }}></p>
            <div className="article-meta-info text-center">
               <span><strong>{data.authored_by}</strong></span>  / <span>{data.created_at}</span>
            </div>
            <div className="picture mt-4">
               <img alt="" className="img-fluid featured-detailed-image" src={data.image} />
               <p className="text-muted small mt-2">{data.credit_line}</p>
            </div>
          
          
            <div className="sub-render-pera" dangerouslySetInnerHTML={{ __html: data.body }}></div>
          </div>

          {data.video_url != null ?
            <div className="embed-responsive embed-responsive-16by9">
              <iframe title="Article Video" className="embed-responsive-item" src={data.video_url} allowfullscreen></iframe>
            </div>
            : ""
          }
        </div>
      </div>
    </>
  );
}
export default RelatedArticleContent;