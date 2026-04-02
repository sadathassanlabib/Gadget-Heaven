import { useEffect } from "react";
import { NavLink } from "react-router-dom";


const Gadget = ({product}) => {
  const {id,product_title,product_image,category,description}=product || {}
  
 



    return (
      <div>
      <div className="card bg-base-100 w-96 h-full
      shadow-xl p-6">
<figure className="bg-slate-200 py-6 rounded-lg">
<img
src={product_image}
className="h-[146px]  "
alt="Books" />
</figure>
<div className="grid gap-3 pt-2">
<div className="flex gap-4">
<button className="btn btn-xs  text-green-500">Young Adult</button>
<button className="btn btn-xs  text-green-500">Identity</button>
</div>
<h2 className="card-title text-left ">
{product_title}
<div className="badge badge-secondary">NEW</div>
</h2>
<p className="text-left" >By: {description}</p>

<div className="divider"></div>

<div className="flex justify-between justify-end">

    <div className="badge badge-outline">{category}</div>
    <div className="rating">
     <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
     <input
       type="radio"
       name="rating-2"
       className="mask mask-star-2 bg-orange-400"
       defaultChecked />
     <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
     <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
     <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
      </div>
</div>
<div className="text-right pt-3 "> <NavLink to={`/details/${id}`}>
<button className="btn btn-sm">Details</button></NavLink>

</div>
     </div>
</div>
       
  </div>
    )
};

export default Gadget;