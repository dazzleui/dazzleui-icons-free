import {createElement} from "react";
import {LinearShapesStarAlt4} from "../icons/LinearShapesStarAlt4.js";
const styles={linear:LinearShapesStarAlt4};
function StarAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {StarAlt4};
