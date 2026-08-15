import React, { useState, useEffect } from 'react';
import "./Dealers.css";
import "../assets/style.css";
import Header from '../Header/Header';
import review_icon from "../assets/reviewicon.png";

const Dealers = () => {
  const [dealersList, setDealersList] = useState([]);
  const [states, setStates] = useState([]);

  const filterDealers = async (state) => {
    let url = "/djangoapp/get_dealers";
    if (state && state !== "All") {
      url = `/djangoapp/get_dealers/${state}`;
    }
    const res = await fetch(url, {
      method: "GET"
    });
    const retobj = await res.json();
    if (retobj.status === 200) {
      let state_dealers = Array.from(retobj.dealers);
      setDealersList(state_dealers);
    }
  };

  const get_dealers = async () => {
    const res = await fetch("/djangoapp/get_dealers", {
      method: "GET"
    });
    const retobj = await res.json();
    if (retobj.status === 200) {
      let all_dealers = Array.from(retobj.dealers);
      let statesList = [];
      all_dealers.forEach((dealer) => {
        if (dealer.state) {
          statesList.push(dealer.state);
        }
      });

      setStates(Array.from(new Set(statesList)).sort());
      setDealersList(all_dealers);
    }
  };

  useEffect(() => {
    get_dealers();
  }, []);

  let isLoggedIn = sessionStorage.getItem("username") != null && sessionStorage.getItem("username") !== "";

  return (
    <div>
      <Header />
      <div className="container mt-4">
        <h2 className="mb-3" style={{ color: "#2c3e50", fontWeight: "bold" }}>Authorized Dealerships Network</h2>
        <div className="table-responsive shadow-sm rounded">
          <table className='table table-striped table-hover align-middle mb-0'>
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Dealer Name</th>
                <th>City</th>
                <th>Address</th>
                <th>Zip</th>
                <th>
                  <select
                    name="state"
                    id="state"
                    className="form-select form-select-sm"
                    defaultValue=""
                    onChange={(e) => filterDealers(e.target.value)}
                  >
                    <option value="" disabled hidden>Filter by State</option>
                    <option value="All">All States</option>
                    {states.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </th>
                {isLoggedIn && <th>Review Dealer</th>}
              </tr>
            </thead>
            <tbody>
              {dealersList.map((dealer) => (
                <tr key={dealer.id}>
                  <td>{dealer.id}</td>
                  <td>
                    <a href={`/dealer/${dealer.id}`} style={{ fontWeight: "600", textDecoration: "none", color: "#0066cc" }}>
                      {dealer.full_name}
                    </a>
                  </td>
                  <td>{dealer.city}</td>
                  <td>{dealer.address}</td>
                  <td>{dealer.zip}</td>
                  <td><span className="badge bg-secondary">{dealer.state}</span></td>
                  {isLoggedIn && (
                    <td>
                      <a href={`/postreview/${dealer.id}`} title="Write a review">
                        <img src={review_icon} className="review_icon" alt="Post Review" style={{ width: "32px", cursor: "pointer" }} />
                      </a>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dealers;
