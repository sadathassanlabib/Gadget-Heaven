import React from 'react';
import { NavLink } from 'react-router-dom';

const AllGadget = () => {
    return (
        <div>
            <div role="tablist" className="tabs tabs-boxed">
             <NavLink>Tab 1</NavLink>
             <a role="tab" className="tab tab-active">Tab 2</a>
             <a role="tab" className="tab">Tab 3</a>
</div>
        </div>
    );
};

export default AllGadget;