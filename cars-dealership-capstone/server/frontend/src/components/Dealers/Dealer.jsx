import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "./Dealers.css";
import "../assets/style.css";
import positive_icon from "../assets/positive.png";
import neutral_icon from "../assets/neutral.png";
import negative_icon from "../assets/negative.png";
import review_icon from "../assets/reviewbutton.png";
import Header from '../Header/Header';

const Dealer = () => {
  const [dealer, setDealer] = useState({});
  const [reviews, setReviews] = useState([]);
  const [unreviewed, setUnreviewed] = useState(false);
  const [postReview, setPostReview] = useState(<></>);

  let params = useParams();
  let id = params.id;
  let dealer_url = `/djangoapp/dealer/${id}`;
  let reviews_url = `/djangoapp/reviews/dealer/${id}`;
  let post_review_url = `/postreview/${id}`;

  const get_dealer = async () => {
    try {
      const res = await fetch(dealer_url, {
        method: "GET"
      });
      const retobj = await res.json();

      if (retobj.status === 200) {
        if (Array.isArray(retobj.dealer) && retobj.dealer.length > 0) {
          setDealer(retobj.dealer[0]);
        } else if (retobj.dealer && typeof retobj.dealer === 'object') {
          setDealer(retobj.dealer);
        }
      }
    } catch (err) {
      console.error("Error fetching dealer:", err);
    }
  };

  const get_reviews = async () => {
    try {
      const res = await fetch(reviews_url, {
        method: "GET"
      });
      const retobj = await res.json();

      if (retobj.status === 200) {
        if (retobj.reviews && retobj.reviews.length > 0) {
          setReviews(retobj.reviews);
        } else {
          setUnreviewed(true);
        }
      } else {
        setUnreviewed(true);
      }
    } catch (err) {
      console.error("Error fetching reviews:", err);
      setUnreviewed(true);
    }
  };

  const senti_icon = (sentiment) => {
    if (sentiment === "positive") return positive_icon;
    if (sentiment === "negative") return negative_icon;
    return neutral_icon;
  };

  useEffect(() => {
    get_dealer();
    get_reviews();
    if (sessionStorage.getItem("username")) {
      setPostReview(
        <a href={post_review_url} className="ms-3">
          <img src={review_icon} style={{ width: '130px', verticalAlign: 'middle' }} alt='Post Review' />
        </a>
      );
    }
  }, [id]);

  return (
    <div>
      <Header />
      <div className="container mt-4 mb-5">
        <div className="card shadow-sm p-4 mb-4 border-0" style={{ background: "#f8f9fa", borderRadius: "12px" }}>
          <div className="d-flex align-items-center justify-content-between flex-wrap">
            <div>
              <h1 style={{ color: "#2c3e50", fontWeight: "bold" }}>
                {dealer.full_name || "Dealership Details"}
              </h1>
              <h5 className="text-muted mt-2">
                📍 {dealer.address || ""}, {dealer.city || ""}, {dealer.state || ""} - {dealer.zip || ""}
              </h5>
            </div>
            <div>{postReview}</div>
          </div>
        </div>

        <h3 className="mb-4" style={{ color: "#34495e", fontWeight: "bold" }}>Customer Reviews & Sentiment</h3>

        {reviews.length === 0 && !unreviewed ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading Reviews...</span>
            </div>
            <p className="mt-2 text-muted">Loading customer reviews...</p>
          </div>
        ) : unreviewed || reviews.length === 0 ? (
          <div className="alert alert-info shadow-sm" role="alert">
            No reviews yet for this dealership. Be the first to share your experience!
          </div>
        ) : (
          <div className="row g-4">
            {reviews.map((review, idx) => (
              <div className="col-md-6 col-lg-4" key={review.id || idx}>
                <div className="card h-100 shadow-sm border-0" style={{ borderRadius: "12px", borderTop: "4px solid darkturquoise" }}>
                  <div className="card-body d-flex flex-direction-column">
                    <div className="d-flex align-items-center mb-3">
                      <img src={senti_icon(review.sentiment)} className="emotion_icon me-2" alt={review.sentiment || 'Sentiment'} style={{ width: "36px", height: "36px" }} />
                      <span className={`badge ${review.sentiment === 'positive' ? 'bg-success' : review.sentiment === 'negative' ? 'bg-danger' : 'bg-warning text-dark'} text-capitalize`}>
                        {review.sentiment || 'neutral'}
                      </span>
                    </div>
                    <p className="card-text text-secondary mb-3" style={{ fontStyle: "italic", minHeight: "60px" }}>
                      "{review.review}"
                    </p>
                    <div className="mt-auto pt-2 border-top">
                      <strong className="d-block text-dark">{review.name || "Anonymous"}</strong>
                      {review.car_make && (
                        <small className="text-muted">
                          Purchased: {review.car_year} {review.car_make} {review.car_model}
                        </small>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dealer;
