import React from "react";

function Toolbar({ filters, selected, onSelectFilter }) {
  return(
    <>
      <div className="filters-btn-field">
        { filters.map((title) => (
          <button className={ title === selected ? "filter-btn selected" : "filter-btn" } onClick={onSelectFilter}>{ title }</button>
        )) }
        </div>
    </>
  );
}

export default Toolbar
