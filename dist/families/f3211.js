import {createElement} from "react";
import {LinearShapesStarAlt3} from "../icons/LinearShapesStarAlt3.js";
const styles={linear:LinearShapesStarAlt3};
function StarAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {StarAlt3};
