import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "./Dealers.css";
import "../assets/style.css";
import Header from '../Header/Header';

const PostReview = () => {
  const [dealer, setDealer] = useState({});
  const [review, setReview] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [date, setDate] = useState("");
  const [carmodels, setCarmodels] = useState([]);

  let params = useParams();
  let id = params.id;
  let dealer_url = `/djangoapp/dealer/${id}`;
  let review_url = `/djangoapp/add_review`;
  let carmodels_url = `/djangoapp/get_cars`;

  const postreview = async () => {
    let name = (sessionStorage.getItem("firstname") || "") + " " + (sessionStorage.getItem("lastname") || "");
    if (!name.trim() || name.includes("null")) {
      name = sessionStorage.getItem("username") || "Customer";
    }

    if (!model || review.trim() === "" || date === "" || year === "") {
      alert("All fields are mandatory. Please fill in all details before submitting.");
      return;
    }

    let model_split = model.split(" ");
    let make_chosen = model_split[0];
    let model_chosen = model_split.slice(1).join(" ");

    let payload = {
      "name": name,
      "dealership": parseInt(id),
      "review": review,
      "purchase": true,
      "purchase_date": date,
      "car_make": make_chosen,
      "car_model": model_chosen,
      "car_year": parseInt(year),
    };

    try {
      const res = await fetch(review_url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.status === 200) {
        alert("Review submitted successfully!");
        window.location.href = `/dealer/${id}`;
      } else {
        alert("Failed to submit review. Please try again.");
      }
    } catch (err) {
      console.error("Error posting review:", err);
      alert("An error occurred while submitting the review.");
    }
  };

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

  const get_cars = async () => {
    try {
      const res = await fetch(carmodels_url, {
        method: "GET"
      });
      const retobj = await res.json();

      if (retobj.CarModels) {
        setCarmodels(Array.from(retobj.CarModels));
      }
    } catch (err) {
      console.error("Error fetching cars:", err);
    }
  };

  useEffect(() => {
    get_dealer();
    get_cars();
  }, [id]);

  return (
    <div>
      <Header />
      <div className="container mt-4 mb-5" style={{ maxWidth: "700px" }}>
        <div className="card shadow-lg p-4 border-0 rounded-4">
          <h2 className="mb-2" style={{ color: "#2c3e50", fontWeight: "bold" }}>
            Write a Review for {dealer.full_name || "Dealership"}
          </h2>
          <p className="text-muted mb-4">Share your honest feedback to help future car buyers make informed decisions.</p>

          <div className="mb-3">
            <label htmlFor="reviewText" className="form-label fw-bold">Your Review</label>
            <textarea
              id="reviewText"
              className="form-control"
              placeholder="Describe your purchase experience, customer service, vehicle condition..."
              rows="5"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label htmlFor="purchaseDate" className="form-label fw-bold">Purchase Date</label>
              <input
                id="purchaseDate"
                type="date"
                className="form-control"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="carYear" className="form-label fw-bold">Car Year</label>
              <input
                id="carYear"
                type="number"
                className="form-control"
                placeholder="e.g. 2022"
                min="2015"
                max="2023"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="carSelect" className="form-label fw-bold">Car Make & Model</label>
            <select
              id="carSelect"
              className="form-select"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              required
            >
              <option value="" disabled>Choose Car Make and Model</option>
              {carmodels.map((carmodel, index) => (
                <option key={index} value={`${carmodel.CarMake} ${carmodel.CarModel}`}>
                  {carmodel.CarMake} {carmodel.CarModel} ({carmodel.Type || 'Car'})
                </option>
              ))}
            </select>
          </div>

          <div className="d-grid gap-2">
            <button className="btn btn-primary btn-lg" style={{ backgroundColor: "darkturquoise", borderColor: "darkturquoise", color: "#000", fontWeight: "bold" }} onClick={postreview}>
              Submit Review
            </button>
            <a href={`/dealer/${id}`} className="btn btn-outline-secondary">Cancel</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostReview;
