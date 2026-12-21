import {createElement} from "react";
import {LinearShapesStarAlt2} from "../icons/LinearShapesStarAlt2.js";
const styles={linear:LinearShapesStarAlt2};
function StarAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {StarAlt2};
